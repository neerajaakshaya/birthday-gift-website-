import { GiftDraft } from '../data/everafterData';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { getMediaBlob } from '../utils/mediaStore';

export interface SupabaseSyncResult {
  synced: boolean;
  storageMode: 'supabase' | 'local';
  message: string;
}

function generateAccessToken(): string {
  const bytes = new Uint8Array(12);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/**
 * Uploads private photo/audio/video assets into Supabase private bucket `gift-media`
 * under `<userId>/<slug>/...` when Supabase credentials & an authenticated sender session exist.
 */
async function uploadPrivateAssetIfConfigured(
  uri: string | undefined,
  userId: string,
  slug: string,
  folder: string,
  filename: string
): Promise<string | undefined> {
  if (!uri || !supabase) return uri;
  try {
    let blob: Blob | null = null;
    if (uri.startsWith('idb://')) {
      blob = await getMediaBlob(uri);
    } else if (uri.startsWith('data:')) {
      const res = await fetch(uri);
      blob = await res.blob();
    }
    if (!blob) return uri;

    const cleanName = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storagePath = `${userId}/${slug}/${folder}/${Date.now()}-${cleanName}`;
    const { error } = await supabase.storage.from('gift-media').upload(storagePath, blob, {
      upsert: true,
      contentType: blob.type || undefined,
    });
    if (error) return uri;
    return storagePath;
  } catch {
    return uri;
  }
}

export async function publishGiftWithRepository(gift: GiftDraft): Promise<{
  publishedGift: GiftDraft;
  sync: SupabaseSyncResult;
}> {
  const accessToken = gift.accessToken || generateAccessToken();
  const baseGift: GiftDraft = {
    ...gift,
    accessToken,
    status: 'published',
  };

  if (!isSupabaseConfigured || !supabase) {
    return {
      publishedGift: baseGift,
      sync: {
        synced: false,
        storageMode: 'local',
        message:
          'Saved locally in browser & IndexedDB. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to sync across devices.',
      },
    };
  }

  try {
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData?.user?.id;
    if (!userId) {
      return {
        publishedGift: baseGift,
        sync: {
          synced: false,
          storageMode: 'local',
          message:
            'Supabase configured, awaiting sender sign-in session for private storage bucket uploads. Active locally now.',
        },
      };
    }

    const uploadedVoicePath = await uploadPrivateAssetIfConfigured(
      baseGift.voiceMessageUrl,
      userId,
      baseGift.slug,
      'voice',
      baseGift.voiceMessageName || 'voice.webm'
    );
    const uploadedVideoPath = await uploadPrivateAssetIfConfigured(
      baseGift.videoUrl,
      userId,
      baseGift.slug,
      'video',
      baseGift.videoFilename || 'video.mp4'
    );

    const { data: insertedGift, error: giftError } = await supabase
      .from('gifts')
      .upsert(
        {
          owner_id: userId,
          slug: baseGift.slug,
          access_token: accessToken,
          occasion: baseGift.occasion,
          mode: baseGift.mode,
          template_id: baseGift.templateId,
          template_name: baseGift.templateName,
          recipient_name: baseGift.recipientName,
          sender_name: baseGift.senderName,
          relationship: baseGift.relationship,
          special_date: baseGift.specialDate,
          greeting_headline: baseGift.greetingHeadline,
          letter_body: baseGift.letterBody,
          extra_message: baseGift.extraMessage,
          closing_message: baseGift.closingMessage,
          surprise_title: baseGift.surpriseTitle,
          surprise_subtitle: baseGift.surpriseSubtitle,
          cake_design: baseGift.cakeDesign,
          character_choice: baseGift.characterChoice,
          decoration_style: baseGift.decorationStyle,
          theme: baseGift.theme,
          background: baseGift.background,
          typography: baseGift.typography,
          animation_style: baseGift.animationStyle,
          music_enabled: baseGift.musicEnabled,
          song: baseGift.song,
          voice_message_path: uploadedVoicePath,
          voice_message_name: baseGift.voiceMessageName,
          video_path: uploadedVideoPath,
          video_filename: baseGift.videoFilename,
          friend_wishes: baseGift.friendWishes || [],
          milestones: baseGift.milestones || [],
          package_id: baseGift.packageId,
          price: baseGift.price,
          status: 'published',
        },
        { onConflict: 'slug' }
      )
      .select('id')
      .single();

    if (giftError || !insertedGift) {
      return {
        publishedGift: baseGift,
        sync: {
          synced: false,
          storageMode: 'local',
          message: `Local gift created (Supabase sync pending: ${giftError?.message || 'table not ready'}).`,
        },
      };
    }

    return {
      publishedGift: baseGift,
      sync: {
        synced: true,
        storageMode: 'supabase',
        message: 'Published securely to Supabase Database & Private Media Storage.',
      },
    };
  } catch {
    return {
      publishedGift: baseGift,
      sync: {
        synced: false,
        storageMode: 'local',
        message: 'Saved locally in browser storage; cloud sync available once Supabase tables are active.',
      },
    };
  }
}

/**
 * Fetches a gift for an unauthenticated recipient using slug + capability token (?k=...).
 * Resolves private storage paths into time-limited signed URLs.
 */
export async function fetchRemoteGiftBySlug(
  slug: string,
  token?: string | null
): Promise<GiftDraft | null> {
  const client = supabase;
  if (!isSupabaseConfigured || !client || !token) return null;

  try {
    const { data, error } = await client.rpc('get_recipient_gift', {
      p_slug: slug,
      p_token: token,
    });
    if (error || !data) return null;

    const signPath = async (path?: string | null) => {
      if (!path || path.startsWith('http') || path.startsWith('data:') || path.startsWith('idb://')) {
        return path || undefined;
      }
      const { data: signed } = await client.storage.from('gift-media').createSignedUrl(path, 3600);
      return signed?.signedUrl;
    };

    const voiceUrl = await signPath(data.voice_message_path);
    const videoUrl = await signPath(data.video_path);

    const memories = Array.isArray(data.memories)
      ? await Promise.all(
          data.memories.map(async (m: { id: string; storage_path: string; filename: string; caption: string; note?: string }) => ({
            id: m.id,
            src: (await signPath(m.storage_path)) || m.storage_path,
            filename: m.filename,
            caption: m.caption,
            note: m.note,
          }))
        )
      : [];

    return {
      id: data.id,
      slug: data.slug,
      accessToken: data.access_token,
      occasion: data.occasion,
      mode: data.mode,
      experience: 'The Gift Box Reveal',
      templateId: data.template_id,
      templateName: data.template_name,
      recipientName: data.recipient_name,
      senderName: data.sender_name,
      relationship: data.relationship,
      specialDate: data.special_date,
      greetingHeadline: data.greeting_headline,
      letterBody: data.letter_body,
      extraMessage: data.extra_message || '',
      closingMessage: data.closing_message,
      surpriseTitle: data.surprise_title,
      surpriseSubtitle: data.surprise_subtitle,
      cakeDesign: data.cake_design,
      characterChoice: data.character_choice,
      decorationStyle: data.decoration_style,
      voiceMessageUrl: voiceUrl,
      voiceMessageName: data.voice_message_name,
      videoUrl,
      hasVideoClip: Boolean(videoUrl),
      videoFilename: data.video_filename || 'Birthday Celebration Video',
      friendWishes: data.friend_wishes || [],
      milestones: data.milestones || [],
      memories,
      theme: data.theme,
      background: data.background,
      typography: data.typography,
      animationStyle: data.animation_style,
      musicEnabled: data.music_enabled,
      song: data.song,
      packageId: data.package_id,
      price: Number(data.price || 299),
      status: 'published',
      updatedAt: new Date(data.updated_at || Date.now()).toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      }),
    };
  } catch {
    return null;
  }
}
