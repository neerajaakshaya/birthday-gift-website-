import React, { useState } from 'react';
import {
  ExperienceDemoTab,
  ExperienceModeBar,
  OccasionEmbeddedModeView,
} from '../components/ExperienceModeBar';
import { MaterialIcon } from '../components/MaterialIcon';
import { SafeImage } from '../components/SafeImage';
import { useEverafter } from '../context/EverafterContext';
import { IMAGES } from '../data/everafterData';

const CANDLE_BARS = [
  { id: 0, heightClass: 'h-10', colorClass: 'bg-rose-pink border-light-surface-bright' },
  { id: 1, heightClass: 'h-12', colorClass: 'bg-champagne-tint border-champagne-gold/50' },
  { id: 2, heightClass: 'h-10', colorClass: 'bg-soft-lavender border-light-outline-variant' },
  { id: 3, heightClass: 'h-12', colorClass: 'bg-blush-pink border-rose-pink/40' },
  { id: 4, heightClass: 'h-10', colorClass: 'bg-champagne-gold/80 border-light-surface-bright' },
];

export const BirthdayExperiencePage: React.FC = () => {
  const { navigate, activeGift, musicPlaying, toggleMusicPlayback } = useEverafter();
  const [demoTab, setDemoTab] = useState<ExperienceDemoTab>('3d');
  const [litCandles, setLitCandles] = useState<boolean[]>([true, true, true, true, true]);
  const [wishMade, setWishMade] = useState(false);
  const [giftUnwrapped, setGiftUnwrapped] = useState(false);

  const isCustomPublished =
    activeGift.status === 'published' && activeGift.occasion === 'birthday';

  const recipientFull = isCustomPublished ? activeGift.recipientName : 'Claire Bennett';
  const recipientFirst = recipientFull.split(' ')[0] || 'Claire';
  const senderName = isCustomPublished ? activeGift.senderName : 'Maya';
  const heroHeadline = isCustomPublished
    ? activeGift.greetingHeadline || `Happy Birthday, ${recipientFirst}.`
    : 'Happy 30th Birthday, Claire.';
  const letterBody = isCustomPublished
    ? activeGift.letterBody
    : 'Watching you step into thirty feels like watching someone finally see how brightly they have always shone. Thank you for every late-night kitchen talk, every spontaneous flight, and every quiet moment where your presence made everything feel lighter.';
  const extraMessage = isCustomPublished
    ? activeGift.extraMessage
    : 'Here is to a decade filled with soft mornings, bold adventures, and everything your heart has been waiting for.';
  const closingText = isCustomPublished
    ? activeGift.closingMessage || `Always yours, ${senderName}`
    : 'Always yours, Maya';

  const defaultGallery = [
    { src: IMAGES.birthdayMemory1, title: 'Sunday Lattes', subtitle: 'Montmartre, 2023', alt: 'Sunlit cafe iced coffee memory' },
    { src: IMAGES.birthdayMemory2, title: 'Golden Coastline', subtitle: 'Big Sur, 2024', alt: 'Coastal sunset road trip' },
    { src: IMAGES.memoryPhoto1, title: 'Midnight Sparklers', subtitle: 'London, 2025', alt: 'Rooftop sparklers celebration' },
    { src: IMAGES.birthdayMemory3, title: 'Candlelit Toast', subtitle: 'Tonight, 2026', alt: 'Candlelit dinner table with roses' },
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

  const litCount = litCandles.filter(Boolean).length;

  const handleToggleCandle = (index: number) => {
    setLitCandles((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      if (next.every((v) => !v)) {
        setWishMade(true);
      }
      return next;
    });
  };

  const handleMakeWish = () => {
    setLitCandles([false, false, false, false, false]);
    setWishMade(true);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-blush-pink/60 via-champagne-tint/45 to-soft-lavender/60 text-light-on-background selection:bg-blush-pink selection:text-light-primary">
      {/* Soft ambient glowing lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-96 h-96 rounded-full bg-champagne-tint/80 blur-3xl -translate-y-1/3"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-72 right-1/5 w-96 h-96 rounded-full bg-soft-lavender/80 blur-3xl"
      />

      {/* Subtle Floating Confetti & Balloons (Decorative) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-12 w-3 h-3 rounded-full bg-champagne-gold animate-confetti"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-44 right-16 w-2.5 h-5 rounded-full bg-rose-pink/70 rotate-45 animate-confetti"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-96 left-20 w-2.5 h-2.5 rounded-full bg-light-secondary/60 animate-confetti"
      />

      {/* MINIMAL GIFT EXPERIENCE HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-warm-ivory/70 border-b border-light-outline-variant/40">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="inline-flex items-center gap-2 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors"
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
            <span className="font-display text-headline-sm tracking-widest text-light-primary">
              EVERAFTER
            </span>
          </button>

          <button
            type="button"
            onClick={() => toggleMusicPlayback('Golden Hour Piano')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest/85 border border-champagne-gold/45 text-light-primary font-label text-label-sm shadow-sm hover:border-champagne-gold transition-colors"
          >
            <MaterialIcon name="music_note" filled className="text-champagne-gold text-body-md" />
            <span>{musicPlaying ? 'Golden Hour · Playing' : 'Golden Hour · Paused'}</span>
          </button>
        </div>
      </header>

      <ExperienceModeBar
        occasion="birthday"
        activeTab={demoTab}
        onChangeTab={setDemoTab}
      />

      {demoTab !== 'editorial' ? (
        <OccasionEmbeddedModeView occasion="birthday" mode={demoTab} />
      ) : (
      <main className="max-w-6xl mx-auto px-6 md:px-8 py-14 flex flex-col gap-24">
        {/* 1. WELCOME BIRTHDAY MESSAGE & PERSONALISED NAME DISPLAY */}
        <section className="relative flex flex-col items-center text-center gap-6 pt-4">
          <div
            aria-hidden="true"
            className="hidden md:flex absolute -top-2 left-8 flex-col items-center animate-balloon"
          >
            <div className="w-12 h-14 rounded-full bg-gradient-to-br from-blush-pink to-rose-pink/60 shadow-lg border border-light-surface-bright/60" />
            <div className="w-px h-10 bg-champagne-gold/60" />
          </div>
          <div
            aria-hidden="true"
            className="hidden md:flex absolute top-6 right-10 flex-col items-center animate-balloon"
          >
            <div className="w-10 h-12 rounded-full bg-gradient-to-br from-soft-lavender to-champagne-tint shadow-lg border border-light-surface-bright/60" />
            <div className="w-px h-12 bg-champagne-gold/60" />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-champagne-gold/45 shadow-sm">
            <MaterialIcon name="cake" filled className="text-rose-pink text-body-md" />
            <span className="font-label text-label-md text-light-primary">
              A Birthday Surprise for {recipientFull}
            </span>
          </div>

          <h1 className="font-display text-display-md md:text-display-lg text-light-primary text-balance max-w-4xl">
            {heroHeadline}
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-2xl">
            Thirty luminous years of kindness, laughter, and unforgettable adventures. Today is all yours—make a wish and unwrap every memory inside.
          </p>

          <span className="font-label text-label-md text-light-secondary">
            From {senderName} · October 14, 2026
          </span>
        </section>

        {/* 2. INTERACTIVE CAKE WITH CANDLES & "MAKE A WISH" */}
        <section className="rounded-2xl bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-surface-bright p-6 md:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-7 relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-champagne-gold/30 bg-blush-pink/30">
              <SafeImage
                src={IMAGES.birthdayCake3d}
                alt="Realistic 3D pastel pink, peach, and lavender tiered birthday cake with glowing candles, floating balloons, and gift boxes"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-6 px-5 py-2.5 rounded-full bg-light-surface-container-lowest/95 backdrop-blur-md border border-champagne-gold/45 shadow-lg flex items-center gap-2">
              <MaterialIcon name="auto_awesome" filled className="text-champagne-gold text-title-md" />
              <span className="font-label text-label-md text-light-primary">
                {litCount === 0
                  ? 'Wish Made · All Candles Blown Out'
                  : `${litCount} of 5 Candles Glowing`}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-light-secondary">
                Interactive Celebration
              </span>
              <h2 className="font-display text-display-md text-light-primary text-balance">
                Light Up Your Thirty.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Tap individual candles below or press “Make a Wish” to blow them all out at once.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-gradient-to-r from-blush-pink/60 via-champagne-tint/60 to-soft-lavender/60 border border-light-outline-variant/40 flex items-center justify-around gap-3">
              {CANDLE_BARS.map((candle, idx) => {
                const isLit = litCandles[idx];
                return (
                  <button
                    key={candle.id}
                    type="button"
                    onClick={() => handleToggleCandle(idx)}
                    className="flex flex-col items-center gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-md p-1"
                    aria-label={`Toggle candle ${idx + 1}`}
                    aria-pressed={isLit}
                  >
                    <span
                      className={`w-3 h-4 rounded-full bg-champagne-gold shadow-md animate-flame transition-opacity duration-state-change ${
                        isLit ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <span className={`w-2.5 ${candle.heightClass} rounded-sm ${candle.colorClass} border`} />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleMakeWish}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
            >
              <MaterialIcon name="auto_awesome" filled className="text-title-md text-champagne-gold" />
              <span>{wishMade && litCount === 0 ? 'Wish Made!' : 'Make a Wish'}</span>
            </button>

            {wishMade && (
              <div className="rounded-xl bg-champagne-tint/80 border border-champagne-gold/50 p-4 text-center">
                <p className="font-display italic text-headline-sm text-light-primary">
                  May every dream you whispered tonight bloom into reality.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* 3. PHOTO GALLERY */}
        <section className="flex flex-col gap-10">
          <div className="flex flex-col items-center text-center gap-3">
            <span className="font-label text-label-md text-light-secondary">Captured Moments</span>
            <h2 className="font-display text-display-md text-light-primary text-balance">
              Our Favourite Memories Together
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {galleryItems.map((item, idx) => (
              <figure
                key={`${item.title}-${idx}`}
                className="rounded-2xl bg-light-surface-container-lowest/90 border border-light-outline-variant/50 p-3 shadow-md flex flex-col gap-3 transition-transform duration-card-lift hover:-translate-y-1.5"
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

        {/* 4. PERSONAL BIRTHDAY LETTER & MEMORY TIMELINE */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <article className="lg:col-span-6 rounded-2xl bg-warm-ivory/95 backdrop-blur-md border border-champagne-gold/45 p-8 md:p-10 shadow-xl flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full bg-blush-pink text-light-primary font-label text-label-sm">
                  Personal Letter
                </span>
                <MaterialIcon name="favorite" filled className="text-ruby-red text-headline-sm" />
              </div>
              <h2 className="font-display italic text-headline-lg text-light-primary">
                Dearest {recipientFirst},
              </h2>
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                {letterBody}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {extraMessage}
              </p>
            </div>
            <div className="pt-4 border-t border-light-outline-variant/40 flex items-center justify-between">
              <span className="font-display italic text-headline-sm text-light-primary">
                {closingText}
              </span>
              <span className="font-mono text-mono-md text-light-on-surface-variant">
                Oct 14, 2026
              </span>
            </div>
          </article>

          <article className="lg:col-span-6 rounded-2xl bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/60 p-8 md:p-10 shadow-xl flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-secondary">Our Story</span>
              <h2 className="font-headline text-headline-lg text-light-primary">Memory Timeline</h2>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-blush-pink/45 border border-light-outline-variant/30">
                <span className="px-3 py-1 rounded-full bg-light-primary/10 text-light-primary border border-light-primary/20 font-mono text-mono-md shrink-0">
                  2018
                </span>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-headline text-headline-sm text-light-primary">
                    First Coffee in Soho
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Two hours turned into five before the cafe closed.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-champagne-tint/55 border border-champagne-gold/30">
                <span className="px-3 py-1 rounded-full bg-light-primary/10 text-light-primary border border-light-primary/20 font-mono text-mono-md shrink-0">
                  2021
                </span>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-headline text-headline-sm text-light-primary">
                    Midnight Road Trip
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Windows down along the coast singing every word.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-soft-lavender/65 border border-light-outline-variant/30">
                <span className="px-3 py-1 rounded-full bg-light-primary/10 text-light-primary border border-light-primary/20 font-mono text-mono-md shrink-0">
                  2024
                </span>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-headline text-headline-sm text-light-primary">
                    Rooftop New Year
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Champagne glasses under golden winter fireworks.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-light-surface-container-lowest border border-champagne-gold/50 shadow-sm">
                <span className="px-3 py-1 rounded-full bg-champagne-gold text-light-on-background font-mono text-mono-md shrink-0">
                  2026
                </span>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-headline text-headline-sm text-light-primary">
                    Turning Thirty
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    The brightest chapter yet begins today.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* 5. SURPRISE GIFT REVEAL */}
        <section className="rounded-2xl bg-gradient-to-br from-soft-lavender via-blush-pink/80 to-champagne-tint/80 border border-champagne-gold/45 p-8 md:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-5">
            <div className="rounded-2xl p-2 bg-light-surface-container-lowest/80 border border-light-surface-bright shadow-xl">
              <SafeImage
                src={IMAGES.birthdayGiftReveal}
                alt="Pastel pink and peach 3D luxury gift box tied with a glowing champagne gold silk ribbon"
                className="w-full aspect-square object-cover rounded-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <span className="px-4 py-1.5 rounded-full bg-light-surface-container-lowest/90 border border-champagne-gold/40 font-label text-label-md text-light-primary">
              One Final Surprise
            </span>
            <h2 className="font-display text-display-md text-light-primary text-balance">
              Your Birthday Gift Is Waiting Inside.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose">
              Untie the champagne ribbon to reveal what we have planned for your birthday celebration.
            </p>

            {!giftUnwrapped ? (
              <button
                type="button"
                onClick={() => setGiftUnwrapped(true)}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-lg transition-transform duration-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
              >
                <MaterialIcon name="redeem" filled className="text-title-md text-champagne-gold" />
                <span>Unwrap Your Surprise</span>
              </button>
            ) : (
              <div className="w-full rounded-2xl bg-light-surface-container-lowest/95 backdrop-blur-md border border-champagne-gold/60 p-6 shadow-lg flex items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-secondary">Gift Unlocked</span>
                  <h3 className="font-headline text-headline-md text-light-primary">
                    A Weekend Escape to Paris
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Two nights in Le Marais · November 6–8, 2026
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
      <footer className="border-t border-light-outline-variant/40 bg-warm-ivory/75 backdrop-blur-md py-8 px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display text-headline-sm tracking-widest text-light-primary">
            EVERAFTER
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            A little website. A lifetime of memories.
          </span>
          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="font-label text-label-md text-light-primary hover:text-light-secondary transition-colors"
          >
            Create Your Own Gift
          </button>
        </div>
      </footer>
    </div>
  );
};
