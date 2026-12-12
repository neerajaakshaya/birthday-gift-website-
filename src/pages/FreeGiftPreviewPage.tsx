import React from 'react';
import { AnimationGiftExperience } from '../components/AnimationGiftExperience';
import { JourneyStepper } from '../components/JourneyStepper';
import { MaterialIcon } from '../components/MaterialIcon';
import { ThreeDGiftExperience } from '../components/ThreeDGiftExperience';
import { useEverafter } from '../context/EverafterContext';
import { OCCASION_META } from '../data/everafterData';

export const FreeGiftPreviewPage: React.FC = () => {
  const {
    navigate,
    activeGift,
    selectCreationMode,
    musicPlaying,
    toggleMusicPlayback,
  } = useEverafter();

  const meta = OCCASION_META[activeGift.occasion] || OCCASION_META.birthday;

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-warm-ivory via-blush-pink/25 to-soft-lavender/40 flex flex-col text-light-on-background">
      {/* TOP PREVIEW BAR */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-warm-ivory/90 border-b border-light-outline-variant/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/studio/advanced')}
              className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"
            >
              <MaterialIcon name="arrow_back" className="text-body-md" />
              <span>Edit in Studio</span>
            </button>
            <span className="text-light-outline-variant hidden sm:inline" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="hidden sm:flex items-center gap-2 whitespace-nowrap"
            >
              <MaterialIcon name="featured_seasonal_and_gifts" filled className="text-champagne-gold text-title-lg" />
              <span className="font-display text-headline-sm tracking-widest text-light-primary">
                EVERAFTER
              </span>
            </button>
          </div>

          {/* Live Mode Switcher */}
          <div className="inline-flex items-center p-1 rounded-full bg-soft-lavender/80 border border-light-outline-variant/60">
            <button
              type="button"
              onClick={() => selectCreationMode('animation')}
              aria-pressed={activeGift.mode === 'animation'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                activeGift.mode === 'animation'
                  ? 'bg-light-primary text-light-on-primary shadow-sm'
                  : 'text-light-primary hover:bg-white/60'
              }`}
            >
              <MaterialIcon name="auto_stories" className="text-body-sm" />
              <span>2D Animation</span>
            </button>
            <button
              type="button"
              onClick={() => selectCreationMode('3d')}
              aria-pressed={activeGift.mode === '3d'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                activeGift.mode === '3d'
                  ? 'bg-light-primary text-light-on-primary shadow-sm'
                  : 'text-light-primary hover:bg-white/60'
              }`}
            >
              <MaterialIcon name="view_in_ar" className="text-body-sm" />
              <span>Interactive 3D</span>
            </button>
          </div>

          {/* Music & Checkout CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => toggleMusicPlayback(activeGift.song)}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-soft-lavender transition-colors whitespace-nowrap"
            >
              <MaterialIcon
                name={musicPlaying ? 'pause_circle' : 'play_circle'}
                filled
                className="text-body-md text-champagne-gold"
              />
              <span>{musicPlaying ? 'Playing' : 'Music'}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shadow-md hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              <span>Unlock &amp; Share</span>
              <MaterialIcon name="lock_open" className="text-body-sm text-champagne-gold" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-8 pt-5 pb-3">
        <JourneyStepper currentStep={5} />
      </div>

      {/* PREVIEW BANNER */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 md:px-8 pb-4 text-center flex flex-col items-center gap-2">
        <span className="font-label text-label-sm text-light-secondary uppercase tracking-widest">
          Free Live Preview · {meta.title} · {activeGift.templateName}
        </span>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
          Previewing {activeGift.recipientName}&apos;s actual interactive gift experience in{' '}
          <strong>{activeGift.mode === '3d' ? 'Interactive 3D' : '2D Animation'}</strong> mode. Switch modes above anytime before unlocking.
        </p>
      </section>

      {/* ACTUAL LIVE INTERACTIVE EXPERIENCE */}
      <main className="flex-1">
        {activeGift.mode === '3d' ? (
          <ThreeDGiftExperience
            gift={activeGift}
            musicPlaying={musicPlaying}
            onToggleMusic={toggleMusicPlayback}
          />
        ) : (
          <AnimationGiftExperience
            gift={activeGift}
            musicPlaying={musicPlaying}
            onToggleMusic={toggleMusicPlayback}
          />
        )}

        {/* BOTTOM CONVERSION SECTION */}
        <section
          aria-label="Unlock Your Gift"
          className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-12"
        >
          <div className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/70 shadow-2xl p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                Live Preview Complete
              </span>
              <h2 className="font-display text-headline-lg text-light-primary">
                Love what you&apos;ve created? Unlock your shareable link &amp; QR code.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                Your personalised {meta.title} surprise is ready to publish for {activeGift.recipientName}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/studio/advanced')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-soft-lavender transition-colors"
              >
                <MaterialIcon name="edit" className="text-body-md" />
                <span>Edit My Gift</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-lg transition-transform duration-state-change hover:-translate-y-0.5 hover:bg-light-primary-container"
              >
                <span>Select Package &amp; Pay</span>
                <MaterialIcon name="arrow_forward" className="text-body-md text-champagne-gold" />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
