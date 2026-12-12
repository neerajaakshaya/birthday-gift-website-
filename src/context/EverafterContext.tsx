import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ALL_OCCASIONS,
  CreationMode,
  DEFAULT_ACTIVE_GIFT,
  DEFAULT_FRIEND_WISHES,
  getTemplatesForOccasionAndMode,
  GiftDraft,
  INITIAL_CREATIONS,
  INITIAL_ORDERS,
  INITIAL_PROFILE,
  OCCASION_META,
  OccasionId,
  OrderRecord,
  PackageId,
  UserProfile,
} from '../data/everafterData';
import { publishGiftWithRepository, SupabaseSyncResult } from '../services/giftRepository';
import { soundtrackPlayer } from '../utils/soundtrack';

export type AppRoute =
  | '/'
  | '/explore'
  | '/experiences'
  | '/templates'
  | '/experience/birthday'
  | '/experience/anniversary'
  | '/experience/love'
  | '/experience/friendship'
  | '/experience/christmas'
  | '/experience/newyear'
  | '/experience/graduation'
  | '/experience/thankyou'
  | '/experience/justbecause'
  | '/studio'
  | '/studio/advanced'
  | '/preview/free'
  | '/preview/final'
  | '/checkout'
  | '/published'
  | '/dashboard'
  | '/gift';

interface EverafterContextValue {
  route: AppRoute;
  routeSlug: string | null;
  routeToken: string | null;
  navigate: (to: AppRoute, hashSectionOrSlug?: string) => void;
  exploreFilter: 'all' | OccasionId;
  setExploreFilter: (f: 'all' | OccasionId) => void;
  activeGift: GiftDraft;
  updateActiveGift: (patch: Partial<GiftDraft>) => void;
  selectOccasionForStudio: (occasion: OccasionId, mode?: CreationMode) => void;
  selectCreationMode: (mode: CreationMode) => void;
  selectPackage: (packageId: PackageId, price: number) => void;
  creations: GiftDraft[];
  orders: OrderRecord[];
  profile: UserProfile;
  updateProfile: (profile: UserProfile) => void;
  saveCurrentAsDraft: () => void;
  publishCurrentGift: (orderEmail?: string) => void;
  lastSyncStatus: SupabaseSyncResult | null;
  loadGiftIntoStudio: (gift: GiftDraft) => void;
  getGiftBySlug: (slug: string) => GiftDraft | undefined;
  lastPublishedGift: GiftDraft | null;
  musicPlaying: boolean;
  toggleMusicPlayback: (song?: string) => void;
}

const STORAGE_KEYS = {
  ACTIVE_GIFT: 'everafter_active_gift_v2',
  CREATIONS: 'everafter_creations_v2',
  ORDERS: 'everafter_orders_v2',
  PROFILE: 'everafter_profile_v2',
};

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/explore',
  '/experiences',
  '/templates',
  '/experience/birthday',
  '/experience/anniversary',
  '/experience/love',
  '/experience/friendship',
  '/experience/christmas',
  '/experience/newyear',
  '/experience/graduation',
  '/experience/thankyou',
  '/experience/justbecause',
  '/studio',
  '/studio/advanced',
  '/preview/free',
  '/preview/final',
  '/checkout',
  '/published',
  '/dashboard',
  '/gift',
];

