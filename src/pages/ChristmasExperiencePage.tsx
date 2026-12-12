import React, { useEffect, useState } from 'react';
import {
  ExperienceDemoTab,
  ExperienceModeBar,
  OccasionEmbeddedModeView,
} from '../components/ExperienceModeBar';
import { MaterialIcon } from '../components/MaterialIcon';
import { SafeImage } from '../components/SafeImage';
import { useEverafter } from '../context/EverafterContext';
import { IMAGES } from '../data/everafterData';

function getChristmasCountdown() {
  const now = new Date();
  let year = now.getFullYear();
  const target = new Date(year, 11, 25, 0, 0, 0);
  if (now.getTime() > target.getTime()) {
    year += 1;
  }
  const diff = Math.max(0, new Date(year, 11, 25, 0, 0, 0).getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  };
}

export const ChristmasExperiencePage: React.FC = () => {
  const { navigate, activeGift, musicPlaying, toggleMusicPlayback } = useEverafter();
  const [demoTab, setDemoTab] = useState<ExperienceDemoTab>('editorial');
  const [countdown, setCountdown] = useState(() => getChristmasCountdown());
  const [giftOpened, setGiftOpened] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getChristmasCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const isCustomPublished =
    activeGift.status === 'published' && activeGift.occasion === 'christmas';

  const recipientLabel = isCustomPublished ? activeGift.recipientName : 'Lucas & Family';
  const recipientFirst = recipientLabel.split(' ')[0] || 'Lucas';
  const senderName = isCustomPublished ? activeGift.senderName : 'Sophie';
  const letterBody = isCustomPublished
    ? activeGift.letterBody
    : 'Even across the miles this winter, every twinkling light reminds me of our snowy walks and late-night hot chocolates. May your home be filled with warmth, laughter, and quiet peace this Christmas.';
  const closingText = isCustomPublished
    ? activeGift.closingMessage || `With all my love, ${senderName}`
    : 'With all my love, Sophie';

  const defaultMemories = [
    { src: IMAGES.christmasMemory1, title: 'First Snowfall', subtitle: 'Zurich, Dec 2023', alt: 'Hot cocoa by snowy window' },
    { src: IMAGES.christmasMemory2, title: 'Trimming the Tree', subtitle: 'Home, Dec 2024', alt: 'Decorating the Christmas tree' },
    { src: IMAGES.memoryPhoto2, title: 'Fireside Eve', subtitle: 'Cotswolds, 2025', alt: 'Cozy holiday lights' },
    { src: IMAGES.christmasMemory3, title: 'Lantern Walk', subtitle: 'Edinburgh, 2026', alt: 'Snowy evening lantern walk' },
  ];

  const galleryItems =
    isCustomPublished && activeGift.memories.length > 0
      ? [0, 1, 2, 3].map((i) => {
          const m = activeGift.memories[i];
          if (m) {
            return {
              src: m.src,
              title: m.caption,
              subtitle: m.note || activeGift.specialDate,
              alt: m.caption,
            };
          }
          return defaultMemories[i];
        })
      : defaultMemories;

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-emerald-deep via-emerald-deep to-midnight-blue text-warm-ivory selection:bg-ruby-red selection:text-warm-ivory">
      {/* Ambient Golden & Ruby Holiday Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-96 h-96 rounded-full bg-champagne-gold/15 blur-3xl -translate-y-1/3"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-80 right-1/4 w-96 h-96 rounded-full bg-ruby-red/20 blur-3xl"
      />

      {/* Floating Snowflakes */}
      <div aria-hidden="true" className="pointer-events-none absolute top-24 left-12 text-warm-ivory/60 animate-snow">
        <MaterialIcon name="ac_unit" className="text-headline-sm" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute top-48 right-16 text-champagne-tint/60 animate-snow">
        <MaterialIcon name="ac_unit" className="text-title-lg" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute top-96 left-24 text-warm-ivory/40 animate-snow">
        <MaterialIcon name="ac_unit" className="text-title-md" />
      </div>

      {/* MINIMAL GIFT EXPERIENCE HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-emerald-deep/80 border-b border-champagne-gold/25">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="inline-flex items-center gap-2 font-label text-label-md text-champagne-tint hover:text-warm-ivory transition-colors"
          >
            <MaterialIcon name="arrow_back" className="text-body-md" />
            <span>Explore Occasions</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5"
          >
            <MaterialIcon name="featured_seasonal_and_gifts" filled className="text-champagne-gold text-title-lg" />
            <span className="font-display text-headline-sm tracking-widest text-warm-ivory">
              EVERAFTER
            </span>
          </button>

          <button
            type="button"
            onClick={() => toggleMusicPlayback('Winter Nocturne')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warm-ivory/10 border border-champagne-gold/40 text-warm-ivory font-label text-label-sm hover:border-champagne-gold transition-colors"
          >
            <MaterialIcon name="music_note" filled className="text-champagne-gold text-body-md" />
            <span>{musicPlaying ? 'Winter Carols · Playing' : 'Winter Carols · Paused'}</span>
          </button>
        </div>
      </header>

      <ExperienceModeBar
        occasion="christmas"
        activeTab={demoTab}
        onChangeTab={setDemoTab}
        darkSurface
      />

      {demoTab !== 'editorial' ? (
        <OccasionEmbeddedModeView occasion="christmas" mode={demoTab} />
      ) : (
      <main className="max-w-6xl mx-auto px-6 md:px-8 py-14 flex flex-col gap-24">
        {/* 1. HERO: HEADLINE, 3D CHRISTMAS TREE & COUNTDOWN TO CHRISTMAS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 pt-4">
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ruby-red text-warm-ivory border border-champagne-gold/40 shadow-sm">
              <MaterialIcon name="ac_unit" className="text-champagne-tint text-body-md" />
              <span className="font-label text-label-md text-warm-ivory">
                Christmas Keepsake for {recipientLabel}
              </span>
            </div>

            <h1 className="font-display text-display-md md:text-display-lg text-warm-ivory text-balance">
              Sending You a Little Christmas Magic.
            </h1>

            <p className="font-body text-body-lg text-champagne-tint/90 text-pretty max-w-prose">
              Step inside our snowy winter wonderland—filled with glowing ornaments, fireside memories, and a special Christmas surprise beneath the tree.
            </p>

            {/* Countdown to Christmas */}
            <div className="w-full rounded-2xl bg-warm-ivory/10 backdrop-blur-md border border-champagne-gold/35 p-5 flex flex-col gap-3">
              <span className="font-label text-label-sm text-champagne-gold uppercase tracking-wider">
                Countdown to Christmas Day
              </span>
              <div className="grid grid-cols-4 gap-3 text-center">
                <div className="rounded-xl bg-emerald-deep/80 border border-champagne-gold/25 py-3 px-2 flex flex-col gap-0.5">
                  <span className="font-mono text-headline-md text-warm-ivory tabular-nums">
                    {countdown.days}
                  </span>
                  <span className="font-label text-label-sm text-champagne-tint">Days</span>
                </div>
                <div className="rounded-xl bg-emerald-deep/80 border border-champagne-gold/25 py-3 px-2 flex flex-col gap-0.5">
                  <span className="font-mono text-headline-md text-warm-ivory tabular-nums">
                    {countdown.hours}
                  </span>
                  <span className="font-label text-label-sm text-champagne-tint">Hours</span>
                </div>
                <div className="rounded-xl bg-emerald-deep/80 border border-champagne-gold/25 py-3 px-2 flex flex-col gap-0.5">
                  <span className="font-mono text-headline-md text-warm-ivory tabular-nums">
                    {countdown.mins}
                  </span>
                  <span className="font-label text-label-sm text-champagne-tint">Minutes</span>
                </div>
                <div className="rounded-xl bg-emerald-deep/80 border border-champagne-gold/25 py-3 px-2 flex flex-col gap-0.5">
                  <span className="font-mono text-headline-md text-champagne-gold tabular-nums">
                    {countdown.secs}
                  </span>
                  <span className="font-label text-label-sm text-champagne-tint">Seconds</span>
                </div>
              </div>
            </div>
          </div>

          {/* Realistic 3D Christmas Tree + Glowing Ornaments */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl p-3 bg-warm-ivory/10 backdrop-blur-md border border-champagne-gold/40 shadow-2xl">
              <SafeImage
                src={IMAGES.christmasTree3d}
                alt="Realistic 3D snow-frosted emerald Christmas tree with glowing golden ornaments, ruby baubles, and wrapped presents"
                className="w-full aspect-[4/3] object-cover rounded-xl"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-ruby-red border-2 border-champagne-gold shadow-lg flex items-center justify-center animate-ornament">
              <MaterialIcon name="star" filled className="text-champagne-tint text-title-md" />
            </div>
            <div className="absolute -bottom-4 left-6 px-5 py-2.5 rounded-full bg-warm-ivory text-light-primary shadow-xl flex items-center gap-2">
              <MaterialIcon name="park" filled className="text-ruby-red text-title-md" />
              <span className="font-label text-label-md text-light-primary">
                With Love from {senderName}
              </span>
            </div>
          </div>
        </section>

        {/* 2. PERSONALISED CHRISTMAS MESSAGE */}
        <section className="rounded-2xl bg-warm-ivory text-light-on-surface border border-champagne-gold/50 p-8 md:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="inline-flex w-fit px-3.5 py-1 rounded-full bg-ruby-red text-warm-ivory font-label text-label-sm">
              Fireside Letter
            </span>
            <h2 className="font-display text-display-md text-light-primary text-balance">
              Warm Wishes for Winter.
            </h2>
            <span className="font-mono text-mono-md text-light-on-surface-variant">
              December 25, 2026
            </span>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-4 lg:border-l border-champagne-gold/40 lg:pl-10">
            <p className="font-display italic text-headline-md text-light-primary">
              Dearest {recipientFirst},
            </p>
            <p className="font-body text-body-lg text-light-on-surface text-pretty">
              {letterBody}
            </p>
            <span className="font-display italic text-headline-sm text-ruby-red pt-2">
              {closingText}
            </span>
          </div>
        </section>

        {/* 3. PHOTO MEMORIES */}
        <section className="flex flex-col gap-10">
          <div className="flex flex-col items-center text-center gap-3">
            <span className="font-label text-label-md text-champagne-gold">Winter Memories</span>
            <h2 className="font-display text-display-md text-warm-ivory text-balance">
              Moments That Glow Brightest
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {galleryItems.map((item, idx) => (
              <figure
                key={`${item.title}-${idx}`}
                className="rounded-2xl bg-warm-ivory p-3 shadow-xl flex flex-col gap-3 transition-transform duration-card-lift hover:-translate-y-1.5"
              >
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-64 object-cover rounded-xl"
                />
                <figcaption className="px-1 pb-1 flex flex-col gap-0.5">
                  <span className="font-headline text-headline-sm text-light-primary">
                    {item.title}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {item.subtitle}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 4. INTERACTIVE GIFT-OPENING EXPERIENCE */}
        <section className="rounded-2xl bg-warm-ivory/10 backdrop-blur-md border border-champagne-gold/40 p-8 md:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-5">
            <div className="rounded-2xl p-2 bg-warm-ivory/15 border border-champagne-gold/35 shadow-2xl">
              <SafeImage
                src={IMAGES.christmasGift3d}
                alt="Deep emerald and ruby red velvet Christmas gift box with champagne gold silk ribbon on snow"
                className="w-full aspect-square object-cover rounded-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <span className="px-4 py-1.5 rounded-full bg-ruby-red text-warm-ivory border border-champagne-gold/40 font-label text-label-md">
              Beneath the Tree
            </span>
            <h2 className="font-display text-display-md text-warm-ivory text-balance">
              Your Christmas Present Awaits.
            </h2>
            <p className="font-body text-body-lg text-champagne-tint/90 text-pretty max-w-prose">
              Pull the champagne gold ribbon to unwrap your holiday gift tucked beneath the snow-dusted pines.
            </p>

            {!giftOpened ? (
              <button
                type="button"
                onClick={() => setGiftOpened(true)}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-champagne-gold text-light-on-background font-label text-label-lg shadow-xl transition-transform duration-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-ivory"
              >
                <MaterialIcon name="redeem" filled className="text-title-md text-ruby-red" />
                <span>Open Your Christmas Gift</span>
              </button>
            ) : (
              <div className="w-full rounded-2xl bg-warm-ivory text-light-on-surface border border-champagne-gold p-6 shadow-xl flex items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-ruby-red">
                    Christmas Surprise Unlocked
                  </span>
                  <h3 className="font-headline text-headline-md text-light-primary">
                    Alpine Chalet Winter Retreat
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Three cozy nights in Zermatt · January 2027
                  </p>
                </div>
                <MaterialIcon name="downhill_skiing" filled className="text-ruby-red text-display-md" />
              </div>
            )}
          </div>
        </section>
      </main>
      )}

      {/* SIMPLE EXPERIENCE FOOTER */}
      <footer className="border-t border-champagne-gold/25 bg-emerald-deep/90 py-8 px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display text-headline-sm tracking-widest text-warm-ivory">
            EVERAFTER
          </span>
          <span className="font-body text-body-sm text-champagne-tint/80">
            A little website. A lifetime of memories.
          </span>
          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="font-label text-label-md text-champagne-gold hover:text-warm-ivory transition-colors"
          >
            Create Your Own Gift
          </button>
        </div>
      </footer>
    </div>
  );
};
