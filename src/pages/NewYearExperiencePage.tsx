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

function getNewYearCountdown() {
  const now = new Date();
  const nextYear = now.getFullYear() + 1;
  const target = new Date(nextYear, 0, 1, 0, 0, 0);
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return {
    targetYear: nextYear,
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  };
}

export const NewYearExperiencePage: React.FC = () => {
  const { navigate, activeGift, musicPlaying, toggleMusicPlayback } = useEverafter();
  const [demoTab, setDemoTab] = useState<ExperienceDemoTab>('editorial');
  const [countdown, setCountdown] = useState(() => getNewYearCountdown());
  const [celebrationLaunched, setCelebrationLaunched] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getNewYearCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const isCustomPublished =
    activeGift.status === 'published' && activeGift.occasion === 'newyear';

  const recipientName = isCustomPublished ? activeGift.recipientName : 'Aria';
  const recipientFirst = recipientName.split(' ')[0] || 'Aria';
  const senderName = isCustomPublished ? activeGift.senderName : 'Julian';
  const letterBody = isCustomPublished
    ? activeGift.letterBody
    : 'Looking back at 2026, my favourite moments were never the loudest ones—they were the quiet flights, the late-night laughter, and the courage you showed in chasing every goal. Thank you for making this year unforgettable.';
  const closingText = isCustomPublished
    ? activeGift.closingMessage || `Here is to 2027, ${senderName}`
    : 'Here is to 2027, Julian';

  const defaultGallery = [
    { src: IMAGES.newyearMemory1, title: 'Rooftop Toast', subtitle: 'New York, Feb 2026', alt: 'Rooftop champagne toast under city lights' },
    { src: IMAGES.newyearMemory2, title: 'Amalfi Twilight', subtitle: 'Italy, Jul 2026', alt: 'Amalfi twilight boat ride' },
    { src: IMAGES.newyearMemory3, title: 'Silver Candlelight', subtitle: 'Paris, Oct 2026', alt: 'Candlelit autumn dinner' },
    { src: IMAGES.memoryPhoto1, title: 'Golden Sparklers', subtitle: 'London, Dec 2026', alt: 'Sparklers at golden hour' },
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
          return defaultGallery[i];
        })
      : defaultGallery;

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-midnight-blue via-dark-surface-container-lowest to-midnight-blue text-warm-ivory selection:bg-champagne-gold selection:text-light-on-background">
      {/* Ambient Midnight & Champagne Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/3 w-96 h-96 rounded-full bg-champagne-gold/15 blur-3xl -translate-y-1/3"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-64 right-1/4 w-96 h-96 rounded-full bg-midnight-blue blur-3xl"
      />

      {/* Animated Glowing Stars & Golden Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute top-28 left-14 text-champagne-gold animate-star">
        <MaterialIcon name="spark" filled className="text-title-lg" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute top-44 right-20 text-champagne-tint animate-firework">
        <MaterialIcon name="flare" filled className="text-headline-sm" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute top-96 left-20 w-2 h-2 rounded-full bg-champagne-gold animate-star" />
      <div aria-hidden="true" className="pointer-events-none absolute top-80 right-32 w-2.5 h-2.5 rounded-full bg-dark-on-surface/60 animate-star" />

      {/* MINIMAL GIFT EXPERIENCE HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-midnight-blue/80 border-b border-champagne-gold/25">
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
            onClick={() => toggleMusicPlayback('Golden Hour Piano')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warm-ivory/10 border border-champagne-gold/40 text-warm-ivory font-label text-label-sm hover:border-champagne-gold transition-colors"
          >
            <MaterialIcon name="music_note" filled className="text-champagne-gold text-body-md" />
            <span>{musicPlaying ? 'Midnight Waltz · Playing' : 'Midnight Waltz · Paused'}</span>
          </button>
        </div>
      </header>

      <ExperienceModeBar
        occasion="newyear"
        activeTab={demoTab}
        onChangeTab={setDemoTab}
        darkSurface
      />

      {demoTab !== 'editorial' ? (
        <OccasionEmbeddedModeView occasion="newyear" mode={demoTab} />
      ) : (
      <main className="max-w-6xl mx-auto px-6 md:px-8 py-14 flex flex-col gap-24">
        {/* 1. HERO: HEADLINE, 3D COUNTDOWN CLOCK & MIDNIGHT TIMER */}
        <section className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 pt-4">
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-surface-container-low border border-champagne-gold/45 shadow-sm">
              <MaterialIcon name="auto_awesome" filled className="text-champagne-gold text-body-md" />
              <span className="font-label text-label-md text-champagne-tint">
                New Year Keepsake for {recipientName}
              </span>
            </div>

            <h1 className="font-display text-display-md md:text-display-lg text-warm-ivory text-balance">
              A New Year. New Memories. Endless Possibilities.
            </h1>

            <p className="font-body text-body-lg text-dark-on-surface text-pretty max-w-prose">
              As the clock strikes twelve, let us toast to every chapter we wrote in 2026 and every dream waiting for us in 2027.
            </p>

            {/* Live Countdown to New Year */}
            <div className="w-full rounded-2xl bg-dark-surface-container-low/85 backdrop-blur-md border border-champagne-gold/35 p-5 flex flex-col gap-3">
              <span className="font-label text-label-sm text-champagne-gold uppercase tracking-wider">
                Countdown to Midnight · {countdown.targetYear}
              </span>
              <div className="grid grid-cols-4 gap-3 text-center">
                <div className="rounded-xl bg-midnight-blue border border-champagne-gold/25 py-3 px-2 flex flex-col gap-0.5">
                  <span className="font-mono text-headline-md text-warm-ivory tabular-nums">
                    {countdown.days}
                  </span>
                  <span className="font-label text-label-sm text-dark-on-surface-variant">Days</span>
                </div>
                <div className="rounded-xl bg-midnight-blue border border-champagne-gold/25 py-3 px-2 flex flex-col gap-0.5">
                  <span className="font-mono text-headline-md text-warm-ivory tabular-nums">
                    {countdown.hours}
                  </span>
                  <span className="font-label text-label-sm text-dark-on-surface-variant">Hours</span>
                </div>
                <div className="rounded-xl bg-midnight-blue border border-champagne-gold/25 py-3 px-2 flex flex-col gap-0.5">
                  <span className="font-mono text-headline-md text-warm-ivory tabular-nums">
                    {countdown.mins}
                  </span>
                  <span className="font-label text-label-sm text-dark-on-surface-variant">Minutes</span>
                </div>
                <div className="rounded-xl bg-midnight-blue border border-champagne-gold/25 py-3 px-2 flex flex-col gap-0.5">
                  <span className="font-mono text-headline-md text-champagne-gold tabular-nums">
                    {countdown.secs}
                  </span>
                  <span className="font-label text-label-sm text-dark-on-surface-variant">Seconds</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl p-3 bg-dark-surface-container-low/80 backdrop-blur-md border border-champagne-gold/40 shadow-2xl">
              <SafeImage
                src={IMAGES.newyearClock3d}
                alt="Large realistic 3D midnight blue, silver, and champagne gold countdown clock with golden fireworks and glowing stars"
                className="w-full aspect-[4/3] object-cover rounded-xl"
              />
            </div>
            <div className="absolute -bottom-4 left-6 px-5 py-2.5 rounded-full bg-dark-surface-container-lowest border border-champagne-gold/50 shadow-xl flex items-center gap-2">
              <MaterialIcon name="flare" filled className="text-champagne-gold text-title-md" />
              <span className="font-label text-label-md text-warm-ivory">
                From {senderName} · New Year’s Eve 2026
              </span>
            </div>
          </div>
        </section>

        {/* 2. YEAR-END PHOTO GALLERY */}
        <section className="flex flex-col gap-10">
          <div className="flex flex-col items-center text-center gap-3">
            <span className="font-label text-label-md text-champagne-gold">2026 in Frames</span>
            <h2 className="font-display text-display-md text-warm-ivory text-balance">
              Year-End Photo Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {galleryItems.map((item, idx) => (
              <figure
                key={`${item.title}-${idx}`}
                className="rounded-2xl bg-dark-surface-container-low border border-champagne-gold/25 p-3 shadow-xl flex flex-col gap-3 transition-transform duration-card-lift hover:-translate-y-1.5"
              >
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-64 object-cover rounded-xl"
                />
                <figcaption className="px-1 pb-1 flex flex-col gap-0.5">
                  <span className="font-headline text-headline-sm text-warm-ivory">
                    {item.title}
                  </span>
                  <span className="font-body text-body-sm text-dark-on-surface-variant">
                    {item.subtitle}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 3. PERSONALISED NEW YEAR LETTER */}
        <section className="rounded-2xl bg-dark-surface-container-low/90 backdrop-blur-md border border-champagne-gold/40 p-8 md:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="w-fit px-3.5 py-1 rounded-full bg-champagne-gold text-light-on-background font-label text-label-sm">
              Midnight Letter
            </span>
            <h2 className="font-display text-display-md text-warm-ivory text-balance">
              Before the Clock Strikes Twelve.
            </h2>
            <span className="font-mono text-mono-md text-champagne-tint">
              Dec 31, 2026 · 23:59
            </span>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-4 lg:border-l border-champagne-gold/30 lg:pl-10">
            <p className="font-display italic text-headline-md text-champagne-tint">
              Dearest {recipientFirst},
            </p>
            <p className="font-body text-body-lg text-dark-on-surface text-pretty">
              {letterBody}
            </p>
            <span className="font-display italic text-headline-sm text-champagne-gold pt-2">
              {closingText}
            </span>
          </div>
        </section>

        {/* 4. MEMORIES OF THE PREVIOUS YEAR & WISHES / GOALS FOR UPCOMING YEAR */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <article className="h-full rounded-2xl bg-dark-surface-container-low/85 border border-dark-outline-variant p-8 shadow-xl flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-lg text-warm-ivory">Memories of 2026</h2>
              <span className="px-3 py-1 rounded-full bg-midnight-blue border border-champagne-gold/35 font-mono text-mono-md text-champagne-tint">
                2026
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="p-4 rounded-xl bg-midnight-blue/70 border border-dark-outline-variant flex items-center gap-3">
                <MaterialIcon name="star" filled className="text-champagne-gold text-title-md" />
                <span className="font-body text-body-md text-dark-on-surface">
                  Watched the sunrise over the Amalfi Coast together
                </span>
              </div>
              <div className="p-4 rounded-xl bg-midnight-blue/70 border border-dark-outline-variant flex items-center gap-3">
                <MaterialIcon name="star" filled className="text-champagne-gold text-title-md" />
                <span className="font-body text-body-md text-dark-on-surface">
                  Celebrated your gallery opening in Paris
                </span>
              </div>
              <div className="p-4 rounded-xl bg-midnight-blue/70 border border-dark-outline-variant flex items-center gap-3">
                <MaterialIcon name="star" filled className="text-champagne-gold text-title-md" />
                <span className="font-body text-body-md text-dark-on-surface">
                  Hosted our first autumn candlelit dinner party
                </span>
              </div>
            </div>
          </article>

          <article className="h-full rounded-2xl bg-dark-surface-container-low/85 border border-champagne-gold/35 p-8 shadow-xl flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-lg text-warm-ivory">Wishes for 2027</h2>
              <span className="px-3 py-1 rounded-full bg-champagne-gold text-light-on-background font-mono text-mono-md">
                2027
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="p-4 rounded-xl bg-dark-surface-container border border-champagne-gold/25 flex items-center gap-3">
                <MaterialIcon name="auto_awesome" filled className="text-champagne-gold text-title-md" />
                <span className="font-body text-body-md text-dark-on-surface">
                  Spring cherry blossoms in Kyoto
                </span>
              </div>
              <div className="p-4 rounded-xl bg-dark-surface-container border border-champagne-gold/25 flex items-center gap-3">
                <MaterialIcon name="auto_awesome" filled className="text-champagne-gold text-title-md" />
                <span className="font-body text-body-md text-dark-on-surface">
                  Slow Sunday mornings with zero alarms
                </span>
              </div>
              <div className="p-4 rounded-xl bg-dark-surface-container border border-champagne-gold/25 flex items-center gap-3">
                <MaterialIcon name="auto_awesome" filled className="text-champagne-gold text-title-md" />
                <span className="font-body text-body-md text-dark-on-surface">
                  More bold leaps and fearless creative projects
                </span>
              </div>
            </div>
          </article>
        </section>

        {/* 5. INTERACTIVE CELEBRATION REVEAL */}
        <section className="rounded-2xl bg-gradient-to-br from-midnight-blue via-dark-surface-container-low to-dark-surface-container-lowest border border-champagne-gold/45 p-8 md:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-5">
            <div className="rounded-2xl p-2 bg-dark-surface-container border border-champagne-gold/35 shadow-2xl">
              <SafeImage
                src={IMAGES.newyearCelebration3d}
                alt="Luxury black and champagne gold New Year gift box with crystal champagne coupes"
                className="w-full aspect-square object-cover rounded-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <span className="px-4 py-1.5 rounded-full bg-dark-surface-container border border-champagne-gold/45 font-label text-label-md text-champagne-tint">
              Midnight Finale
            </span>
            <h2 className="font-display text-display-md text-warm-ivory text-balance">
              Ring In 2027 With a Surprise.
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface text-pretty max-w-prose">
              Tap below to launch the midnight fireworks and reveal your first adventure of the new year.
            </p>

            {!celebrationLaunched ? (
              <button
                type="button"
                onClick={() => setCelebrationLaunched(true)}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-champagne-gold text-light-on-background font-label text-label-lg shadow-xl transition-transform duration-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-ivory"
              >
                <MaterialIcon name="celebration" filled className="text-title-md text-light-on-background" />
                <span>Launch Midnight Celebration</span>
              </button>
            ) : (
              <div className="w-full rounded-2xl bg-dark-surface-container-lowest border border-champagne-gold p-6 shadow-xl flex items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-champagne-gold">
                    Happy New Year 2027
                  </span>
                  <h3 className="font-headline text-headline-md text-warm-ivory">
                    Two Tickets to Kyoto
                  </h3>
                  <p className="font-body text-body-md text-dark-on-surface">
                    Cherry Blossom Season · April 2027
                  </p>
                </div>
                <MaterialIcon name="flight_takeoff" filled className="text-champagne-gold text-display-md" />
              </div>
            )}
          </div>
        </section>
      </main>
      )}

      {/* SIMPLE EXPERIENCE FOOTER */}
      <footer className="border-t border-champagne-gold/25 bg-dark-surface-container-lowest py-8 px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display text-headline-sm tracking-widest text-warm-ivory">
            EVERAFTER
          </span>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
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
