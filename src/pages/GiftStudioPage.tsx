import React, { useRef, useState } from 'react';
import { BirthdayStudioControls } from '../components/birthday/BirthdayStudioControls';
import { JourneyStepper } from '../components/JourneyStepper';
import { MaterialIcon } from '../components/MaterialIcon';
import { OccasionArtwork } from '../components/OccasionArtwork';
import { SafeImage } from '../components/SafeImage';
import { useEverafter } from '../context/EverafterContext';
import {
  ALL_OCCASIONS,
  MemoryPhoto,
  OCCASION_META,
  ThemeKey,
} from '../data/everafterData';
import { readAndCompressImageFile } from '../utils/imageUtils';

const THEME_CANVAS: Record<ThemeKey, { label: string; swatchClass: string; canvasBg: string; isDark?: boolean }> = {
  blush: {
    label: 'Blush Rose',
    swatchClass: 'bg-rose-pink border-light-surface-bright',
    canvasBg: 'from-blush-pink via-champagne-tint/55 to-soft-lavender',
  },
  emerald: {
    label: 'Emerald',
    swatchClass: 'bg-emerald-deep border-champagne-gold',
    canvasBg: 'from-emerald-deep via-emerald-deep to-midnight-blue',
    isDark: true,
  },
  midnight: {
    label: 'Midnight Gold',
    swatchClass: 'bg-midnight-blue border-champagne-gold',
    canvasBg: 'from-midnight-blue via-dark-surface-container-low to-midnight-blue',
    isDark: true,
  },
  burgundy: {
    label: 'Burgundy',
    swatchClass: 'bg-burgundy-deep border-blush-pink',
    canvasBg: 'from-burgundy-deep via-light-primary to-blush-pink/30',
    isDark: true,
  },
  amber: {
    label: 'Warm Amber',
    swatchClass: 'bg-[#D97736] border-[#FDE68A]',
    canvasBg: 'from-[#FFF4E6] via-[#FFE5CC] to-[#FDF9F6]',
  },
  navy: {
    label: 'Academic Navy',
    swatchClass: 'bg-[#101D36] border-[#D4AF37]',
    canvasBg: 'from-[#101D36] via-[#1B2E52] to-[#0A1224]',
    isDark: true,
  },
  sage: {
    label: 'Sage Linen',
    swatchClass: 'bg-[#2E5A44] border-[#C9A461]',
    canvasBg: 'from-[#EEF5EF] via-[#DCEADF] to-[#FDF9F6]',
  },
  twilight: {
    label: 'Twilight Dusk',
    swatchClass: 'bg-[#2F2859] border-[#FFEED7]',
    canvasBg: 'from-[#1E1B38] via-[#2F2859] to-[#141226]',
    isDark: true,
  },
};

const MUSIC_OPTIONS = [
  { song: 'Birthday Music Box', shortLabel: 'Birthday Box' },
  { song: 'Golden Hour Piano', shortLabel: 'Golden Hour' },
  { song: 'La Vie En Rose', shortLabel: 'La Vie En Rose' },
  { song: 'Winter Nocturne', shortLabel: 'Nocturne' },
];

const ANIMATION_CHIPS = [
  'Floating Balloons & Confetti',
  'Soft Snowfall',
  'Golden Sparkles',
  'Rose Petals',
  'Floating Sky Lanterns',
  'Floating Botanical Leaves',
];

