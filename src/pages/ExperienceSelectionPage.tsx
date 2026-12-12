import React from 'react';
import { JourneyStepper } from '../components/JourneyStepper';
import { MaterialIcon } from '../components/MaterialIcon';
import { OccasionArtwork } from '../components/OccasionArtwork';
import { PublicFooter } from '../components/PublicFooter';
import { PublicHeader } from '../components/PublicHeader';
import { SafeImage } from '../components/SafeImage';
import { AppRoute, useEverafter } from '../context/EverafterContext';
import {
  ALL_OCCASIONS,
  CreationMode,
  EXPERIENCE_OPTIONS,
  OCCASION_META,
} from '../data/everafterData';

export const ExperienceSelectionPage: React.FC = () => {
  const {
    activeGift,
    updateActiveGift,
    selectOccasionForStudio,
    selectCreationMode,
    navigate,
  } = useEverafter();

  const meta = OCCASION_META[activeGift.occasion] || OCCASION_META.birthday;
  const selectedMode: CreationMode = activeGift.mode || '3d';
  const selectedExp = activeGift.experience || 'The Gift Box Reveal';

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-warm-ivory via-soft-lavender/45 to-blush-pink/35">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/3 w-96 h-96 rounded-full bg-blush-pink/55 blur-3xl -translate-y-1/3"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-72 right-1/4 w-96 h-96 rounded-full bg-soft-lavender/75 blur-3xl"
      />

      <PublicHeader activeNav="explore" ctaTarget="/templates" />

      <main className="max-w-7xl mx-auto px-6 lg:px-8 pt-6 pb-20 flex flex-col gap-14">
        <JourneyStepper currentStep={2} />

        {/* HERO HEADER & SELECTED OCCASION SWITCHER */}
        <section className="flex flex-col items-center text-center gap-5 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-champagne-gold/40 shadow-sm">
            <MaterialIcon name={meta.icon} filled className="text-champagne-gold text-body-md" />
            <span className="font-label text-label-md text-light-primary">
              Step 2 · Choose Creation Mode for {meta.title}
            </span>
          </div>

          <h1 className="font-display text-display-lg text-light-primary text-balance">
            Choose Animation or Interactive 3D.
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-2xl">
            Both modes are handcrafted with equal luxury for <strong>{meta.title}</strong>. Switch occasions anytime below or compare both formats.
          </p>

          {/* Compact 9-Occasion Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            {ALL_OCCASIONS.map((occId) => {
              const active = activeGift.occasion === occId;
              return (
                <button
                  key={occId}
                  type="button"
                  onClick={() => selectOccasionForStudio(occId, selectedMode)}
                  className={`px-3.5 py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : 'bg-light-surface-container-lowest/85 border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {OCCASION_META[occId].title}
                </button>
              );
            })}
          </div>
        </section>

        {/* PRIMARY CHOICE: ANIMATION EXPERIENCE vs INTERACTIVE 3D EXPERIENCE */}
        <section aria-label="Gift Creation Modes" className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* MODE A: ANIMATION EXPERIENCE */}
          <article
            onClick={() => selectCreationMode('animation')}
            className={`cursor-pointer rounded-3xl p-7 md:p-8 flex flex-col justify-between gap-6 transition-all duration-card-lift hover:-translate-y-1 ${
              selectedMode === 'animation'
                ? 'bg-light-surface-container-lowest border-2 border-light-primary ring-4 ring-champagne-gold/35 shadow-2xl'
                : 'bg-light-surface-container-lowest/85 border border-light-outline-variant/70 shadow-lg'
            }`}
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3">
                <span className="px-3.5 py-1 rounded-full bg-blush-pink text-light-primary font-label text-label-sm">
                  Mode A · 2D Motion &amp; Stationery
                </span>
                {selectedMode === 'animation' && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-champagne-gold text-light-on-background font-label text-label-sm">
                    <MaterialIcon name="check_circle" filled className="text-body-sm" />
                    <span>Selected</span>
                  </span>
                )}
              </div>

              <div className="w-full h-56 rounded-2xl overflow-hidden border border-light-outline-variant/40">
                <OccasionArtwork
                  occasion={meta.id}
                  mode="animation"
                  image={meta.heroImage}
                  title={`${meta.title} Animation Experience`}
                  className="w-full h-56"
                />
              </div>

              <div className="flex flex-col gap-2">
                <h2 className="font-display text-headline-lg text-light-primary">
                  Animation Experience
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {meta.animationHighlights}. Includes animated greeting cards, kinetic typography, floating confetti, wax-sealed letters, animated galleries &amp; music.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-light-outline-variant/40">
                {[
                  '2D animated greeting cards',
                  'Kinetic expressive typography',
                  'Floating elements & confetti',
                  'Interactive unfolding envelopes',
                  'Animated photo gallery',
                  'Music & smooth transitions',
                ].map((feat) => (
                  <li key={feat} className="flex items-center gap-2 font-body text-body-sm text-light-on-surface">
                    <MaterialIcon name="auto_awesome" filled className="text-rose-pink text-body-md shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectCreationMode('animation');
                }}
                className={`flex-1 py-3 px-5 rounded-full font-label text-label-md transition-colors whitespace-nowrap ${
                  selectedMode === 'animation'
                    ? 'bg-light-primary text-light-on-primary shadow-md'
                    : 'bg-soft-lavender text-light-primary hover:bg-blush-pink/60'
                }`}
              >
                {selectedMode === 'animation' ? 'Animation Mode Selected' : 'Choose Animation Mode'}
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectCreationMode('animation');
                  navigate('/templates');
                }}
                className="px-5 py-3 rounded-full bg-warm-ivory border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-soft-lavender transition-colors whitespace-nowrap"
              >
                Browse 2D Templates
              </button>
            </footer>
          </article>

          {/* MODE B: INTERACTIVE 3D EXPERIENCE */}
          <article
            onClick={() => selectCreationMode('3d')}
            className={`cursor-pointer rounded-3xl p-7 md:p-8 flex flex-col justify-between gap-6 transition-all duration-card-lift hover:-translate-y-1 ${
              selectedMode === '3d'
                ? 'bg-gradient-to-br from-[#2C0B29] via-light-primary to-[#141A33] text-warm-ivory border-2 border-champagne-gold ring-4 ring-champagne-gold/30 shadow-2xl'
                : 'bg-gradient-to-br from-[#2C0B29]/95 via-light-primary/95 to-[#141A33]/95 text-warm-ivory border border-champagne-gold/35 shadow-lg'
            }`}
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3">
                <span className="px-3.5 py-1 rounded-full bg-white/15 border border-champagne-gold/40 text-champagne-tint font-label text-label-sm">
                  Mode B · Interactive WebGL 3D
                </span>
                {selectedMode === '3d' && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-champagne-gold text-light-on-background font-label text-label-sm">
                    <MaterialIcon name="check_circle" filled className="text-body-sm" />
                    <span>Selected</span>
                  </span>
                )}
              </div>

              <div className="w-full h-56 rounded-2xl overflow-hidden border border-champagne-gold/35">
                <OccasionArtwork
                  occasion={meta.id}
                  mode="3d"
                  image={meta.heroImage}
                  title={`${meta.title} Interactive 3D Experience`}
                  className="w-full h-56"
                />
              </div>

              <div className="flex flex-col gap-2">
                <h2 className="font-display text-headline-lg text-warm-ivory">
                  Interactive 3D Experience
                </h2>
                <p className="font-body text-body-md text-champagne-tint/90">
                  {meta.threeDHighlights}. Real-time touch &amp; orbit 3D stage with framed user photos, clickable gift reveals, and mobile-optimised performance.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-champagne-gold/25">
                {[
                  'Openable 3D gift keepsake boxes',
                  'Occasion-specific 3D objects',
                  'Photos displayed on 3D frames',
                  'Interactive candles, roses & fireworks',
                  '360° touch drag & camera presets',
                  'Optimised for mobile WebGL',
                ].map((feat) => (
                  <li key={feat} className="flex items-center gap-2 font-body text-body-sm text-warm-ivory/95">
                    <MaterialIcon name="view_in_ar" filled className="text-champagne-gold text-body-md shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectCreationMode('3d');
                }}
                className={`flex-1 py-3 px-5 rounded-full font-label text-label-md transition-colors whitespace-nowrap ${
                  selectedMode === '3d'
                    ? 'bg-champagne-gold text-light-on-background shadow-md'
                    : 'bg-white/15 text-warm-ivory border border-champagne-gold/40 hover:bg-white/25'
                }`}
              >
                {selectedMode === '3d' ? 'Interactive 3D Selected' : 'Choose Interactive 3D'}
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectCreationMode('3d');
                  navigate('/templates');
                }}
                className="px-5 py-3 rounded-full bg-white/10 border border-champagne-gold/35 text-warm-ivory font-label text-label-sm hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                Browse 3D Templates
              </button>
            </footer>
          </article>
        </section>

        {/* SIX STORYTELLING FORMATS */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              Optional Storytelling Emphasis
            </span>
            <h2 className="font-display text-headline-lg text-light-primary">
              Pair With Your Favourite Narrative Chapter
            </h2>
          </div>

          <div
            aria-label="Storytelling Experience Options"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch"
          >
            {EXPERIENCE_OPTIONS.map((exp) => {
              const isSelected = selectedExp === exp.title;
              return (
                <article
                  key={exp.id}
                  className={`group h-full rounded-2xl bg-light-surface-container-lowest/90 backdrop-blur-md p-6 flex flex-col justify-between gap-5 transition-all duration-card-lift hover:-translate-y-1 ${
                    isSelected
                      ? 'border-2 border-light-primary ring-4 ring-champagne-gold/25 shadow-xl'
                      : 'border border-light-outline-variant/60 shadow-md'
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <div className="relative w-full h-44 rounded-xl overflow-hidden bg-blush-pink/40">
                      <SafeImage
                        src={exp.image}
                        alt={`${exp.title} preview`}
                        className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 text-warm-ivory font-label text-label-sm">
                        {exp.preferredMode === '3d' ? 'Best in 3D' : 'Best in Animation'}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline text-headline-sm text-light-primary">
                        {exp.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                        {exp.description}
                      </p>
                    </div>
                  </div>

                  <footer className="flex items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => navigate(`/experience/${meta.id}` as AppRoute)}
                      className="px-4 py-2 rounded-full bg-warm-ivory border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-soft-lavender transition-colors whitespace-nowrap"
                    >
                      Live Demo
                    </button>
                    <button
                      type="button"
                      onClick={() => updateActiveGift({ experience: exp.title })}
                      className={`flex-1 px-4 py-2 rounded-full font-label text-label-sm shadow-sm transition-colors whitespace-nowrap ${
                        isSelected
                          ? 'bg-champagne-gold text-light-on-background'
                          : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                      }`}
                    >
                      {isSelected ? 'Selected Chapter' : 'Select Chapter'}
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </section>

        {/* CONTINUE TO STEP 3 BANNER */}
        <section className="rounded-2xl bg-gradient-to-r from-soft-lavender via-blush-pink/75 to-champagne-tint/70 border border-champagne-gold/45 p-8 shadow-lg flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-secondary">
              {meta.title} · {selectedMode === '3d' ? 'Interactive 3D Mode' : 'Animation Mode'}
            </span>
            <h2 className="font-display text-headline-lg text-light-primary">
              {selectedExp}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigate('/templates')}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-lg transition-transform duration-state-change hover:-translate-y-0.5 whitespace-nowrap"
          >
            <span>Browse {meta.title} Templates</span>
            <MaterialIcon name="arrow_forward" className="text-title-md text-champagne-gold" />
          </button>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};
