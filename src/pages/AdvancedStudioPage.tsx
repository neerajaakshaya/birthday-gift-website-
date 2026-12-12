import React, { useRef, useState } from 'react';
import { BirthdayStudioControls } from '../components/birthday/BirthdayStudioControls';
import { JourneyStepper } from '../components/JourneyStepper';
import { MaterialIcon } from '../components/MaterialIcon';
import { OccasionArtwork } from '../components/OccasionArtwork';
import { SafeImage } from '../components/SafeImage';
import { useEverafter } from '../context/EverafterContext';
import {
  ALL_OCCASIONS,
  BackgroundStyle,
  IMAGES,
  MemoryPhoto,
  OCCASION_META,
  ThemeKey,
  TypographyStyle,
} from '../data/everafterData';
import { readAndCompressImageFile } from '../utils/imageUtils';
import { deleteMediaBlob, saveMediaBlob } from '../utils/mediaStore';

const THEME_CONFIG: Record<ThemeKey, { label: string; swatch: string; bg: string; img?: string; dark?: boolean }> = {
  blush: {
    label: 'Blush Rose',
    swatch: 'bg-rose-pink border-light-surface-bright',
    bg: 'from-blush-pink via-champagne-tint/55 to-soft-lavender',
    img: IMAGES.occasionBirthday,
  },
  midnight: {
    label: 'Midnight Gold',
    swatch: 'bg-midnight-blue border-champagne-gold',
    bg: 'from-midnight-blue via-dark-surface-container-low to-midnight-blue',
    img: IMAGES.occasionNewYear,
    dark: true,
  },
  emerald: {
    label: 'Emerald',
    swatch: 'bg-emerald-deep border-champagne-gold',
    bg: 'from-emerald-deep via-emerald-deep to-midnight-blue',
    img: IMAGES.occasionChristmas,
    dark: true,
  },
  burgundy: {
    label: 'Burgundy',
    swatch: 'bg-burgundy-deep border-blush-pink',
    bg: 'from-burgundy-deep via-light-primary to-blush-pink/30',
    img: IMAGES.occasionAnniversary,
    dark: true,
  },
  amber: {
    label: 'Warm Amber',
    swatch: 'bg-[#D97736] border-[#FDE68A]',
    bg: 'from-[#FFF4E6] via-[#FFE5CC] to-[#FDF9F6]',
  },
  navy: {
    label: 'Academic Navy',
    swatch: 'bg-[#101D36] border-[#D4AF37]',
    bg: 'from-[#101D36] via-[#1B2E52] to-[#0A1224]',
    dark: true,
  },
  sage: {
    label: 'Sage Linen',
    swatch: 'bg-[#2E5A44] border-[#C9A461]',
    bg: 'from-[#EEF5EF] via-[#DCEADF] to-[#FDF9F6]',
  },
  twilight: {
    label: 'Twilight Dusk',
    swatch: 'bg-[#2F2859] border-[#FFEED7]',
    bg: 'from-[#1E1B38] via-[#2F2859] to-[#141226]',
    dark: true,
  },
};

const SONGS = [
  { name: 'Birthday Music Box', meta: 'Music Box · 2:30', duration: '02:30' },
  { name: 'Golden Hour Piano', meta: 'Warm · 2:45', duration: '02:45' },
  { name: 'La Vie En Rose', meta: 'Romantic · 3:12', duration: '03:12' },
  { name: 'Winter Nocturne', meta: 'Dreamy · 2:58', duration: '02:58' },
];

const ANIMATIONS = [
  'Floating Balloons & Confetti',
  'Golden Sparkles',
  'Soft Snowfall',
  'Rose Petals',
  'Floating Sky Lanterns',
  'Floating Botanical Leaves',
];

