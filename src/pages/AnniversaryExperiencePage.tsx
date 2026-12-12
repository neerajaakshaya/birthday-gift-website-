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

export const AnniversaryExperiencePage: React.FC = () => {
  const { navigate, activeGift, musicPlaying, toggleMusicPlayback } = useEverafter();
  const [demoTab, setDemoTab] = useState<ExperienceDemoTab>('editorial');
  const [letterOpened, setLetterOpened] = useState(false);
  const [giftUnwrapped, setGiftUnwrapped] = useState(false);

  const isCustomPublished =
    activeGift.status === 'published' && activeGift.occasion === 'anniversary';

  const coupleLabel = isCustomPublished
    ? `${activeGift.recipientName}`
    : 'Five Years · Elena & Marcus';
  const recipientFirst = isCustomPublished
    ? activeGift.recipientName.split(' ')[0] || 'Elena'
    : 'Elena';
  const senderName = isCustomPublished ? activeGift.senderName : 'Marcus';
  const letterBody = isCustomPublished
    ? activeGift.letterBody
    : 'Five years ago we shared an umbrella in the autumn rain, and I knew my life had quietly changed forever. Thank you for turning ordinary Tuesdays into my favourite memories. I cannot wait for every decade still ahead of us.';
  const closingText = isCustomPublished
    ? activeGift.closingMessage || `Forever yours, ${senderName}`
    : 'Forever yours, Marcus';

  const defaultGallery = [
    { src: IMAGES.anniversaryMemory1, title: 'Autumn Rain', subtitle: 'Oct 12, 2021', alt: 'Rainy autumn walk under umbrella' },
    { src: IMAGES.memoryPhoto2, title: 'First Apartment', subtitle: 'Jun 18, 2023', alt: 'Cozy winter evening together' },
    { src: IMAGES.anniversaryMemory2, title: 'Santorini Sunset', subtitle: 'Sep 04, 2025', alt: 'Santorini sunset with rosé' },
    { src: IMAGES.anniversaryMemory3, title: 'Kitchen Slow Dance', subtitle: 'Oct 12, 2026', alt: 'Candlelit slow dance at home' },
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
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-burgundy-deep via-light-primary to-burgundy-deep text-warm-ivory selection:bg-blush-pink selection:text-light-primary">
      {/* Ambient Romantic Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-96 h-96 rounded-full bg-rose-pink/20 blur-3xl -translate-y-1/3"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-72 right-1/4 w-96 h-96 rounded-full bg-champagne-gold/15 blur-3xl"
      />

      {/* Floating Rose Petals */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-14 w-4 h-6 rounded-full bg-blush-pink/60 rotate-45 animate-petal"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-52 right-20 w-3.5 h-5 rounded-full bg-rose-pink/60 -rotate-12 animate-petal"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-96 left-24 w-3 h-5 rounded-full bg-champagne-tint/50 rotate-12 animate-petal"
      />

      {/* MINIMAL GIFT EXPERIENCE HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-burgundy-deep/85 border-b border-champagne-gold/25">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="inline-flex items-center gap-2 font-label text-label-md text-blush-pink hover:text-warm-ivory transition-colors"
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
            onClick={() => toggleMusicPlayback('La Vie En Rose')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blush-pink/15 border border-champagne-gold/40 text-blush-pink font-label text-label-sm hover:border-champagne-gold transition-colors"
          >
            <MaterialIcon name="music_note" filled className="text-champagne-gold text-body-md" />
            <span>{musicPlaying ? 'La Vie En Rose · Playing' : 'La Vie En Rose · Paused'}</span>
          </button>
        </div>
      </header>

      <ExperienceModeBar
        occasion="anniversary"
        activeTab={demoTab}
        onChangeTab={setDemoTab}
        darkSurface
      />

      {demoTab !== 'editorial' ? (
        <OccasionEmbeddedModeView occasion="anniversary" mode={demoTab} />
      ) : (
      <main className="max-w-6xl mx-auto px-6 md:px-8 py-14 flex flex-col gap-24">
        {/* 1. HERO: HEADLINE & 3D HEART-SHAPED GIFT BOX */}
        <section className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 pt-4">
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ruby-red text-warm-ivory border border-champagne-gold/40 shadow-sm">
              <MaterialIcon name="favorite" filled className="text-blush-pink text-body-md animate-heart" />
              <span className="font-label text-label-md text-warm-ivory">{coupleLabel}</span>
            </div>

            <h1 className="font-display text-display-md md:text-display-lg text-warm-ivory text-balance">
              Every Love Story Deserves to Be Celebrated.
            </h1>

            <p className="font-body text-body-lg text-blush-pink/90 text-pretty max-w-prose">
              Five years of rainy walks, quiet mornings, and choosing each other every single day. Here is a keepsake of everything we have built together.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <span className="px-4 py-2 rounded-full bg-blush-pink/15 border border-champagne-gold/35 font-mono text-mono-md text-champagne-tint">
                1,826 Days Together
              </span>
              <span className="font-label text-label-md text-champagne-gold">
                Oct 12, 2021 – 2026
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl p-3 bg-blush-pink/10 backdrop-blur-md border border-champagne-gold/40 shadow-2xl">
              <SafeImage
                src={IMAGES.anniversaryHeartBox3d}
                alt="Realistic 3D burgundy velvet heart-shaped gift box tied with a champagne gold silk ribbon and floating rose petals"
                className="w-full aspect-[4/3] object-cover rounded-xl"
              />
            </div>
            <div className="absolute -bottom-4 left-6 px-5 py-2.5 rounded-full bg-blush-pink text-light-primary shadow-xl flex items-center gap-2">
              <MaterialIcon name="favorite" filled className="text-ruby-red text-title-md" />
              <span className="font-label text-label-md text-light-primary">
                Written for {recipientFirst} by {senderName}
              </span>
            </div>
          </div>
        </section>

        {/* 2. INTERACTIVE ENVELOPE REVEALING PERSONAL LOVE LETTER */}
        <section className="rounded-2xl bg-blush-pink text-light-on-surface border border-champagne-gold/60 p-8 md:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-light-surface-bright bg-warm-ivory p-2">
              <SafeImage
                src={IMAGES.templateEternalRoses}
                alt="Blush pink silk envelope sealed with a burgundy wax stamp and velvet rose petals"
                className="w-full aspect-video object-cover rounded-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col items-start gap-5">
            <span className="px-3.5 py-1 rounded-full bg-ruby-red text-warm-ivory font-label text-label-sm">
              Sealed With Love
            </span>
            <h2 className="font-display text-display-md text-light-primary text-balance">
              A Letter Kept Just for You.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Break the burgundy wax seal to read my anniversary note to you.
            </p>

            {!letterOpened ? (
              <button
                type="button"
                onClick={() => setLetterOpened(true)}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-burgundy-deep text-warm-ivory font-label text-label-lg shadow-md transition-transform duration-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
              >
                <MaterialIcon name="mail" filled className="text-title-md text-champagne-gold" />
                <span>Open Love Letter</span>
              </button>
            ) : (
              <article className="w-full rounded-2xl bg-warm-ivory border border-champagne-gold/50 p-7 shadow-lg flex flex-col gap-3">
                <h3 className="font-display italic text-headline-md text-burgundy-deep">
                  My Dearest {recipientFirst},
                </h3>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  {letterBody}
                </p>
                <span className="font-display italic text-headline-sm text-ruby-red pt-2">
                  {closingText}
                </span>
              </article>
            )}
          </div>
        </section>

        {/* 3. SHARED PHOTO GALLERY */}
        <section className="flex flex-col gap-10">
          <div className="flex flex-col items-center text-center gap-3">
            <span className="font-label text-label-md text-champagne-gold">Our Favourite Chapters</span>
            <h2 className="font-display text-display-md text-warm-ivory text-balance">
              Shared Photo Gallery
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

        {/* 4. RELATIONSHIP TIMELINE & SPECIAL DATES */}
        <section className="rounded-2xl bg-warm-ivory/10 backdrop-blur-md border border-champagne-gold/35 p-8 md:p-10 shadow-xl flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md text-champagne-gold">
                Special Dates &amp; Moments
              </span>
              <h2 className="font-display text-display-md text-warm-ivory">
                Our Relationship Timeline
              </h2>
            </div>
            <span className="font-mono text-mono-md text-blush-pink">2021 — 2026</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            <article className="rounded-xl bg-burgundy-deep/80 border border-champagne-gold/30 p-5 flex flex-col gap-2">
              <span className="font-mono text-mono-md text-champagne-gold">Oct 12, 2021</span>
              <h3 className="font-headline text-headline-sm text-warm-ivory">First Rainy Walk</h3>
              <p className="font-body text-body-sm text-blush-pink/90">
                Shared one umbrella and talked until midnight.
              </p>
            </article>

            <article className="rounded-xl bg-burgundy-deep/80 border border-champagne-gold/30 p-5 flex flex-col gap-2">
              <span className="font-mono text-mono-md text-champagne-gold">Jun 18, 2023</span>
              <h3 className="font-headline text-headline-sm text-warm-ivory">Our First Keys</h3>
              <p className="font-body text-body-sm text-blush-pink/90">
                Pizza on the floor surrounded by unpacked boxes.
              </p>
            </article>

            <article className="rounded-xl bg-burgundy-deep/80 border border-champagne-gold/30 p-5 flex flex-col gap-2">
              <span className="font-mono text-mono-md text-champagne-gold">Sep 04, 2025</span>
              <h3 className="font-headline text-headline-sm text-warm-ivory">Aegean Sunset</h3>
              <p className="font-body text-body-sm text-blush-pink/90">
                Golden hour rosé overlooking the cliffs.
              </p>
            </article>

            <article className="rounded-xl bg-ruby-red/80 border border-champagne-gold/50 p-5 flex flex-col gap-2">
              <span className="font-mono text-mono-md text-champagne-tint">Oct 12, 2026</span>
              <h3 className="font-headline text-headline-sm text-warm-ivory">Five Years</h3>
              <p className="font-body text-body-sm text-warm-ivory/90">
                Still my favourite person in every room.
              </p>
            </article>
          </div>
        </section>

        {/* 5. SURPRISE GIFT REVEAL */}
        <section className="rounded-2xl bg-gradient-to-br from-burgundy-deep via-light-primary to-ruby-red/60 border border-champagne-gold/45 p-8 md:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-5">
            <div className="rounded-2xl p-2 bg-blush-pink/15 border border-champagne-gold/40 shadow-2xl">
              <SafeImage
                src={IMAGES.occasionAnniversary}
                alt="Blush pink and burgundy velvet roses, crystal hearts, and champagne gold anniversary gift"
                className="w-full aspect-[4/3] object-cover rounded-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <span className="px-4 py-1.5 rounded-full bg-blush-pink/15 border border-champagne-gold/45 font-label text-label-md text-blush-pink">
              Anniversary Surprise
            </span>
            <h2 className="font-display text-display-md text-warm-ivory text-balance">
              One More Chapter Waiting for Us.
            </h2>
            <p className="font-body text-body-lg text-blush-pink/90 text-pretty max-w-prose">
              Unwrap your anniversary keepsake to see where we are celebrating next weekend.
            </p>

            {!giftUnwrapped ? (
              <button
                type="button"
                onClick={() => setGiftUnwrapped(true)}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-blush-pink text-light-primary font-label text-label-lg shadow-xl transition-transform duration-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
              >
                <MaterialIcon name="favorite" filled className="text-title-md text-ruby-red" />
                <span>Unwrap Anniversary Surprise</span>
              </button>
            ) : (
              <div className="w-full rounded-2xl bg-warm-ivory text-light-on-surface border border-champagne-gold p-6 shadow-xl flex items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-ruby-red">Gift Unlocked</span>
                  <h3 className="font-headline text-headline-md text-light-primary">
                    Lake Como Villa Weekend
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Bellagio · October 23–25, 2026
                  </p>
                </div>
                <MaterialIcon name="flight_takeoff" filled className="text-ruby-red text-display-md" />
              </div>
            )}
          </div>
        </section>
      </main>
      )}

      {/* SIMPLE EXPERIENCE FOOTER */}
      <footer className="border-t border-champagne-gold/25 bg-burgundy-deep/90 py-8 px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display text-headline-sm tracking-widest text-warm-ivory">
            EVERAFTER
          </span>
          <span className="font-body text-body-sm text-blush-pink/80">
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