function parseHashLocation(): { route: AppRoute; slug: string | null; token: string | null } {
  if (typeof window === 'undefined') return { route: '/', slug: null, token: null };
  const raw = window.location.hash.replace(/^#/, '');
  const [cleanPath, queryStr] = raw.split('?');
  const clean = cleanPath || '/';
  const token = queryStr ? new URLSearchParams(queryStr).get('k') : null;
  if (clean.startsWith('/gift/')) {
    const slug = clean.slice('/gift/'.length).replace(/\/$/, '');
    return { route: '/gift', slug: slug || null, token };
  }
  if (VALID_ROUTES.includes(clean as AppRoute)) {
    return { route: clean as AppRoute, slug: null, token };
  }
  return { route: '/', slug: null, token };
}

const EverafterContext = createContext<EverafterContextValue | null>(null);

export const EverafterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [{ route, slug: routeSlug, token: routeToken }, setRouteState] = useState(() =>
    parseHashLocation()
  );
  const [exploreFilter, setExploreFilter] = useState<'all' | OccasionId>('all');
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [lastSyncStatus, setLastSyncStatus] = useState<SupabaseSyncResult | null>(null);

  const [activeGift, setActiveGift] = useState<GiftDraft>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ACTIVE_GIFT);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<GiftDraft>;
        return {
          ...DEFAULT_ACTIVE_GIFT,
          ...parsed,
          mode: parsed.mode === 'animation' || parsed.mode === '3d' ? parsed.mode : '3d',
          occasion:
            parsed.occasion && ALL_OCCASIONS.includes(parsed.occasion)
              ? parsed.occasion
              : 'birthday',
          friendWishes:
            parsed.friendWishes && parsed.friendWishes.length > 0
              ? parsed.friendWishes
              : DEFAULT_FRIEND_WISHES,
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_ACTIVE_GIFT;
  });

  const [creations, setCreations] = useState<GiftDraft[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CREATIONS);
      if (saved) {
        const parsed = JSON.parse(saved) as GiftDraft[];
        return parsed.map((g) => ({
          ...DEFAULT_ACTIVE_GIFT,
          ...g,
          mode: g.mode === 'animation' || g.mode === '3d' ? g.mode : '3d',
        }));
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_CREATIONS;
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      if (saved) return JSON.parse(saved) as OrderRecord[];
    } catch {
      // ignore storage errors
    }
    return INITIAL_ORDERS;
  });

  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (saved) return JSON.parse(saved) as UserProfile;
    } catch {
      // ignore storage errors
    }
    return INITIAL_PROFILE;
  });

  const [lastPublishedGift, setLastPublishedGift] = useState<GiftDraft | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_GIFT, JSON.stringify(activeGift));
    } catch {
      // ignore quota errors
    }
  }, [activeGift]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CREATIONS, JSON.stringify(creations));
    } catch {
      // ignore
    }
  }, [creations]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  useEffect(() => {
    const onHashChange = () => {
      setRouteState(parseHashLocation());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      soundtrackPlayer.stop();
    };
  }, []);

  const navigate = (to: AppRoute, hashSectionOrSlug?: string) => {
    if (to === '/gift' && hashSectionOrSlug) {
      const targetHash = `#/gift/${hashSectionOrSlug}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      const [slugPart, qPart] = hashSectionOrSlug.split('?');
      const token = qPart ? new URLSearchParams(qPart).get('k') : null;
      setRouteState({ route: '/gift', slug: slugPart || null, token });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (window.location.hash !== `#${to}`) {
      window.location.hash = `#${to}`;
    }
    setRouteState({ route: to, slug: null, token: null });
    if (hashSectionOrSlug) {
      window.setTimeout(() => {
        const el = document.getElementById(hashSectionOrSlug);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const updateActiveGift = (patch: Partial<GiftDraft>) => {
    setActiveGift((prev) => {
      const next = { ...prev, ...patch };
      if (patch.recipientName !== undefined && !patch.slug) {
        const cleaned = patch.recipientName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
        if (cleaned) {
          next.slug = cleaned;
        }
      }
      return next;
    });
  };

  const selectOccasionForStudio = (occasion: OccasionId, mode?: CreationMode) => {
    const meta = OCCASION_META[occasion];
    setActiveGift((prev) => {
      const targetMode = mode || prev.mode || '3d';
      const matchingTemplates = getTemplatesForOccasionAndMode(occasion, targetMode);
      const firstTpl = matchingTemplates[0];
      const firstName = (prev.recipientName || 'Friend').split(' ')[0] || 'Friend';

      return {
        ...prev,
        occasion,
        mode: targetMode,
        theme: firstTpl?.theme || meta.theme,
        templateId: firstTpl?.id || prev.templateId,
        templateName: firstTpl?.name || meta.tagline,
        animationStyle: firstTpl?.animationStyle || meta.defaultAnimationStyle,
        song: occasion === 'birthday' ? 'Birthday Music Box' : meta.defaultSong,
        greetingHeadline: meta.defaultGreeting(firstName),
        letterBody: meta.defaultLetter,
        extraMessage: meta.defaultExtra,
        surpriseTitle: meta.defaultSurpriseTitle,
        surpriseSubtitle: meta.defaultSurpriseSubtitle,
        milestones: meta.defaultMilestones,
        cakeDesign: prev.cakeDesign || 'velvet-berry',
        characterChoice: prev.characterChoice || 'teddy',
        decorationStyle: prev.decorationStyle || 'balloons-gold',
        friendWishes:
          prev.friendWishes && prev.friendWishes.length > 0
            ? prev.friendWishes
            : DEFAULT_FRIEND_WISHES,
      };
    });
  };

  const selectCreationMode = (mode: CreationMode) => {
    setActiveGift((prev) => {
      const matchingTemplates = getTemplatesForOccasionAndMode(prev.occasion, mode);
      const firstTpl = matchingTemplates[0];
      return {
        ...prev,
        mode,
        templateId: firstTpl?.id || prev.templateId,
        templateName: firstTpl?.name || prev.templateName,
        animationStyle: firstTpl?.animationStyle || prev.animationStyle,
        experience:
          mode === '3d'
            ? prev.experience === 'The Love Letter'
              ? 'The Gift Box Reveal'
              : prev.experience
            : prev.experience === 'The Gift Box Reveal'
              ? 'The Memory Lane'
              : prev.experience,
      };
    });
  };

  const selectPackage = (packageId: PackageId, price: number) => {
    updateActiveGift({ packageId, price });
  };

  const saveCurrentAsDraft = () => {
    const nowLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
    const draftItem: GiftDraft = {
      ...activeGift,
      status: 'draft',
      updatedAt: nowLabel,
    };
    setCreations((prev) => {
      const idx = prev.findIndex((g) => g.id === draftItem.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = draftItem;
        return copy;
      }
      return [draftItem, ...prev];
    });
  };

  const publishCurrentGift = () => {
    const nowLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
    const uniqueSuffix = Math.random().toString(36).slice(2, 6);
    const baseSlug = (activeGift.slug || 'keepsake')
      .replace(/-[a-z0-9]{4}$/, '')
      .slice(0, 28);
    const publishedSlug = `${baseSlug}-${uniqueSuffix}`;
    const generatedToken =
      activeGift.accessToken ||
      `ea-${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;

    const publishedItem: GiftDraft = {
      ...activeGift,
      id: activeGift.id.startsWith('pub-') ? activeGift.id : `pub-${Date.now()}`,
      slug: publishedSlug,
      accessToken: generatedToken,
      status: 'published',
      updatedAt: nowLabel,
    };
    setLastPublishedGift(publishedItem);
    setActiveGift(publishedItem);
    setCreations((prev) => {
      const filtered = prev.filter((g) => g.id !== activeGift.id && g.id !== publishedItem.id);
      return [publishedItem, ...filtered];
    });
    const meta = OCCASION_META[publishedItem.occasion];
    const occLabel = meta ? meta.title : publishedItem.occasion;
    const newOrder: OrderRecord = {
      id: `#EA-${Math.floor(3120 + Math.random() * 800)}`,
      recipientLabel: `${publishedItem.recipientName} (${occLabel})`,
      packageLabel: `${publishedItem.packageId} Package`,
      modeLabel: publishedItem.mode === '3d' ? 'Interactive 3D' : 'Animation Experience',
      dateLabel: nowLabel,
      amount: publishedItem.price,
      status: 'Paid & Verified',
    };
    setOrders((prev) => [newOrder, ...prev]);

    void publishGiftWithRepository(publishedItem).then(({ sync }) => {
      setLastSyncStatus(sync);
    });
  };

  const loadGiftIntoStudio = (gift: GiftDraft) => {
    setActiveGift({
      ...DEFAULT_ACTIVE_GIFT,
      ...gift,
      mode: gift.mode || '3d',
    });
  };

  const getGiftBySlug = (slug: string): GiftDraft | undefined => {
    return (
      creations.find((c) => c.slug === slug) ||
      (lastPublishedGift?.slug === slug ? lastPublishedGift : undefined) ||
      (activeGift.slug === slug ? activeGift : undefined)
    );
  };

  const updateProfile = (next: UserProfile) => {
    setProfile(next);
  };

  const toggleMusicPlayback = (song?: string) => {
    const targetSong = song || activeGift.song;
    if (musicPlaying) {
      soundtrackPlayer.stop();
      setMusicPlaying(false);
    } else {
      soundtrackPlayer.start(targetSong);
      setMusicPlaying(true);
    }
  };

  return (
    <EverafterContext.Provider
      value={{
        route,
        routeSlug,
        routeToken,
        navigate,
        exploreFilter,
        setExploreFilter,
        activeGift,
        updateActiveGift,
        selectOccasionForStudio,
        selectCreationMode,
        selectPackage,
        creations,
        orders,
        profile,
        updateProfile,
        saveCurrentAsDraft,
        publishCurrentGift,
        lastSyncStatus,
        loadGiftIntoStudio,
        getGiftBySlug,
        lastPublishedGift,
        musicPlaying,
        toggleMusicPlayback,
      }}
    >
      {children}
    </EverafterContext.Provider>
  );
};

export function useEverafter() {
  const ctx = useContext(EverafterContext);
  if (!ctx) throw new Error('useEverafter must be used within EverafterProvider');
  return ctx;
}
