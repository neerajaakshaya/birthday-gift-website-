import React, { useEffect, useRef, useState } from 'react';
import {
  CAKE_DESIGNS,
  CHARACTER_OPTIONS,
  DECORATION_OPTIONS,
  DEFAULT_FRIEND_WISHES,
  FriendWish,
  GiftDraft,
} from '../../data/everafterData';
import { deleteMediaBlob, resolveMediaUrl, saveMediaBlob } from '../../utils/mediaStore';
import { MaterialIcon } from '../MaterialIcon';

interface BirthdayStudioControlsProps {
  gift: GiftDraft;
  onUpdate: (patch: Partial<GiftDraft>) => void;
}

export const BirthdayStudioControls: React.FC<BirthdayStudioControlsProps> = ({
  gift,
  onUpdate,
}) => {
  const voiceInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const [resolvedVoice, setResolvedVoice] = useState<string | null>(null);
  const [resolvedVideo, setResolvedVideo] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);
  const [recordError, setRecordError] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // New friend wish form state
  const [newFriendName, setNewFriendName] = useState('');
  const [newFriendRel, setNewFriendRel] = useState('Friend');
  const [newFriendMsg, setNewFriendMsg] = useState('');

  const wishes: FriendWish[] =
    gift.friendWishes && gift.friendWishes.length > 0
      ? gift.friendWishes
      : DEFAULT_FRIEND_WISHES;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const vUrl = await resolveMediaUrl(gift.voiceMessageUrl);
      const vidUrl = await resolveMediaUrl(gift.videoUrl);
      if (!cancelled) {
        setResolvedVoice(vUrl);
        setResolvedVideo(vidUrl);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [gift.voiceMessageUrl, gift.videoUrl]);

  useEffect(() => {
    return () => {
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        recorderRef.current.stop();
      }
    };
  }, []);

  const handleVoiceUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (gift.voiceMessageUrl) {
      await deleteMediaBlob(gift.voiceMessageUrl);
    }
    const uri = await saveMediaBlob(file, 'voice');
    onUpdate({
      voiceMessageUrl: uri,
      voiceMessageName: file.name,
    });
  };

  const handleToggleRecordVoice = async () => {
    if (recording && recorderRef.current) {
      recorderRef.current.stop();
      setRecording(false);
      return;
    }

    setRecordError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      setRecordError('Voice recording is not supported in this browser. Upload an audio file instead.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (evt) => {
        if (evt.data.size > 0) chunksRef.current.push(evt.data);
      };
      rec.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || 'audio/webm' });
        if (blob.size > 0) {
          if (gift.voiceMessageUrl) {
            await deleteMediaBlob(gift.voiceMessageUrl);
          }
          const uri = await saveMediaBlob(blob, 'voice-rec');
          onUpdate({
            voiceMessageUrl: uri,
            voiceMessageName: `Recorded Voice Wish (${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})`,
          });
        }
      };
      recorderRef.current = rec;
      rec.start();
      setRecording(true);
    } catch {
      setRecordError('Microphone permission denied. You can still upload any MP3, M4A, or WAV file.');
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (gift.videoUrl) {
      await deleteMediaBlob(gift.videoUrl);
    }
    const uri = await saveMediaBlob(file, 'video');
    onUpdate({
      hasVideoClip: true,
      videoUrl: uri,
      videoFilename: file.name,
    });
  };

  const handleFriendMediaUpload = async (
    wishId: string,
    kind: 'voice' | 'video',
    file?: File
  ) => {
    if (!file) return;
    const uri = await saveMediaBlob(file, `friend-${kind}`);
    onUpdate({
      friendWishes: wishes.map((w) =>
        w.id === wishId
          ? kind === 'voice'
            ? { ...w, voiceUrl: uri, voiceName: file.name }
            : { ...w, videoUrl: uri, videoName: file.name }
          : w
      ),
    });
  };

  const handleAddFriendWish = () => {
    if (!newFriendName.trim() || !newFriendMsg.trim()) return;
    const next: FriendWish = {
      id: `wish-${Date.now()}`,
      name: newFriendName.trim(),
      relationship: newFriendRel.trim() || 'Friend',
      character: CHARACTER_OPTIONS[wishes.length % CHARACTER_OPTIONS.length].id,
      message: newFriendMsg.trim(),
    };
    onUpdate({ friendWishes: [...wishes, next] });
    setNewFriendName('');
    setNewFriendMsg('');
  };

  const handleRemoveFriendWish = (id: string) => {
    onUpdate({
      friendWishes: wishes.filter((w) => w.id !== id),
    });
  };

  return (
    <div className="rounded-2xl bg-blush-pink/25 border border-champagne-gold/50 p-6 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3 border-b border-champagne-gold/30 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-champagne-tint flex items-center justify-center text-light-primary">
            <MaterialIcon name="cake" filled className="text-title-md text-rose-pink" />
          </div>
          <div>
            <h3 className="font-display text-headline-sm text-light-primary">
              Birthday Experience Customisation
            </h3>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Cake, animated character, decorations, voice narration, celebration video &amp; friends
            </span>
          </div>
        </div>
      </div>

      {/* Cake Design Picker */}
      <div className="flex flex-col gap-2.5">
        <span className="font-label text-label-md text-light-primary">
          Select Birthday Cake Design
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CAKE_DESIGNS.map((cake) => {
            const active = (gift.cakeDesign || 'velvet-berry') === cake.id;
            return (
              <button
                key={cake.id}
                type="button"
                aria-pressed={active}
                onClick={() => onUpdate({ cakeDesign: cake.id })}
                className={`rounded-xl p-3.5 text-left flex flex-col gap-2 transition-all ${
                  active
                    ? 'border-2 border-light-primary bg-warm-ivory shadow-sm'
                    : 'border border-light-outline-variant bg-warm-ivory/75 hover:bg-warm-ivory'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-4 h-4 rounded-full border border-light-outline-variant"
                    style={{ backgroundColor: cake.baseHex }}
                  />
                  <span
                    className="w-4 h-4 rounded-full border border-light-outline-variant"
                    style={{ backgroundColor: cake.frostingHex }}
                  />
                  <span
                    className="w-4 h-4 rounded-full border border-light-outline-variant"
                    style={{ backgroundColor: cake.trimHex }}
                  />
                </div>
                <span className="font-label text-label-sm text-light-primary">{cake.name}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {cake.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Character Choice Picker */}
      <div className="flex flex-col gap-2.5">
        <span className="font-label text-label-md text-light-primary">
          Select Companion Character (Delivers Letter &amp; Celebrates)
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CHARACTER_OPTIONS.map((ch) => {
            const active = (gift.characterChoice || 'teddy') === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                aria-pressed={active}
                onClick={() => onUpdate({ characterChoice: ch.id })}
                className={`rounded-xl p-3 text-left flex flex-col gap-1.5 transition-all ${
                  active
                    ? 'border-2 border-light-primary bg-warm-ivory shadow-sm'
                    : 'border border-light-outline-variant bg-warm-ivory/75 hover:bg-warm-ivory'
                }`}
              >
                <span
                  className="w-6 h-6 rounded-full border border-champagne-gold"
                  style={{ backgroundColor: ch.furHex }}
                />
                <span className="font-label text-label-sm text-light-primary">{ch.name}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {ch.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Party Decorations Style */}
      <div className="flex flex-col gap-2.5">
        <span className="font-label text-label-md text-light-primary">
          Party Decorations &amp; Stage Atmosphere
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {DECORATION_OPTIONS.map((dec) => {
            const active = (gift.decorationStyle || 'balloons-gold') === dec.id;
            return (
              <button
                key={dec.id}
                type="button"
                aria-pressed={active}
                onClick={() => onUpdate({ decorationStyle: dec.id })}
                className={`rounded-xl p-3.5 text-left flex flex-col gap-1 transition-all ${
                  active
                    ? 'border-2 border-light-primary bg-warm-ivory shadow-sm'
                    : 'border border-light-outline-variant bg-warm-ivory/75 hover:bg-warm-ivory'
                }`}
              >
                <span className="font-label text-label-sm text-light-primary">{dec.name}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {dec.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Voice Message Upload / Record & Short Celebration Video Upload */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Voice Message */}
        <div className="rounded-xl bg-warm-ivory border border-light-outline-variant/70 p-4 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <MaterialIcon name="record_voice_over" className="text-rose-pink text-title-md" />
            <span className="font-label text-label-md text-light-primary">
              Personal Voice Message
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Plays alongside your handwritten letter in Scene 3.
          </p>
          <input
            ref={voiceInputRef}
            type="file"
            accept="audio/*"
            onChange={handleVoiceUpload}
            className="hidden"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleToggleRecordVoice}
              className={`px-3.5 py-2 rounded-full font-label text-label-sm transition-colors ${
                recording
                  ? 'bg-ruby-red text-white'
                  : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
              }`}
            >
              {recording ? 'Stop Recording' : 'Record Voice'}
            </button>
            <button
              type="button"
              onClick={() => voiceInputRef.current?.click()}
              className="px-3.5 py-2 rounded-full bg-soft-lavender border border-light-outline-variant font-label text-label-sm text-light-primary"
            >
              Upload Audio
            </button>
          </div>
          {recordError && <p className="font-body text-body-sm text-ruby-red">{recordError}</p>}
          {resolvedVoice && (
            <div className="flex flex-col gap-1.5 pt-1">
              <span className="font-mono text-label-sm text-light-secondary truncate">
                {gift.voiceMessageName || 'Voice note attached'}
              </span>
              <audio controls src={resolvedVoice} className="w-full h-9" />
              <button
                type="button"
                onClick={async () => {
                  await deleteMediaBlob(gift.voiceMessageUrl);
                  onUpdate({ voiceMessageUrl: undefined, voiceMessageName: undefined });
                }}
                className="self-start font-label text-label-sm text-ruby-red hover:underline"
              >
                Remove voice recording
              </button>
            </div>
          )}
        </div>

        {/* Short Celebration Video */}
        <div className="rounded-xl bg-warm-ivory border border-light-outline-variant/70 p-4 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <MaterialIcon name="videocam" className="text-light-secondary text-title-md" />
            <span className="font-label text-label-md text-light-primary">
              Short Birthday Video
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Plays inside Scene 5 Friends &amp; Celebration (MP4, MOV, or WebM).
          </p>
          <input
            ref={videoInputRef}
            type="file"
            accept="video/*"
            onChange={handleVideoUpload}
            className="hidden"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => videoInputRef.current?.click()}
              className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors"
            >
              {resolvedVideo ? 'Replace Video' : 'Upload Short Video'}
            </button>
            {resolvedVideo && (
              <button
                type="button"
                onClick={async () => {
                  await deleteMediaBlob(gift.videoUrl);
                  onUpdate({
                    hasVideoClip: false,
                    videoUrl: undefined,
                    videoFilename: 'No video attached yet',
                  });
                }}
                className="px-3.5 py-2 rounded-full border border-light-outline-variant font-label text-label-sm text-ruby-red"
              >
                Remove
              </button>
            )}
          </div>
          {resolvedVideo && (
            <div className="flex flex-col gap-1.5 pt-1">
              <span className="font-mono text-label-sm text-light-secondary truncate">
                {gift.videoFilename}
              </span>
              <video controls playsInline src={resolvedVideo} className="w-full max-h-36 rounded-lg bg-black" />
            </div>
          )}
        </div>
      </div>

      {/* Friend Birthday Wishes & Clips */}
      <div className="rounded-xl bg-warm-ivory border border-light-outline-variant/70 p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-label text-label-md text-light-primary block">
              Friend Birthday Wishes ({wishes.length})
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Add messages, voice wishes, or short videos from friends for Scene 5.
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {wishes.map((w) => (
            <div
              key={w.id}
              className="rounded-xl bg-soft-lavender/35 border border-light-outline-variant/50 p-3.5 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-light-primary">
                  {w.name} · {w.relationship}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveFriendWish(w.id)}
                  className="text-label-sm font-label text-ruby-red hover:underline"
                >
                  Remove
                </button>
              </div>
              <p className="font-body text-body-sm text-light-on-surface">“{w.message}”</p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <label className="cursor-pointer px-3 py-1 rounded-full bg-white border border-light-outline-variant font-label text-label-sm text-light-primary hover:bg-blush-pink/40">
                  {w.voiceName ? `Voice: ${w.voiceName}` : '+ Friend Voice Note'}
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={(e) => handleFriendMediaUpload(w.id, 'voice', e.target.files?.[0])}
                    className="hidden"
                  />
                </label>
                <label className="cursor-pointer px-3 py-1 rounded-full bg-white border border-light-outline-variant font-label text-label-sm text-light-primary hover:bg-blush-pink/40">
                  {w.videoName ? `Video: ${w.videoName}` : '+ Friend Video Clip'}
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => handleFriendMediaUpload(w.id, 'video', e.target.files?.[0])}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>

        {/* Add Friend Wish Quick Form */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-2 border-t border-light-outline-variant/40">
          <input
            type="text"
            value={newFriendName}
            onChange={(e) => setNewFriendName(e.target.value)}
            placeholder="Friend's name"
            className="sm:col-span-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-sm"
          />
          <input
            type="text"
            value={newFriendRel}
            onChange={(e) => setNewFriendRel(e.target.value)}
            placeholder="Relation (e.g. Sister)"
            className="sm:col-span-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-sm"
          />
          <input
            type="text"
            value={newFriendMsg}
            onChange={(e) => setNewFriendMsg(e.target.value)}
            placeholder="Birthday wish message..."
            className="sm:col-span-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-sm"
          />
          <button
            type="button"
            onClick={handleAddFriendWish}
            className="sm:col-span-2 px-3 py-2 rounded-lg bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors"
          >
            Add Wish
          </button>
        </div>
      </div>

      {/* Private Gift Passcode Control */}
      <div className="rounded-xl bg-warm-ivory border border-light-outline-variant/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <MaterialIcon name="shield_lock" className="text-champagne-gold text-title-md mt-0.5" />
          <div>
            <span className="font-label text-label-md text-light-primary block">
              Optional Recipient Passcode
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Recipients never need an account/login; add an optional secret code for extra privacy.
            </span>
          </div>
        </div>
        <input
          type="text"
          value={gift.passcode || ''}
          onChange={(e) => onUpdate({ passcode: e.target.value })}
          placeholder="Optional passcode"
          className="sm:w-44 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-2 font-mono text-body-sm text-light-on-surface"
        />
      </div>
    </div>
  );
};