export const AdvancedStudioPage: React.FC = () => {
  const {
    navigate,
    activeGift,
    updateActiveGift,
    selectOccasionForStudio,
    selectCreationMode,
    saveCurrentAsDraft,
    musicPlaying,
    toggleMusicPlayback,
  } = useEverafter();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const [draftSaved, setDraftSaved] = useState(false);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);

  const meta = OCCASION_META[activeGift.occasion] || OCCASION_META.birthday;
  const occasionLabel = meta.title;

  const activeThemeCfg = THEME_CONFIG[activeGift.theme] || THEME_CONFIG.blush;

  let canvasBgClass = activeThemeCfg.bg;
  if (activeGift.background === 'parchment') {
    canvasBgClass = 'from-warm-ivory via-champagne-tint/45 to-warm-ivory';
  } else if (activeGift.background === 'starlight') {
    canvasBgClass = 'from-soft-lavender via-blush-pink/60 to-champagne-tint/50';
  }

  const greetingFontClass =
    activeGift.typography === 'sans'
      ? 'font-body'
      : activeGift.typography === 'italic'
        ? 'font-display italic'
        : 'font-display';

  const handleUploadPhotos = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const remaining = Math.max(0, 12 - activeGift.memories.length);
    const chosen = Array.from(files).slice(0, remaining);
    e.target.value = '';

    setUploadingPhotos(true);
    try {
      const added: MemoryPhoto[] = [];
      for (const file of chosen) {
        const compressed = await readAndCompressImageFile(file);
        added.push({
          id: `mem-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          src: compressed,
          filename: file.name,
          caption: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
          note: 'Added from your library',
        });
      }
      if (added.length > 0) {
        updateActiveGift({
          memories: [...activeGift.memories, ...added].slice(0, 12),
        });
      }
    } finally {
      setUploadingPhotos(false);
    }
  };

  const handleMoveMemory = (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= activeGift.memories.length) return;
    const copy = [...activeGift.memories];
    const temp = copy[index];
    copy[index] = copy[nextIndex];
    copy[nextIndex] = temp;
    updateActiveGift({ memories: copy });
  };

  const handleUpdateCaption = (id: string, caption: string) => {
    updateActiveGift({
      memories: activeGift.memories.map((m) => (m.id === id ? { ...m, caption } : m)),
    });
  };

  const handleRemoveMemory = (id: string) => {
    updateActiveGift({
      memories: activeGift.memories.filter((m) => m.id !== id),
    });
  };

  const handleSaveDraft = () => {
    saveCurrentAsDraft();
    setDraftSaved(true);
    window.setTimeout(() => setDraftSaved(false), 3000);
  };

  const activeSongMeta = SONGS.find((s) => s.name === activeGift.song) || SONGS[0];

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-warm-ivory via-soft-lavender/45 to-warm-ivory flex flex-col justify-between text-light-on-background">
      {/* STUDIO HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-warm-ivory/85 border-b border-light-outline-variant/40">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/templates')}
              className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              <MaterialIcon name="arrow_back" className="text-body-md" />
              <span>Templates</span>
            </button>
            <span className="text-light-outline-variant" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-2"
            >
              <MaterialIcon name="featured_seasonal_and_gifts" filled className="text-champagne-gold text-title-lg" />
              <span className="font-display text-headline-sm tracking-widest text-light-primary">
                EVERAFTER
              </span>
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/50">
            <MaterialIcon name="auto_awesome" filled className="text-champagne-gold text-body-md" />
            <span className="font-label text-label-md text-light-primary">
              Advanced Personalisation Studio
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline font-mono text-mono-md text-light-on-surface-variant">
              everafter.gift/{activeGift.slug}
            </span>
            <span className="px-3 py-1 rounded-full bg-soft-lavender text-light-primary font-label text-label-sm">
              {draftSaved ? 'Saved Just Now' : 'Draft Ready'}
            </span>
          </div>
        </div>
      </header>

      {/* STUDIO INTRO BANNER */}
      <section className="max-w-7xl w-full mx-auto px-6 md:px-8 pt-6 pb-2 flex flex-col gap-5">
        <JourneyStepper currentStep={4} />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-light-outline-variant/40 pb-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              Step 4–6 · Customise Your Digital Keepsake
            </span>
            <h1 className="font-display text-display-md text-light-primary text-balance">
              Make This Gift Uniquely Yours.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Enter details, upload photographs, and tailor every visual detail for your {activeGift.mode === '3d' ? 'Interactive 3D' : '2D Animation'} gift.
            </p>
          </div>
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-light-surface-container-lowest/85 border border-light-outline-variant/50 shadow-sm shrink-0">
            <MaterialIcon name={meta.icon} filled className="text-champagne-gold text-title-md" />
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-light-primary">
                {activeGift.templateName}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {occasionLabel} · {activeGift.mode === '3d' ? 'Interactive 3D' : 'Animation Mode'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TWO-COLUMN EDITING INTERFACE */}
      <main className="max-w-7xl w-full mx-auto px-6 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT SIDE: CUSTOMISATION PANEL */}
        <section aria-label="Customisation Panel" className="lg:col-span-6 flex flex-col gap-6">
          {/* 0. OCCASION & MODE SWITCHER */}
          <div className="rounded-2xl bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 p-6 shadow-lg flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-label text-label-md text-light-primary">Creation Mode</span>
              <div className="inline-flex p-1 rounded-full bg-soft-lavender/70 border border-light-outline-variant/50">
                <button
                  type="button"
                  onClick={() => selectCreationMode('animation')}
                  className={`px-3.5 py-1 rounded-full font-label text-label-sm transition-colors ${
                    activeGift.mode === 'animation'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-primary'
                  }`}
                >
                  2D Animation
                </button>
                <button
                  type="button"
                  onClick={() => selectCreationMode('3d')}
                  className={`px-3.5 py-1 rounded-full font-label text-label-sm transition-colors ${
                    activeGift.mode === '3d'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-primary'
                  }`}
                >
                  Interactive 3D
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ALL_OCCASIONS.map((occId) => {
                const active = activeGift.occasion === occId;
                return (
                  <button
                    key={occId}
                    type="button"
                    onClick={() => selectOccasionForStudio(occId, activeGift.mode)}
                    className={`px-3 py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-warm-ivory border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    {OCCASION_META[occId].title}
                  </button>
                );
              })}
            </div>
          </div>
          {/* 1. PERSONAL INFORMATION */}
          <div className="rounded-2xl bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 p-7 shadow-lg flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-light-outline-variant/40 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-soft-lavender flex items-center justify-center text-light-primary">
                  <MaterialIcon name="person_heart" className="text-title-md" />
                </div>
                <h2 className="font-display text-headline-sm text-light-primary">
                  Personal Information
                </h2>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Section 1 of 5
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="adv-recipient" className="font-label text-label-md text-light-primary">
                  Recipient Name
                </label>
                <input
                  id="adv-recipient"
                  type="text"
                  value={activeGift.recipientName}
                  onChange={(e) => updateActiveGift({ recipientName: e.target.value })}
                  className="w-full rounded-xl bg-warm-ivory/90 border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="adv-sender" className="font-label text-label-md text-light-primary">
                  Sender Name
                </label>
                <input
                  id="adv-sender"
                  type="text"
                  value={activeGift.senderName}
                  onChange={(e) =>
                    updateActiveGift({
                      senderName: e.target.value,
                      closingMessage: `With all my love, ${e.target.value.trim() || 'You'}`,
                    })
                  }
                  className="w-full rounded-xl bg-warm-ivory/90 border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="adv-relationship" className="font-label text-label-md text-light-primary">
                  Relationship
                </label>
                <select
                  id="adv-relationship"
                  value={activeGift.relationship}
                  onChange={(e) => updateActiveGift({ relationship: e.target.value })}
                  className="w-full rounded-xl bg-warm-ivory/90 border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                >
                  <option value="Best Friend">Best Friend</option>
                  <option value="Partner">Partner</option>
                  <option value="Sister">Sister</option>
                  <option value="Mother">Mother</option>
                  <option value="Husband">Husband</option>
                  <option value="Wife">Wife</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="adv-date" className="font-label text-label-md text-light-primary">
                  Special Date
                </label>
                <input
                  id="adv-date"
                  type="date"
                  value={activeGift.specialDate}
                  onChange={(e) => updateActiveGift({ specialDate: e.target.value })}
                  className="w-full rounded-xl bg-warm-ivory/90 border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>
            </div>
          </div>

          {/* 2. MESSAGES */}
          <div className="rounded-2xl bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 p-7 shadow-lg flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-light-outline-variant/40 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blush-pink flex items-center justify-center text-light-secondary">
                  <MaterialIcon name="edit_note" className="text-title-md" />
                </div>
                <h2 className="font-display text-headline-sm text-light-primary">Messages</h2>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Section 2 of 5
              </span>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="adv-greeting" className="font-label text-label-md text-light-primary">
                  Greeting Headline
                </label>
                <input
                  id="adv-greeting"
                  type="text"
                  value={activeGift.greetingHeadline}
                  onChange={(e) => updateActiveGift({ greetingHeadline: e.target.value })}
                  className="w-full rounded-xl bg-warm-ivory/90 border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="adv-letter" className="font-label text-label-md text-light-primary">
                  Personalised Letter
                </label>
                <textarea
                  id="adv-letter"
                  rows={4}
                  value={activeGift.letterBody}
                  onChange={(e) => updateActiveGift({ letterBody: e.target.value })}
                  className="w-full rounded-xl bg-warm-ivory/90 border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="adv-extra" className="font-label text-label-md text-light-primary">
                  Additional Message or Toast
                </label>
                <input
                  id="adv-extra"
                  type="text"
                  value={activeGift.extraMessage}
                  onChange={(e) => updateActiveGift({ extraMessage: e.target.value })}
                  className="w-full rounded-xl bg-warm-ivory/90 border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="adv-closing" className="font-label text-label-md text-light-primary">
                  Closing Message
                </label>
                <input
                  id="adv-closing"
                  type="text"
                  value={activeGift.closingMessage}
                  onChange={(e) => updateActiveGift({ closingMessage: e.target.value })}
                  className="w-full rounded-xl bg-warm-ivory/90 border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-light-outline-variant/30">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="adv-surprise-title" className="font-label text-label-md text-light-primary">
                    Hidden Surprise Title
                  </label>
                  <input
                    id="adv-surprise-title"
                    type="text"
                    value={activeGift.surpriseTitle || ''}
                    onChange={(e) => updateActiveGift({ surpriseTitle: e.target.value })}
                    placeholder={meta.defaultSurpriseTitle}
                    className="w-full rounded-xl bg-warm-ivory/90 border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="adv-surprise-sub" className="font-label text-label-md text-light-primary">
                    Surprise Details / Clue
                  </label>
                  <input
                    id="adv-surprise-sub"
                    type="text"
                    value={activeGift.surpriseSubtitle || ''}
                    onChange={(e) => updateActiveGift({ surpriseSubtitle: e.target.value })}
                    placeholder={meta.defaultSurpriseSubtitle}
                    className="w-full rounded-xl bg-warm-ivory/90 border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3. MEMORIES */}
          <div className="rounded-2xl bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 p-7 shadow-lg flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-light-outline-variant/40 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-champagne-tint flex items-center justify-center text-light-tertiary">
                  <MaterialIcon name="photo_library" className="text-title-md" />
                </div>
                <h2 className="font-display text-headline-sm text-light-primary">Memories</h2>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Section 3 of 5
              </span>
            </div>

            {/* Upload Photographs & Videos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-2xl border-2 border-dashed border-light-outline-variant bg-soft-lavender/35 p-4 flex flex-col items-start gap-2.5">
                <div className="flex items-center gap-2.5">
                  <MaterialIcon name="add_photo_alternate" className="text-light-primary text-title-lg" />
                  <span className="font-label text-label-md text-light-primary">
                    {uploadingPhotos ? 'Optimising Photos...' : 'Upload Photographs'}
                  </span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  JPG or PNG · {activeGift.memories.length} of 12 photos
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleUploadPhotos}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={activeGift.memories.length >= 12 || uploadingPhotos}
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-primary hover:bg-soft-lavender transition-colors disabled:opacity-50"
                >
                  + Add Photo
                </button>
              </div>

              <div className="rounded-2xl border-2 border-dashed border-light-outline-variant bg-blush-pink/35 p-4 flex flex-col items-start gap-2.5">
                <div className="flex items-center gap-2.5">
                  <MaterialIcon name="videocam" className="text-light-secondary text-title-lg" />
                  <span className="font-label text-label-md text-light-primary">
                    Upload Videos
                  </span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant truncate max-w-full">
                  {activeGift.hasVideoClip
                    ? activeGift.videoFilename
                    : 'MP4, MOV, or WebM · No clip attached'}
                </span>
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    e.target.value = '';
                    if (!file) return;
                    if (activeGift.videoUrl) {
                      await deleteMediaBlob(activeGift.videoUrl);
                    }
                    const uri = await saveMediaBlob(file, 'video');
                    updateActiveGift({
                      hasVideoClip: true,
                      videoUrl: uri,
                      videoFilename: file.name,
                    });
                  }}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => videoInputRef.current?.click()}
                  className="px-4 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-primary hover:bg-blush-pink/60 transition-colors"
                >
                  {activeGift.hasVideoClip ? 'Replace Video Toast' : '+ Upload Video Toast'}
                </button>
              </div>
            </div>

            {/* Arrange Photographs & Add Captions */}
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-primary">
                  Arrange Photographs &amp; Add Captions
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Use arrows to reorder
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {activeGift.memories.map((mem, idx) => (
                  <div
                    key={mem.id}
                    className="rounded-xl bg-warm-ivory/90 border border-light-outline-variant/60 p-3 flex items-center gap-3"
                  >
                    <SafeImage
                      src={mem.src}
                      alt={mem.caption}
                      className="w-16 h-16 object-cover rounded-lg shrink-0"
                    />
                    <div className="flex-1 flex flex-col gap-1">
                      <label
                        htmlFor={`caption-${mem.id}`}
                        className="font-label text-label-sm text-light-on-surface-variant"
                      >
                        Caption
                      </label>
                      <input
                        id={`caption-${mem.id}`}
                        type="text"
                        value={mem.caption}
                        onChange={(e) => handleUpdateCaption(mem.id, e.target.value)}
                        className="w-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/70 px-3 py-1.5 font-body text-body-sm text-light-on-surface"
                      />
                    </div>
                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMoveMemory(idx, -1)}
                        aria-label="Move photo up"
                        className="w-7 h-7 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-soft-lavender disabled:opacity-40"
                      >
                        <MaterialIcon name="keyboard_arrow_up" className="text-body-md" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === activeGift.memories.length - 1}
                        onClick={() => handleMoveMemory(idx, 1)}
                        aria-label="Move photo down"
                        className="w-7 h-7 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-soft-lavender disabled:opacity-40"
                      >
                        <MaterialIcon name="keyboard_arrow_down" className="text-body-md" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveMemory(mem.id)}
                      aria-label={`Delete ${mem.caption}`}
                      className="w-7 h-7 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-ruby-red hover:bg-blush-pink/50 shrink-0"
                    >
                      <MaterialIcon name="delete_outline" className="text-body-md" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {activeGift.occasion === 'birthday' && (
            <BirthdayStudioControls gift={activeGift} onUpdate={updateActiveGift} />
          )}

          {/* 4. APPEARANCE */}
          <div className="rounded-2xl bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 p-7 shadow-lg flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-light-outline-variant/40 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-soft-lavender flex items-center justify-center text-light-primary">
                  <MaterialIcon name="palette" className="text-title-md" />
                </div>
                <h2 className="font-display text-headline-sm text-light-primary">Appearance</h2>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Section 4 of 5
              </span>
            </div>

            {/* Theme Colours */}
            <div className="flex flex-col gap-2.5">
              <span className="font-label text-label-md text-light-primary">Theme Colours</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {(Object.keys(THEME_CONFIG) as ThemeKey[]).map((key) => {
                  const cfg = THEME_CONFIG[key];
                  const active = activeGift.theme === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updateActiveGift({ theme: key })}
                      className={`rounded-xl p-3 flex flex-col items-center gap-1.5 transition-all ${
                        active
                          ? 'border-2 border-light-primary bg-blush-pink/60'
                          : 'border border-light-outline-variant bg-warm-ivory/90 hover:bg-soft-lavender/40'
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-full border ${cfg.swatch}`} />
                      <span className="font-label text-label-sm text-light-primary">
                        {cfg.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Background Style */}
            <div className="flex flex-col gap-2.5">
              <span className="font-label text-label-md text-light-primary">Background</span>
              <div className="grid grid-cols-3 gap-3">
                {(
                  [
                    { id: 'silk', label: 'Silk Gradient' },
                    { id: 'starlight', label: 'Starlight Glow' },
                    { id: 'parchment', label: 'Warm Ivory' },
                  ] as { id: BackgroundStyle; label: string }[]
                ).map((bgOpt) => {
                  const active = activeGift.background === bgOpt.id;
                  return (
                    <button
                      key={bgOpt.id}
                      type="button"
                      onClick={() => updateActiveGift({ background: bgOpt.id })}
                      className={`px-4 py-2.5 rounded-xl font-label text-label-sm transition-all ${
                        active
                          ? 'border-2 border-light-primary bg-soft-lavender/60 text-light-primary'
                          : 'border border-light-outline-variant bg-warm-ivory/90 text-light-on-surface-variant'
                      }`}
                    >
                      {bgOpt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Typography */}
            <div className="flex flex-col gap-2.5">
              <span className="font-label text-label-md text-light-primary">Typography</span>
              <div className="grid grid-cols-3 gap-3">
                {(
                  [
                    { id: 'serif', label: 'Editorial Serif', fontClass: 'font-display text-title-md' },
                    { id: 'sans', label: 'Modern Sans', fontClass: 'font-body text-body-md' },
                    {
                      id: 'italic',
                      label: 'Poetic Italic',
                      fontClass: 'font-display italic text-title-md',
                    },
                  ] as { id: TypographyStyle; label: string; fontClass: string }[]
                ).map((t) => {
                  const active = activeGift.typography === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => updateActiveGift({ typography: t.id })}
                      className={`px-4 py-2.5 rounded-xl ${t.fontClass} transition-all ${
                        active
                          ? 'border-2 border-light-primary bg-soft-lavender/60 text-light-primary'
                          : 'border border-light-outline-variant bg-warm-ivory/90 text-light-on-surface-variant'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Animation Style */}
            <div className="flex flex-col gap-2.5">
              <span className="font-label text-label-md text-light-primary">Animation Style</span>
              <div className="flex flex-wrap gap-2.5">
                {ANIMATIONS.map((anim) => {
                  const active = activeGift.animationStyle === anim;
                  return (
                    <button
                      key={anim}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updateActiveGift({ animationStyle: anim })}
                      className={`px-4 py-2 rounded-full font-label text-label-sm transition-colors ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-warm-ivory border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                      }`}
                    >
                      {anim}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 5. MUSIC */}
          <div className="rounded-2xl bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 p-7 shadow-lg flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-light-outline-variant/40 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-champagne-tint flex items-center justify-center text-light-tertiary">
                  <MaterialIcon name="music_note" className="text-title-md" />
                </div>
                <h2 className="font-display text-headline-sm text-light-primary">Music</h2>
              </div>

              <button
                type="button"
                aria-pressed={activeGift.musicEnabled}
                onClick={() => updateActiveGift({ musicEnabled: !activeGift.musicEnabled })}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-label text-label-sm transition-colors ${
                  activeGift.musicEnabled
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-warm-ivory border border-light-outline-variant text-light-on-surface-variant'
                }`}
              >
                <MaterialIcon
                  name={activeGift.musicEnabled ? 'volume_up' : 'volume_off'}
                  className="text-body-md"
                />
                <span>{activeGift.musicEnabled ? 'Music Enabled' : 'Music Muted'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {SONGS.map((s) => {
                const active = activeGift.song === s.name;
                return (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => updateActiveGift({ song: s.name, musicEnabled: true })}
                    className={`rounded-xl px-4 py-3 flex flex-col gap-1 text-left transition-all ${
                      active
                        ? 'border-2 border-light-primary bg-soft-lavender/60'
                        : 'border border-light-outline-variant bg-warm-ivory/90 hover:bg-soft-lavender/30'
                    }`}
                  >
                    <span className="font-label text-label-sm text-light-primary">{s.name}</span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {s.meta}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Preview Music Bar */}
            <div className="rounded-xl bg-warm-ivory/90 border border-light-outline-variant/60 px-4 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (!activeGift.musicEnabled) {
                      updateActiveGift({ musicEnabled: true });
                    }
                    toggleMusicPlayback(activeGift.song);
                  }}
                  aria-label={musicPlaying ? 'Pause music preview' : 'Play music preview'}
                  className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shadow-sm hover:bg-light-primary-container transition-colors"
                >
                  <MaterialIcon
                    name={musicPlaying ? 'pause' : 'play_arrow'}
                    className="text-title-md"
                  />
                </button>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-primary">
                    Preview: {activeGift.song}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {musicPlaying ? 'Playing preview sample...' : 'Click to listen to soundtrack'}
                  </span>
                </div>
              </div>
              <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                {activeSongMeta.duration}
              </span>
            </div>
          </div>
        </section>

        {/* RIGHT SIDE: LIVE PREVIEW */}
        <aside
          aria-label="Live Gift Website Preview"
          className="lg:col-span-6 lg:sticky lg:top-24 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-pink" />
              <span className="font-label text-label-md text-light-primary">
                Live Gift Website Preview
              </span>
            </div>
            <span className="font-label text-label-sm text-light-secondary">
              Animation: {activeGift.animationStyle}
            </span>
          </div>

          {/* Realistic Preview Browser Window */}
          <div className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/60 shadow-2xl overflow-hidden flex flex-col">
            {/* Browser Chrome */}
            <div className="bg-warm-ivory/95 border-b border-light-outline-variant/50 px-5 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-pink/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-champagne-gold/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant" />
              </div>
              <div className="px-4 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/50">
                <span className="font-mono text-mono-md text-light-on-surface-variant">
                  everafter.gift/{activeGift.slug}
                </span>
              </div>
              <span className="font-label text-label-sm text-light-primary">
                {activeGift.musicEnabled ? `♪ ${activeGift.song}` : '♪ Music Off'}
              </span>
            </div>

            {/* Live Website Canvas */}
            <div
              className={`bg-gradient-to-b ${canvasBgClass} p-6 flex flex-col gap-5 transition-colors duration-surface-enter`}
            >
              {/* Top Meta Pill */}
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/40 font-label text-label-sm text-light-primary">
                  For My {activeGift.relationship}
                </span>
                <span className="px-3.5 py-1 rounded-full bg-light-surface-container-lowest/90 font-mono text-mono-md text-light-secondary">
                  {activeGift.specialDate || '2026-10-14'}
                </span>
              </div>

              {/* Gift Artwork Preview */}
              <div className="rounded-xl overflow-hidden shadow-lg border border-light-surface-bright bg-light-surface-container-lowest relative">
                <OccasionArtwork
                  occasion={activeGift.occasion}
                  mode={activeGift.mode}
                  image={activeThemeCfg.img || meta.heroImage}
                  title={activeGift.templateName}
                  className="w-full h-56"
                />
              </div>

              {/* Greeting & Letter Card */}
              <div className="rounded-2xl bg-light-surface-container-lowest/95 backdrop-blur-md border border-light-outline-variant/40 p-6 shadow-md flex flex-col gap-3">
                <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                  For {activeGift.recipientName.trim() || 'Someone Special'}
                </span>
                <h2 className={`${greetingFontClass} text-headline-lg text-light-primary text-balance`}>
                  {activeGift.greetingHeadline.trim() || 'Happy Celebration'}
                </h2>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  {activeGift.letterBody}
                </p>
                {activeGift.extraMessage.trim() && (
                  <div className="rounded-xl bg-soft-lavender/45 border border-light-outline-variant/40 px-4 py-3">
                    <p className="font-body text-body-sm italic text-light-primary">
                      “{activeGift.extraMessage}”
                    </p>
                  </div>
                )}
                <span className="font-display italic text-headline-sm text-light-secondary pt-2 border-t border-light-outline-variant/30">
                  {activeGift.closingMessage}
                </span>
              </div>

              {/* Live Photo & Video Memories */}
              <div className="rounded-2xl bg-light-surface-container-lowest/90 border border-light-outline-variant/40 p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-light-primary">
                    Curated Memories ({activeGift.memories.length} Photos ·{' '}
                    {activeGift.hasVideoClip ? '1 Video' : 'No Video'})
                  </span>
                  {activeGift.hasVideoClip && (
                    <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-secondary">
                      <MaterialIcon name="play_circle" className="text-body-sm" />
                      <span>Toast Video</span>
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {activeGift.memories.slice(0, 6).map((mem) => (
                    <div key={mem.id} className="flex flex-col gap-1.5">
                      <SafeImage
                        src={mem.src}
                        alt={mem.caption}
                        className="w-full h-24 object-cover rounded-xl border border-light-surface-bright shadow-sm"
                      />
                      <span className="font-body text-body-sm text-light-on-surface-variant line-clamp-2">
                        {mem.caption}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* BOTTOM ACTIONS BAR */}
      <footer className="sticky bottom-0 z-40 backdrop-blur-md bg-warm-ivory/90 border-t border-light-outline-variant/50">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-soft-lavender transition-colors"
            >
              <MaterialIcon name="bookmark" className="text-body-md" />
              <span>{draftSaved ? 'Draft Saved' : 'Save Draft'}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/preview/final')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-soft-lavender transition-colors"
            >
              <MaterialIcon name="visibility" className="text-body-md" />
              <span>Preview Final Experience</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigate('/preview/final')}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-lg transition-transform duration-state-change hover:-translate-y-0.5 hover:bg-light-primary-container"
          >
            <span>Preview &amp; Continue</span>
            <MaterialIcon name="arrow_forward" className="text-body-md text-champagne-gold" />
          </button>
        </div>
      </footer>
    </div>
  );
};