export const GiftStudioPage: React.FC = () => {
  const {
    navigate,
    activeGift,
    updateActiveGift,
    selectOccasionForStudio,
    selectCreationMode,
    saveCurrentAsDraft,
  } = useEverafter();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);

  const meta = OCCASION_META[activeGift.occasion] || OCCASION_META.birthday;
  const currentThemeCfg = THEME_CANVAS[activeGift.theme] || THEME_CANVAS.blush;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const remaining = Math.max(0, 8 - activeGift.memories.length);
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
          note: 'Added in studio',
        });
      }
      if (added.length > 0) {
        updateActiveGift({
          memories: [...activeGift.memories, ...added].slice(0, 8),
        });
      }
    } finally {
      setUploadingPhotos(false);
    }
  };

  const handleRemoveMemory = (id: string) => {
    updateActiveGift({
      memories: activeGift.memories.filter((m) => m.id !== id),
    });
  };

  const handleSaveProgress = () => {
    saveCurrentAsDraft();
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 2600);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-warm-ivory via-soft-lavender/40 to-warm-ivory flex flex-col justify-between text-light-on-background">
      {/* STUDIO HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-warm-ivory/80 border-b border-light-outline-variant/40">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/templates')}
              className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"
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
              className="flex items-center gap-2 whitespace-nowrap"
            >
              <MaterialIcon name="featured_seasonal_and_gifts" filled className="text-champagne-gold text-title-lg" />
              <span className="font-display text-headline-sm tracking-widest text-light-primary">
                EVERAFTER
              </span>
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-surface-container-lowest/85 border border-light-outline-variant/50">
            <MaterialIcon name="auto_awesome" filled className="text-champagne-gold text-body-md" />
            <span className="font-label text-label-md text-light-primary">
              Gift Personalisation Studio
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline font-mono text-mono-md text-light-on-surface-variant">
              everafter.gift/{activeGift.slug}
            </span>
            <button
              type="button"
              onClick={() => navigate('/studio/advanced')}
              className="px-3.5 py-1.5 rounded-full bg-soft-lavender border border-light-outline-variant/60 font-label text-label-sm text-light-primary hover:bg-blush-pink/60 transition-colors whitespace-nowrap"
            >
              Advanced Studio
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl w-full mx-auto px-6 md:px-8 pt-6">
        <JourneyStepper currentStep={4} />
      </div>

      {/* MAIN TWO-COLUMN STUDIO WORKSPACE */}
      <main className="max-w-7xl w-full mx-auto px-6 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* LEFT SIDE: PERSONALISATION FORM */}
        <section
          aria-label="Personalisation Form"
          className="lg:col-span-6 rounded-2xl bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 p-6 md:p-8 shadow-xl flex flex-col gap-7"
        >
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              Craft Your Keepsake
            </span>
            <h1 className="font-display text-headline-lg text-light-primary">
              Personalise Your Gift
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Every detail updates your {activeGift.mode === '3d' ? 'Interactive 3D' : 'Animation'} gift preview in real time.
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-light-primary">Gift Mode</span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => selectCreationMode('animation')}
                className={`px-4 py-3 rounded-xl font-label text-label-sm flex items-center justify-center gap-2 transition-all ${
                  activeGift.mode === 'animation'
                    ? 'border-2 border-light-primary bg-blush-pink/50 text-light-primary shadow-sm'
                    : 'border border-light-outline-variant bg-warm-ivory/80 text-light-on-surface-variant'
                }`}
              >
                <MaterialIcon name="auto_stories" className="text-body-md" />
                <span>Animation Experience</span>
              </button>
              <button
                type="button"
                onClick={() => selectCreationMode('3d')}
                className={`px-4 py-3 rounded-xl font-label text-label-sm flex items-center justify-center gap-2 transition-all ${
                  activeGift.mode === '3d'
                    ? 'border-2 border-light-primary bg-soft-lavender text-light-primary shadow-sm'
                    : 'border border-light-outline-variant bg-warm-ivory/80 text-light-on-surface-variant'
                }`}
              >
                <MaterialIcon name="view_in_ar" className="text-body-md" />
                <span>Interactive 3D</span>
              </button>
            </div>
          </div>

          {/* Occasion Selector (All 9) */}
          <div className="flex flex-col gap-2.5">
            <span className="font-label text-label-md text-light-primary">Occasion</span>
            <div className="flex flex-wrap gap-2">
              {ALL_OCCASIONS.map((occId) => {
                const active = activeGift.occasion === occId;
                return (
                  <button
                    key={occId}
                    type="button"
                    aria-pressed={active}
                    onClick={() => selectOccasionForStudio(occId, activeGift.mode)}
                    className={`px-3.5 py-2 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'bg-warm-ivory border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    {OCCASION_META[occId].title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Names & Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="studio-recipient" className="font-label text-label-md text-light-primary">
                Recipient Name
              </label>
              <input
                id="studio-recipient"
                type="text"
                value={activeGift.recipientName}
                onChange={(e) => updateActiveGift({ recipientName: e.target.value })}
                className="w-full rounded-xl bg-warm-ivory/80 border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="studio-sender" className="font-label text-label-md text-light-primary">
                Sender Name
              </label>
              <input
                id="studio-sender"
                type="text"
                value={activeGift.senderName}
                onChange={(e) =>
                  updateActiveGift({
                    senderName: e.target.value,
                    closingMessage: `With all my love, ${e.target.value || 'You'}`,
                  })
                }
                className="w-full rounded-xl bg-warm-ivory/80 border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="studio-date" className="font-label text-label-md text-light-primary">
              Date of Occasion
            </label>
            <input
              id="studio-date"
              type="date"
              value={activeGift.specialDate}
              onChange={(e) => updateActiveGift({ specialDate: e.target.value })}
              className="w-full rounded-xl bg-warm-ivory/80 border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>

          {/* Personal Message & Surprise */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="studio-message" className="font-label text-label-md text-light-primary">
              Personal Message
            </label>
            <textarea
              id="studio-message"
              rows={4}
              value={activeGift.letterBody}
              onChange={(e) => updateActiveGift({ letterBody: e.target.value })}
              className="w-full rounded-xl bg-warm-ivory/80 border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="studio-surprise-title" className="font-label text-label-md text-light-primary">
                Surprise Reveal Title
              </label>
              <input
                id="studio-surprise-title"
                type="text"
                value={activeGift.surpriseTitle || ''}
                onChange={(e) => updateActiveGift({ surpriseTitle: e.target.value })}
                placeholder="e.g. Weekend Escape to Paris"
                className="w-full rounded-xl bg-warm-ivory/80 border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="studio-surprise-sub" className="font-label text-label-md text-light-primary">
                Surprise Details
              </label>
              <input
                id="studio-surprise-sub"
                type="text"
                value={activeGift.surpriseSubtitle || ''}
                onChange={(e) => updateActiveGift({ surpriseSubtitle: e.target.value })}
                placeholder="Date, voucher, or heartfelt clue"
                className="w-full rounded-xl bg-warm-ivory/80 border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface"
              />
            </div>
          </div>

          {/* Multiple Photo Upload Area */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-primary">
                Memory Photographs
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {activeGift.memories.length} of 8 uploaded
              </span>
            </div>

            <div className="rounded-2xl border-2 border-dashed border-light-outline-variant bg-soft-lavender/35 p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 flex items-center justify-center text-light-primary">
                  <MaterialIcon name="add_photo_alternate" className="text-title-lg" />
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-primary">
                    {uploadingPhotos ? 'Optimising photographs...' : 'Add more photographs'}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    JPG or PNG · Auto-optimised for 3D frames &amp; mobile
                  </span>
                </div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                disabled={activeGift.memories.length >= 8 || uploadingPhotos}
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-primary hover:bg-soft-lavender transition-colors disabled:opacity-50 whitespace-nowrap"
              >
                Browse Files
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeGift.memories.map((mem) => (
                <div
                  key={mem.id}
                  className="relative group rounded-xl bg-warm-ivory border border-light-outline-variant/50 p-2 shadow-sm flex flex-col gap-1.5"
                >
                  <SafeImage
                    src={mem.src}
                    alt={mem.caption}
                    className="w-full h-24 object-cover rounded-lg"
                  />
                  <input
                    type="text"
                    value={mem.caption}
                    aria-label={`Caption for ${mem.filename}`}
                    placeholder="Photo caption..."
                    onChange={(e) =>
                      updateActiveGift({
                        memories: activeGift.memories.map((m) =>
                          m.id === mem.id ? { ...m, caption: e.target.value } : m
                        ),
                      })
                    }
                    className="w-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/60 px-2 py-1 font-body text-body-sm text-light-on-surface"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveMemory(mem.id)}
                    aria-label={`Remove ${mem.filename}`}
                    className="absolute top-3 right-3 w-6 h-6 rounded-full bg-warm-ivory/90 text-light-primary border border-light-outline-variant opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity flex items-center justify-center shadow-sm hover:bg-blush-pink"
                  >
                    <MaterialIcon name="close" className="text-body-sm" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Birthday-Specific Cake, Character, Voice, Video & Friend Wishes */}
          {activeGift.occasion === 'birthday' && (
            <BirthdayStudioControls gift={activeGift} onUpdate={updateActiveGift} />
          )}

          {/* Music Selection */}
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-md text-light-primary">Music Soundtrack</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {MUSIC_OPTIONS.map((m) => {
                const active = activeGift.song === m.song;
                return (
                  <button
                    key={m.song}
                    type="button"
                    onClick={() => updateActiveGift({ song: m.song, musicEnabled: true })}
                    className={`rounded-xl px-4 py-3 flex items-center gap-2 text-left transition-all ${
                      active
                        ? 'border-2 border-light-primary bg-soft-lavender/60'
                        : 'border border-light-outline-variant bg-warm-ivory/80 hover:bg-soft-lavender/30'
                    }`}
                  >
                    <MaterialIcon
                      name="music_note"
                      filled={active}
                      className={`text-title-md ${
                        active ? 'text-champagne-gold' : 'text-light-on-surface-variant'
                      }`}
                    />
                    <span
                      className={`font-label text-label-sm ${
                        active ? 'text-light-primary' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {m.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animation Preferences */}
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-md text-light-primary">
              Visual Effect Style
            </span>
            <div className="flex flex-wrap gap-2">
              {ANIMATION_CHIPS.map((chip) => {
                const active = activeGift.animationStyle === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateActiveGift({ animationStyle: chip })}
                    className={`px-3.5 py-2 rounded-full font-label text-label-sm transition-colors ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-warm-ivory border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* RIGHT SIDE: LIVE PREVIEW */}
        <aside aria-label="Live Gift Preview" className="lg:col-span-6 lg:sticky lg:top-24 flex flex-col gap-4">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-pink" />
              <span className="font-label text-label-md text-light-primary">
                Live {activeGift.mode === '3d' ? '3D' : 'Animation'} Preview
              </span>
            </div>
            <span className="font-label text-label-sm text-light-secondary">
              ♪ {activeGift.song}
            </span>
          </div>

          {/* Preview Device Frame */}
          <div
            className={`rounded-2xl bg-gradient-to-b ${currentThemeCfg.canvasBg} border border-light-surface-bright p-6 shadow-2xl flex flex-col gap-6 transition-colors duration-surface-enter`}
          >
            {/* Preview Mini Browser Bar */}
            <div className="rounded-full bg-light-surface-container-lowest/90 backdrop-blur-md px-4 py-2 flex items-center justify-between border border-light-outline-variant/40">
              <span className="font-label text-label-sm text-light-secondary">
                {meta.title} · {activeGift.mode === '3d' ? 'Interactive 3D' : 'Animation'}
              </span>
              <span className="font-mono text-mono-md text-light-on-surface-variant">
                everafter.gift/{activeGift.slug}
              </span>
            </div>

            {/* Preview Artwork */}
            <div className="rounded-xl overflow-hidden shadow-lg border border-light-surface-bright bg-light-surface-container-lowest">
              <OccasionArtwork
                occasion={activeGift.occasion}
                mode={activeGift.mode}
                image={meta.heroImage}
                title={activeGift.templateName}
                className="w-full h-56"
              />
            </div>

            {/* Preview Recipient & Message */}
            <div className="rounded-2xl bg-light-surface-container-lowest/95 backdrop-blur-md border border-light-outline-variant/40 p-6 shadow-md flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-mono-md text-light-secondary">
                  {activeGift.specialDate || '2026-10-14'}
                </span>
                <MaterialIcon name="favorite" filled className="text-rose-pink text-title-md" />
              </div>

              <h2 className="font-display text-headline-lg text-light-primary text-balance">
                For {activeGift.recipientName.trim() || 'Someone Special'}
              </h2>

              <p className="font-body text-body-md text-light-on-surface text-pretty">
                {activeGift.letterBody}
              </p>

              <span className="font-display italic text-headline-sm text-light-secondary pt-2 border-t border-light-outline-variant/30">
                With love, {activeGift.senderName.trim() || 'You'}
              </span>
            </div>

            {/* Preview Uploaded Photographs */}
            <div className="flex flex-col gap-2">
              <span
                className={`font-label text-label-sm px-1 ${
                  currentThemeCfg.isDark ? 'text-warm-ivory' : 'text-light-primary'
                }`}
              >
                Included Memories ({activeGift.memories.length})
              </span>
              <div className="grid grid-cols-3 gap-3">
                {activeGift.memories.slice(0, 6).map((mem) => (
                  <SafeImage
                    key={mem.id}
                    src={mem.src}
                    alt={mem.caption}
                    className="w-full h-24 object-cover rounded-xl border border-light-surface-bright shadow-sm"
                  />
                ))}
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* BOTTOM ACTIONS BAR */}
      <footer className="sticky bottom-0 z-40 backdrop-blur-md bg-warm-ivory/85 border-t border-light-outline-variant/50">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleSaveProgress}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-soft-lavender transition-colors"
            >
              <MaterialIcon name="bookmark" className="text-body-md" />
              <span>{savedFeedback ? 'Progress Saved' : 'Save Progress'}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/preview/final')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-soft-lavender transition-colors"
            >
              <MaterialIcon name="visibility" className="text-body-md" />
              <span>Preview Live Experience</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-lg transition-transform duration-state-change hover:-translate-y-0.5 hover:bg-light-primary-container"
          >
            <span>Continue to Checkout</span>
            <MaterialIcon name="arrow_forward" className="text-title-md text-champagne-gold" />
          </button>
        </div>
      </footer>
    </div>
  );
};
