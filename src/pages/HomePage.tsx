import React, { useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { OccasionArtwork } from '../components/OccasionArtwork';
import { PublicFooter } from '../components/PublicFooter';
import { PublicHeader } from '../components/PublicHeader';
import { SafeImage } from '../components/SafeImage';
import { AppRoute, useEverafter } from '../context/EverafterContext';
import { ALL_OCCASIONS, IMAGES, OCCASION_META } from '../data/everafterData';

export const HomePage: React.FC = () => {
  const { navigate, selectOccasionForStudio } = useEverafter();
  const [copiedSlug, setCopiedSlug] = useState(false);

  const handleCopySampleLink = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('https://everafter.gift/claire').catch(() => {});
    }
    setCopiedSlug(true);
    window.setTimeout(() => setCopiedSlug(false), 1800);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-warm-ivory via-soft-lavender/40 to-warm-ivory">
      {/* Soft ambient background light orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-96 h-96 rounded-full bg-blush-pink/60 blur-3xl -translate-y-1/3"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-1/4 w-96 h-96 rounded-full bg-soft-lavender/70 blur-3xl"
      />

      <PublicHeader activeNav="home" ctaTarget="/explore" />

      <main>
        {/* HERO SECTION */}
        <section id="home" className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 flex flex-col items-start gap-7 z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest/80 backdrop-blur-md border border-champagne-gold/40 shadow-sm">
                <MaterialIcon name="favorite" filled className="text-rose-pink text-body-md" />
                <span className="font-label text-label-md text-light-primary">
                  Made with love, in 2D Animation or Interactive 3D.
                </span>
              </div>

              <h1 className="font-display text-display-lg text-light-primary text-balance">
                Make Their Special Day Feel Like Magic.
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                Not just another gift. Choose an Animated Keepsake Card or an Interactive 3D World across 9 heartfelt occasions—personalised with photos, letters, music, and QR sharing.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/explore')}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
                >
                  <span>Create a Surprise</span>
                  <MaterialIcon name="auto_awesome" className="text-title-md text-champagne-gold" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/experiences')}
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant text-light-primary font-label text-label-lg shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-light-surface-container-lowest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
                >
                  Compare 2D &amp; 3D Modes
                </button>
              </div>

              <p className="font-body text-body-sm text-light-on-surface-variant italic pt-2">
                “A little website. A lifetime of memories.”
              </p>
            </div>

            {/* Right 3D Visual Stage */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full bg-gradient-to-tr from-blush-pink via-soft-lavender to-champagne-tint/70 blur-2xl opacity-80"
              />

              <div className="relative z-10 w-full max-w-lg rounded-2xl p-3 bg-light-surface-container-lowest/50 backdrop-blur-md border border-light-surface-bright shadow-2xl animate-float-slow">
                <SafeImage
                  src={IMAGES.heroGiftBox}
                  alt="Luxury 3D floating gift box tied with glowing champagne gold ribbons, surrounded by crystal hearts and stars"
                  className="w-full aspect-square object-cover rounded-xl"
                />
              </div>

              {/* Floating Photograph 1 (Top Left) */}
              <div className="hidden sm:block absolute -top-4 -left-4 lg:-left-6 z-20 w-36 rounded-xl p-2 bg-light-surface-container-lowest/90 backdrop-blur-md border border-light-outline-variant/40 shadow-xl animate-float-reverse">
                <SafeImage
                  src={IMAGES.memoryPhoto1}
                  alt="Golden hour birthday sparklers memory"
                  className="w-full h-32 object-cover rounded-sm"
                />
                <div className="pt-2 px-1 flex items-center justify-between">
                  <span className="font-label text-label-sm text-light-primary">Claire’s 30th</span>
                  <MaterialIcon name="favorite" filled className="text-rose-pink text-body-sm" />
                </div>
              </div>

              {/* Floating Photograph 2 (Bottom Right) */}
              <div className="hidden sm:block absolute -bottom-6 -right-2 lg:-right-4 z-20 w-40 rounded-xl p-2 bg-light-surface-container-lowest/90 backdrop-blur-md border border-light-outline-variant/40 shadow-xl animate-float-slow">
                <SafeImage
                  src={IMAGES.memoryPhoto2}
                  alt="Warm winter holiday memory"
                  className="w-full h-32 object-cover rounded-sm"
                />
                <div className="pt-2 px-1 flex items-center justify-between">
                  <span className="font-label text-label-sm text-light-primary">Winter 2026</span>
                  <MaterialIcon name="star" filled className="text-champagne-gold text-body-sm" />
                </div>
              </div>

              {/* Floating Sparkle & Heart Particles */}
              <div
                aria-hidden="true"
                className="absolute top-8 right-4 z-20 w-10 h-10 rounded-full bg-light-surface-container-lowest/80 backdrop-blur-md border border-champagne-gold/40 flex items-center justify-center shadow-md animate-shimmer"
              >
                <MaterialIcon name="spark" filled className="text-champagne-gold text-title-md" />
              </div>
              <div
                aria-hidden="true"
                className="absolute bottom-12 -left-4 z-20 w-9 h-9 rounded-full bg-blush-pink/90 backdrop-blur-md border border-rose-pink/30 flex items-center justify-center shadow-md animate-shimmer"
              >
                <MaterialIcon name="favorite" filled className="text-rose-pink text-body-md" />
              </div>
            </div>
          </div>
        </section>

        {/* TWO CREATION MODES SHOWCASE */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <div className="rounded-3xl bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/60 p-8 md:p-10 shadow-xl flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2 max-w-2xl">
                <span className="font-label text-label-sm text-light-secondary uppercase tracking-widest">
                  Two Creation Modes for Every Occasion
                </span>
                <h2 className="font-display text-display-md text-light-primary text-balance">
                  Animation Storytelling or Interactive 3D.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/experiences')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors self-start md:self-auto whitespace-nowrap"
              >
                <span>Choose Your Mode</span>
                <MaterialIcon name="arrow_forward" className="text-body-md text-champagne-gold" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="rounded-2xl bg-gradient-to-br from-blush-pink/55 via-warm-ivory to-soft-lavender/65 border border-light-outline-variant/50 p-6 flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3.5 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-primary">
                      Mode A · Animation Experience
                    </span>
                    <MaterialIcon name="auto_stories" filled className="text-rose-pink text-headline-sm" />
                  </div>
                  <h3 className="font-headline text-headline-md text-light-primary">
                    2D Animated Greeting Cards &amp; Letters
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Kinetic typography, floating confetti &amp; petals, unfolding wax-sealed envelopes, animated photo galleries, and custom soundtracks.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    selectOccasionForStudio('birthday', 'animation');
                    navigate('/templates');
                  }}
                  className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-primary hover:bg-soft-lavender transition-colors"
                >
                  <span>Browse Animation Templates</span>
                  <MaterialIcon name="arrow_forward" className="text-body-md" />
                </button>
              </article>

              <article className="rounded-2xl bg-gradient-to-br from-light-primary via-[#4A1245] to-midnight-blue text-warm-ivory border border-champagne-gold/40 p-6 flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3.5 py-1 rounded-full bg-champagne-gold text-light-on-background font-label text-label-sm">
                      Mode B · Interactive 3D
                    </span>
                    <MaterialIcon name="view_in_ar" filled className="text-champagne-gold text-headline-sm" />
                  </div>
                  <h3 className="font-headline text-headline-md text-warm-ivory">
                    Interactive 3D Keepsakes &amp; Worlds
                  </h3>
                  <p className="font-body text-body-md text-champagne-tint/90">
                    3D gift boxes, clickable birthday candles, blooming 3D roses, orbiting photo frames, snowy pines, and fireworks optimised for mobile &amp; desktop.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    selectOccasionForStudio('birthday', '3d');
                    navigate('/templates');
                  }}
                  className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-champagne-gold text-light-on-background font-label text-label-md hover:bg-champagne-tint transition-colors"
                >
                  <span>Browse Interactive 3D Templates</span>
                  <MaterialIcon name="arrow_forward" className="text-body-md" />
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* OCCASION COLLECTION (ALL 9 OCCASIONS) */}
        <section id="occasions" className="max-w-7xl mx-auto px-6 lg:px-8 py-12 flex flex-col gap-12">
          <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
            <h2 className="font-display text-display-md text-light-primary text-balance">
              Every Moment Deserves Its Own Magic.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Nine bespoke occasions—each crafted with unique Animation and Interactive 3D templates tailored to the celebration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {ALL_OCCASIONS.map((occId) => {
              const meta = OCCASION_META[occId];
              return (
                <article
                  key={meta.id}
                  className={`group h-full rounded-2xl border p-6 shadow-lg flex flex-col justify-between gap-5 transition-transform duration-card-lift ease-card-lift hover:-translate-y-1.5 ${meta.cardBgClass}`}
                >
                  <div className="flex flex-col gap-4">
                    <div className="w-full h-48 rounded-xl overflow-hidden shadow-md">
                      <OccasionArtwork
                        occasion={meta.id}
                        image={meta.heroImage}
                        title={`${meta.title} celebration`}
                        className="w-full h-48"
                      />
                    </div>
                    <header className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className={`font-headline text-headline-md ${
                            meta.isDark ? 'text-warm-ivory' : 'text-light-primary'
                          }`}
                        >
                          {meta.title}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full border font-label text-label-sm whitespace-nowrap ${meta.badgeClass}`}
                        >
                          2D &amp; 3D
                        </span>
                      </div>
                      <p
                        className={`font-body text-body-sm text-pretty ${
                          meta.isDark ? 'text-champagne-tint/90' : 'text-light-on-surface-variant'
                        }`}
                      >
                        {meta.description}
                      </p>
                    </header>
                  </div>
                  <footer className="flex items-center justify-between gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        selectOccasionForStudio(meta.id);
                        navigate('/experiences');
                      }}
                      className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full font-label text-label-sm shadow-sm transition-transform duration-state-change group-hover:translate-x-0.5 whitespace-nowrap ${meta.ctaClass}`}
                    >
                      <span>Create Gift</span>
                      <MaterialIcon name="arrow_forward" className="text-body-sm" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(`/experience/${meta.id}` as AppRoute)}
                      className={`px-4 py-2.5 rounded-full font-label text-label-sm border transition-colors whitespace-nowrap ${
                        meta.isDark
                          ? 'bg-white/10 border-champagne-gold/35 text-warm-ivory hover:bg-white/20'
                          : 'bg-white/85 border-light-outline-variant text-light-primary hover:bg-soft-lavender'
                      }`}
                    >
                      Live Demo
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="max-w-7xl mx-auto px-6 lg:px-8 py-20 flex flex-col gap-12">
          <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
            <h2 className="font-display text-display-md text-light-primary text-balance">
              Three Steps. One Beautiful Surprise.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Craft a deeply personal keepsake in minutes—choose your occasion, pick Animation or 3D, personalise, and share by link or QR code.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {/* Step 1 */}
            <article className="h-full rounded-2xl bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/60 p-8 shadow-md flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1 rounded-full bg-soft-lavender text-light-primary font-label text-label-sm">
                    Step 1
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blush-pink to-soft-lavender flex items-center justify-center shadow-sm">
                    <MaterialIcon name="celebration" filled className="text-light-primary text-headline-sm" />
                  </div>
                </div>
                <h3 className="font-headline text-headline-md text-light-primary">Occasion &amp; Mode</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Select from 9 occasions and choose either a 2D Animated Greeting Experience or an Interactive 3D World.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/explore')}
                className="rounded-xl bg-soft-lavender/60 p-4 flex items-center gap-3 border border-light-outline-variant/30 hover:bg-soft-lavender transition-colors text-left"
              >
                <MaterialIcon name="cake" filled className="text-light-secondary text-title-lg" />
                <span className="font-label text-label-md text-light-primary">9 Occasions · 2D &amp; 3D</span>
              </button>
            </article>

            {/* Step 2 */}
            <article className="h-full rounded-2xl bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/60 p-8 shadow-md flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1 rounded-full bg-blush-pink text-light-primary font-label text-label-sm">
                    Step 2
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-champagne-tint to-blush-pink flex items-center justify-center shadow-sm">
                    <MaterialIcon name="photo_library" filled className="text-light-primary text-headline-sm" />
                  </div>
                </div>
                <h3 className="font-headline text-headline-md text-light-primary">Make It Personal</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Upload cherished photographs, write heartfelt letters, and pair it with a meaningful song before previewing the live result.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/studio/advanced')}
                className="rounded-xl bg-blush-pink/60 p-4 flex items-center gap-3 border border-light-outline-variant/30 hover:bg-blush-pink transition-colors text-left"
              >
                <MaterialIcon name="edit_note" filled className="text-light-secondary text-title-lg" />
                <span className="font-label text-label-md text-light-primary">Photos, Letters &amp; Music</span>
              </button>
            </article>

            {/* Step 3 */}
            <article className="h-full rounded-2xl bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/60 p-8 shadow-md flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1 rounded-full bg-champagne-tint text-light-on-tertiary-container font-label text-label-sm">
                    Step 3
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-soft-lavender to-champagne-tint flex items-center justify-center shadow-sm">
                    <MaterialIcon name="link" filled className="text-light-primary text-headline-sm" />
                  </div>
                </div>
                <h3 className="font-headline text-headline-md text-light-primary">Share the Magic</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Generate a private, shareable website link they can unwrap on any phone or laptop, forever.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopySampleLink}
                className="rounded-xl bg-champagne-tint/50 p-4 flex items-center justify-between gap-2 border border-champagne-gold/30 hover:bg-champagne-tint transition-colors"
              >
                <span className="font-mono text-mono-md text-light-primary">
                  {copiedSlug ? 'Copied!' : 'everafter.gift/claire'}
                </span>
                <MaterialIcon
                  name={copiedSlug ? 'check' : 'content_copy'}
                  className="text-light-tertiary text-title-md"
                />
              </button>
            </article>
          </div>
        </section>

        {/* EXPERIENCE SHOWCASE */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20 flex flex-col gap-12">
          <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
            <h2 className="font-display text-display-md text-light-primary text-balance">
              Inside Every Digital Keepsake
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Tactile, interactive chapters designed to feel like unwrapping a handwritten treasure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {/* 1. Interactive Photo Galleries */}
            <article className="h-full rounded-2xl bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/60 p-6 shadow-md flex flex-col justify-between gap-5">
              <div className="h-44 rounded-xl bg-gradient-to-br from-soft-lavender to-blush-pink/60 p-4 flex items-center justify-center relative overflow-hidden">
                <div className="w-24 h-28 rounded-lg bg-light-surface-container-lowest p-1.5 shadow-lg -rotate-6 translate-x-2">
                  <SafeImage
                    src={IMAGES.memoryPhoto1}
                    alt="Memory preview"
                    className="w-full h-20 object-cover rounded-sm"
                  />
                </div>
                <div className="w-24 h-28 rounded-lg bg-light-surface-container-lowest p-1.5 shadow-lg rotate-6 -translate-x-2">
                  <SafeImage
                    src={IMAGES.memoryPhoto2}
                    alt="Memory preview"
                    className="w-full h-20 object-cover rounded-sm"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-headline-sm text-light-primary">
                  Interactive Photo Galleries
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Swipeable polaroid stacks and soft-lit memory carousels with personal captions.
                </p>
              </div>
            </article>

            {/* 2. Personalised Letters */}
            <article className="h-full rounded-2xl bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/60 p-6 shadow-md flex flex-col justify-between gap-5">
              <div className="h-44 rounded-xl bg-gradient-to-br from-champagne-tint/70 to-warm-ivory p-5 flex flex-col justify-between border border-champagne-gold/25">
                <div className="flex items-center justify-between">
                  <span className="font-display italic text-headline-sm text-light-primary">
                    Dearest Maya,
                  </span>
                  <MaterialIcon name="verified" filled className="text-ruby-red text-headline-sm" />
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  “Thank you for every quiet morning and every loud laugh this year…”
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-headline-sm text-light-primary">
                  Personalised Letters
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Wax-sealed envelopes that gently unfold to reveal your heartfelt words.
                </p>
              </div>
            </article>

            {/* 3. Animated Gift Boxes */}
            <article className="h-full rounded-2xl bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/60 p-6 shadow-md flex flex-col justify-between gap-5">
              <div className="h-44 rounded-xl bg-gradient-to-br from-blush-pink/70 to-soft-lavender/70 flex flex-col items-center justify-center gap-3">
                <div className="w-16 h-16 rounded-2xl bg-light-primary text-champagne-gold flex items-center justify-center shadow-lg">
                  <MaterialIcon name="redeem" filled className="text-headline-md" />
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/preview/free')}
                  className="px-3.5 py-1 rounded-full bg-light-surface-container-lowest/90 font-label text-label-sm text-light-primary hover:bg-white transition-colors"
                >
                  Tap to Unwrap Ribbon
                </button>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-headline-sm text-light-primary">
                  Animated Gift Boxes
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Interactive 3D boxes that untie their silk ribbons before revealing hidden surprises.
                </p>
              </div>
            </article>

            {/* 4. Romantic Timelines */}
            <article className="h-full rounded-2xl bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/60 p-6 shadow-md flex flex-col justify-between gap-5">
              <div className="h-44 rounded-xl bg-soft-lavender/60 p-5 flex flex-col justify-center gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-rose-pink" />
                  <span className="font-mono text-mono-md text-light-primary">Oct 2021</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    First coffee in Soho
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-champagne-gold" />
                  <span className="font-mono text-mono-md text-light-primary">Jun 2024</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Moved in together
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-headline-sm text-light-primary">
                  Romantic Timelines
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Chronicle milestones, inside jokes, and unforgettable dates in a scrolling story.
                </p>
              </div>
            </article>

            {/* 5. Music Experiences */}
            <article className="h-full rounded-2xl bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/60 p-6 shadow-md flex flex-col justify-between gap-5">
              <div className="h-44 rounded-xl bg-gradient-to-br from-light-primary to-deep-plum p-5 flex items-center justify-between text-warm-ivory">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-champagne-tint">Now Playing</span>
                  <span className="font-headline text-headline-sm text-warm-ivory">
                    La Vie En Rose
                  </span>
                  <span className="font-body text-body-sm text-blush-pink">Your shared song</span>
                </div>
                <div className="w-12 h-12 rounded-full bg-champagne-gold text-light-on-background flex items-center justify-center shadow-md">
                  <MaterialIcon name="music_note" filled className="text-headline-sm" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-headline-sm text-light-primary">
                  Music Experiences
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Set the mood with a custom soundtrack that begins playing the moment they open it.
                </p>
              </div>
            </article>

            {/* 6. Countdown Celebrations */}
            <article className="h-full rounded-2xl bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/60 p-6 shadow-md flex flex-col justify-between gap-5">
              <div className="h-44 rounded-xl bg-gradient-to-br from-midnight-blue to-light-primary p-5 flex flex-col items-center justify-center gap-2 text-warm-ivory">
                <span className="font-label text-label-sm text-champagne-gold">
                  Unlocks at Midnight
                </span>
                <span className="font-mono text-headline-md text-warm-ivory tabular-nums">
                  04 : 18 : 22
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-headline-sm text-light-primary">
                  Countdown Celebrations
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Build anticipation with a live countdown timer that bursts into confetti at zero.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* EMOTIONAL SECTION */}
        <section id="about" className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="rounded-2xl bg-gradient-to-br from-soft-lavender via-blush-pink/75 to-champagne-tint/60 border border-light-outline-variant/50 p-8 lg:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <h2 className="font-display text-display-md text-light-primary text-balance">
                Some Feelings Deserve More Than Words.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                Paper cards get tucked into drawers. EVERAFTER turns your favourite photographs, inside jokes, and voice notes into a luminous place they can revisit whenever they miss you.
              </p>
              <div className="rounded-xl bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/40 p-5 flex flex-col gap-2 shadow-sm">
                <p className="font-display italic text-headline-sm text-light-primary">
                  “I cried before I even got to the third photo. Best anniversary gift I’ve ever received.”
                </p>
                <span className="font-label text-label-sm text-light-secondary">
                  — Elena &amp; Marcus, London
                </span>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-light-surface-bright bg-light-surface-container-lowest p-2">
                <SafeImage
                  src={IMAGES.emotionalComposition}
                  alt="Wax-sealed love letter, floating polaroid photographs, and blush rose petals in warm golden light"
                  className="w-full aspect-video object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section id="create" className="max-w-5xl mx-auto px-6 lg:px-8 py-24 text-center flex flex-col items-center gap-8">
          <h2 className="font-display text-display-lg text-light-primary text-balance">
            Ready to Make Someone Smile?
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Start with an occasion, add your memories, and share your personalised gift link in minutes.
          </p>
          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-xl transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
          >
            <MaterialIcon
              name="featured_seasonal_and_gifts"
              filled
              className="text-title-lg text-champagne-gold"
            />
            <span>Create Your First Gift</span>
          </button>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};
