import React, { useState } from 'react';
import { AnimationGiftExperience } from '../components/AnimationGiftExperience';
import { JourneyStepper } from '../components/JourneyStepper';
import { MaterialIcon } from '../components/MaterialIcon';
import { ThreeDGiftExperience } from '../components/ThreeDGiftExperience';
import { useEverafter } from '../context/EverafterContext';
import { OCCASION_META } from '../data/everafterData';

export const FinalGiftPreviewPage: React.FC = () => {
  const {
    navigate,
    activeGift,
    selectCreationMode,
    musicPlaying,
    toggleMusicPlayback,
  } = useEverafter();

  const [linkCopied, setLinkCopied] = useState(false);
  const [previewShared, setPreviewShared] = useState(false);

  const meta = OCCASION_META[activeGift.occasion] || OCCASION_META.birthday;

  const handleCopyLink = () => {
    const url = `${window.location.origin}/#/gift/${activeGift.slug}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 2400);
  };

  const handleSharePreview = () => {
    const url = `${window.location.origin}/#/preview/final`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setPreviewShared(true);
    window.setTimeout(() => setPreviewShared(false), 2400);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-warm-ivory via-blush-pink/35 to-soft-lavender/50 text-light-on-background flex flex-col">
      {/* PREVIEW BAR HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-warm-ivory/90 border-b border-light-outline-variant/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/studio/advanced')}
            className="inline-flex items-center gap-2 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"
          >
            <MaterialIcon name="arrow_back" className="text-body-md" />
            <span>Back to Studio</span>
          </button>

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

          <button
            type="button"
            onClick={() => toggleMusicPlayback(activeGift.song)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest/90 border border-champagne-gold/45 text-light-primary font-label text-label-sm shadow-sm hover:bg-soft-lavender transition-colors whitespace-nowrap"
          >
            <MaterialIcon
              name={musicPlaying ? 'pause_circle' : 'play_circle'}
              filled
              className="text-champagne-gold text-body-md"
            />
            <span>
              {activeGift.song} · {musicPlaying ? 'Playing' : 'Paused'}
            </span>
          </button>
        </div>
      </header>

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-8 pt-5 pb-3">
        <JourneyStepper currentStep={5} />
      </div>

      {/* CONTEXT SUB-HEADER */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 md:px-8 pb-4 text-center flex flex-col items-center gap-1.5">
        <span className="font-label text-label-sm text-light-secondary uppercase tracking-widest">
          Final Experience Preview · {meta.title} · {activeGift.mode === '3d' ? 'Interactive 3D' : 'Animation Experience'}
        </span>
        <h1 className="font-display text-headline-lg md:text-display-md text-light-primary">
          What {activeGift.recipientName} Will Unwrap
        </h1>
      </section>

      {/* ACTUAL INTERACTIVE FINAL EXPERIENCE */}
      <main className="flex-1 flex flex-col gap-12 pb-16">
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

        {/* CELEBRATORY CONFIRMATION LAYOUT */}
        <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 md:px-8">
          <div className="rounded-2xl bg-gradient-to-br from-soft-lavender via-blush-pink/75 to-champagne-tint/75 border border-champagne-gold/50 p-8 md:p-12 shadow-2xl flex flex-col items-center text-center gap-7">
            <div className="w-16 h-16 rounded-full bg-light-surface-container-lowest border border-champagne-gold/50 shadow-md flex items-center justify-center">
              <MaterialIcon name="celebration" filled className="text-champagne-gold text-headline-md" />
            </div>

            <div className="flex flex-col items-center gap-3 max-w-2xl">
              <h2 className="font-display text-display-md text-light-primary text-balance">
                Your Surprise Is Ready!
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Everything looks magical. Review your {activeGift.mode === '3d' ? 'Interactive 3D' : '2D Animated'} keepsake, share a preview link, or select a pricing package to generate your live URL and QR code.
              </p>
            </div>

            {/* Shareable Link Preview */}
            <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/60 shadow-sm">
              <span className="font-mono text-mono-md text-light-primary">
                everafter.gift/{activeGift.slug}
              </span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="font-label text-label-sm text-light-secondary hover:text-light-primary transition-colors"
              >
                {linkCopied ? 'Copied!' : 'Copy Link'}
              </button>
            </div>

            {/* Confirmation Actions */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('/studio/advanced')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant text-light-primary font-label text-label-md shadow-sm transition-transform duration-state-change hover:-translate-y-0.5"
              >
                <MaterialIcon name="edit" className="text-body-md" />
                <span>Edit My Gift</span>
              </button>

              <button
                type="button"
                onClick={handleSharePreview}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant text-light-primary font-label text-label-md shadow-sm transition-transform duration-state-change hover:-translate-y-0.5"
              >
                <MaterialIcon name="ios_share" className="text-body-md" />
                <span>{previewShared ? 'Preview Link Copied' : 'Share Preview'}</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-xl transition-transform duration-state-change hover:-translate-y-0.5 hover:bg-light-primary-container"
              >
                <MaterialIcon name="auto_awesome" filled className="text-body-md text-champagne-gold" />
                <span>Continue to Pricing &amp; Payment</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* SIMPLE FOOTER */}
      <footer className="border-t border-light-outline-variant/40 bg-warm-ivory/75 backdrop-blur-md py-8 px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display text-headline-sm tracking-widest text-light-primary">
            EVERAFTER
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            A little website. A lifetime of memories.
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Secure Checkout · Link &amp; QR Code Included
          </span>
        </div>
      </footer>
    </div>
  );
};
