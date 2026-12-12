import React, { useEffect, useState } from 'react';
import { GiftDraft, OCCASION_META, OccasionId } from '../data/everafterData';
import { BirthdayJourneyExperience } from './birthday/BirthdayJourneyExperience';
import { MaterialIcon } from './MaterialIcon';
import { OccasionArtwork } from './OccasionArtwork';
import { SafeImage } from './SafeImage';

interface AnimationGiftExperienceProps {
  gift: GiftDraft;
  musicPlaying: boolean;
  onToggleMusic: (song?: string) => void;
  isPreviewBanner?: boolean;
}

const OCCASION_CARD_STYLES: Record<
  OccasionId,
  {
    surface: string;
    card: string;
    text: string;
    subtext: string;
    accentBg: string;
    accentText: string;
    particleColor: string;
    particleIcon: string;
  }
> = {
  birthday: {
    surface: 'from-blush-pink/65 via-champagne-tint/45 to-soft-lavender/65',
    card: 'bg-light-surface-container-lowest/90 border-light-surface-bright text-light-primary',
    text: 'text-light-primary',
    subtext: 'text-light-on-surface-variant',
    accentBg: 'bg-light-primary text-light-on-primary',
    accentText: 'text-light-secondary',
    particleColor: 'text-rose-pink',
    particleIcon: 'celebration',
  },
  anniversary: {
    surface: 'from-burgundy-deep via-light-primary to-burgundy-deep',
    card: 'bg-warm-ivory/95 border-champagne-gold/50 text-light-primary',
    text: 'text-warm-ivory',
    subtext: 'text-blush-pink/90',
    accentBg: 'bg-blush-pink text-light-primary',
    accentText: 'text-champagne-gold',
    particleColor: 'text-blush-pink',
    particleIcon: 'favorite',
  },
  love: {
    surface: 'from-[#4A0E1C] via-[#6B152C] to-[#2B0812]',
    card: 'bg-warm-ivory/95 border-rose-pink/45 text-light-primary',
    text: 'text-warm-ivory',
    subtext: 'text-blush-pink/90',
    accentBg: 'bg-blush-pink text-[#4A0E1C]',
    accentText: 'text-rose-pink',
    particleColor: 'text-rose-pink',
    particleIcon: 'volunteer_activism',
  },
  friendship: {
    surface: 'from-[#FFF4E6] via-[#FFE5CC] to-[#FDF9F6]',
    card: 'bg-white/95 border-[#D97736]/35 text-[#3B1E0D]',
    text: 'text-[#3B1E0D]',
    subtext: 'text-[#7A4B2B]',
    accentBg: 'bg-[#5C3419] text-white',
    accentText: 'text-[#C25E1E]',
    particleColor: 'text-[#D97736]',
    particleIcon: 'star',
  },
  christmas: {
    surface: 'from-emerald-deep via-[#153D32] to-midnight-blue',
    card: 'bg-warm-ivory/95 border-champagne-gold/45 text-light-primary',
    text: 'text-warm-ivory',
    subtext: 'text-champagne-tint/90',
    accentBg: 'bg-champagne-gold text-light-on-background',
    accentText: 'text-champagne-gold',
    particleColor: 'text-warm-ivory',
    particleIcon: 'ac_unit',
  },
  newyear: {
    surface: 'from-midnight-blue via-[#141E3B] to-[#080D1B]',
    card: 'bg-warm-ivory/95 border-champagne-gold/50 text-light-primary',
    text: 'text-warm-ivory',
    subtext: 'text-champagne-tint/90',
    accentBg: 'bg-champagne-gold text-light-on-background',
    accentText: 'text-champagne-gold',
    particleColor: 'text-champagne-gold',
    particleIcon: 'flare',
  },
  graduation: {
    surface: 'from-[#101D36] via-[#1B2E52] to-[#0A1224]',
    card: 'bg-warm-ivory/95 border-[#D4AF37]/50 text-[#101D36]',
    text: 'text-warm-ivory',
    subtext: 'text-champagne-tint/90',
    accentBg: 'bg-champagne-gold text-[#0A1224]',
    accentText: 'text-champagne-gold',
    particleColor: 'text-champagne-gold',
    particleIcon: 'school',
  },
  thankyou: {
    surface: 'from-[#EDF5EF] via-[#DCEADF] to-[#FDF9F6]',
    card: 'bg-white/95 border-[#2E5A44]/30 text-[#173325]',
    text: 'text-[#173325]',
    subtext: 'text-[#3B624E]',
    accentBg: 'bg-[#2E5A44] text-white',
    accentText: 'text-[#2E5A44]',
    particleColor: 'text-[#2E5A44]',
    particleIcon: 'spa',
  },
  justbecause: {
    surface: 'from-[#1E1B38] via-[#2F2859] to-[#141226]',
    card: 'bg-warm-ivory/95 border-champagne-gold/45 text-light-primary',
    text: 'text-warm-ivory',
    subtext: 'text-champagne-tint/90',
    accentBg: 'bg-champagne-tint text-[#1E1B38]',
    accentText: 'text-champagne-tint',
    particleColor: 'text-champagne-tint',
    particleIcon: 'nights_stay',
  },
};

export const AnimationGiftExperience: React.FC<AnimationGiftExperienceProps> = (props) => {
  if (props.gift.occasion === 'birthday') {
    return (
      <BirthdayJourneyExperience
        gift={props.gift}
        mode="animation"
        musicPlaying={props.musicPlaying}
        onToggleMusic={props.onToggleMusic}
        isPreviewBanner={props.isPreviewBanner}
      />
    );
  }
  return <OccasionAnimationExperience {...props} />;
};

const OccasionAnimationExperience: React.FC<AnimationGiftExperienceProps> = ({
  gift,
  musicPlaying,
  onToggleMusic,
  isPreviewBanner = false,
}) => {
  const meta = OCCASION_META[gift.occasion];
  const style = OCCASION_CARD_STYLES[gift.occasion];

  const [cardFlipped, setCardFlipped] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [confettiBurst, setConfettiBurst] = useState(true);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [slideshowPlaying, setSlideshowPlaying] = useState(true);
  const [candlesLit, setCandlesLit] = useState([true, true, true, true, true]);
  const [specialEffectActive, setSpecialEffectActive] = useState(false);
  const [surpriseRevealed, setSurpriseRevealed] = useState(false);

  const recipientFirst = (gift.recipientName || 'Friend').split(' ')[0] || 'Friend';
  const memories = gift.memories.length > 0 ? gift.memories : [];

  // Auto-advance animated photo gallery
  useEffect(() => {
    if (!slideshowPlaying || memories.length <= 1) return;
    const id = window.setInterval(() => {
      setActivePhotoIdx((prev) => (prev + 1) % memories.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [slideshowPlaying, memories.length]);

  const greetingFontClass =
    gift.typography === 'sans'
      ? 'font-body'
      : gift.typography === 'italic'
        ? 'font-display italic'
        : 'font-display';

  const triggerBurst = () => {
    setConfettiBurst(false);
    window.setTimeout(() => setConfettiBurst(true), 40);
  };

  const activePhoto = memories[Math.min(activePhotoIdx, Math.max(0, memories.length - 1))];
  const milestones = gift.milestones || meta.defaultMilestones;

  return (
    <div
      className={`rounded-2xl bg-gradient-to-b ${style.surface} p-5 sm:p-8 md:p-10 relative overflow-hidden shadow-2xl border border-champagne-gold/30 flex flex-col gap-12`}
    >
      {/* Floating Animated Particle Field */}
      {confettiBurst && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
            <div
              key={idx}
              className={`absolute ${style.particleColor} ${
                idx % 3 === 0
                  ? 'animate-balloon'
                  : idx % 2 === 0
                    ? 'animate-confetti'
                    : 'animate-petal'
              }`}
              style={{
                top: `${10 + ((idx * 13) % 72)}%`,
                left: `${6 + ((idx * 17) % 88)}%`,
                opacity: 0.52,
              }}
            >
              <MaterialIcon name={style.particleIcon} filled className="text-title-lg" />
            </div>
          ))}
        </div>
      )}

      {/* TOP BAR INSIDE ANIMATED CARD EXPERIENCE */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <MaterialIcon name={meta.icon} filled className={`text-title-lg ${style.accentText}`} />
          <span className={`font-label text-label-md ${style.text}`}>
            {meta.title} · Animation Experience
            {isPreviewBanner ? ' · Preview' : ''}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={triggerBurst}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/90 border border-champagne-gold/50 text-light-primary font-label text-label-sm shadow-sm hover:bg-white transition-colors"
          >
            <MaterialIcon name="auto_awesome" filled className="text-champagne-gold text-body-sm" />
            <span>Replay Effects</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleMusic(gift.song)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-label-sm shadow-sm ${style.accentBg}`}
          >
            <MaterialIcon
              name={musicPlaying ? 'pause_circle' : 'play_circle'}
              filled
              className="text-body-md"
            />
            <span>{musicPlaying ? 'Pause' : 'Play'} · {gift.song}</span>
          </button>
        </div>
      </div>

      {/* CHAPTER 1: 2D ANIMATED GREETING CARD & KINETIC TYPOGRAPHY */}
      <section className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <span className={`font-label text-label-sm uppercase tracking-widest ${style.subtext}`}>
            For {gift.recipientName} · {gift.specialDate}
          </span>

          <h1 className={`${greetingFontClass} text-display-md ${style.text} text-balance animate-float-slow`}>
            {gift.greetingHeadline || meta.defaultGreeting(recipientFirst)}
          </h1>

          <p className={`font-body text-body-lg ${style.subtext} text-pretty max-w-xl`}>
            {meta.animationHighlights}. Crafted personally by {gift.senderName}.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setCardFlipped((v) => !v)}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-label text-label-md shadow-lg transition-transform hover:-translate-y-0.5 ${style.accentBg}`}
            >
              <MaterialIcon name="style" className="text-body-md" />
              <span>{cardFlipped ? 'Show Front Cover' : 'Open Animated Greeting Card'}</span>
            </button>
          </div>
        </div>

        {/* Animated 2D Interactive Greeting Card */}
        <div className="lg:col-span-6">
          <button
            type="button"
            onClick={() => setCardFlipped((v) => !v)}
            className="w-full text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-2xl"
          >
            <div
              className={`rounded-2xl border p-4 sm:p-5 shadow-2xl transition-all duration-500 ${style.card} ${
                cardFlipped ? 'scale-[1.01]' : 'hover:-translate-y-1'
              }`}
            >
              {!cardFlipped ? (
                <div className="flex flex-col gap-4">
                  <OccasionArtwork
                    occasion={gift.occasion}
                    mode="animation"
                    image={meta.heroImage}
                    title={`${meta.title} animated greeting card`}
                    className="w-full h-64 rounded-xl"
                  />
                  <div className="flex items-center justify-between px-1">
                    <div>
                      <span className="font-label text-label-sm text-light-secondary block">
                        Tap card to open inside
                      </span>
                      <span className={`${greetingFontClass} text-headline-sm text-light-primary`}>
                        {gift.templateName}
                      </span>
                    </div>
                    <MaterialIcon name="touch_app" className="text-title-lg text-champagne-gold" />
                  </div>
                </div>
              ) : (
                <div className="min-h-[310px] rounded-xl bg-warm-ivory border border-champagne-gold/40 p-6 sm:p-8 flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                      Inside Greeting Card
                    </span>
                    <MaterialIcon name={meta.icon} filled className="text-champagne-gold text-title-lg" />
                  </div>
                  <p className={`${greetingFontClass} text-headline-md text-light-primary text-balance`}>
                    “{gift.extraMessage || meta.defaultExtra}”
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant/40">
                    <span className="font-display italic text-headline-sm text-light-secondary">
                      {gift.closingMessage}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Tap to close
                    </span>
                  </div>
                </div>
              )}
            </div>
          </button>
        </div>
      </section>

      {/* CHAPTER 2: INTERACTIVE WAX-SEALED ENVELOPE & LETTER */}
      <section className={`relative z-10 rounded-2xl border p-6 sm:p-9 shadow-xl ${style.card}`}>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant/35 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blush-pink flex items-center justify-center text-light-primary">
              <MaterialIcon name="mail" filled className="text-title-lg" />
            </div>
            <div className="flex flex-col">
              <h2 className="font-display text-headline-md text-light-primary">
                Interactive Envelope &amp; Letter
              </h2>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                For My {gift.relationship} · From {gift.senderName}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setEnvelopeOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors"
          >
            <MaterialIcon name={envelopeOpen ? 'drafts' : 'mark_email_unread'} className="text-body-md text-champagne-gold" />
            <span>{envelopeOpen ? 'Fold Into Envelope' : 'Break Seal & Open Letter'}</span>
          </button>
        </div>

        {!envelopeOpen ? (
          <button
            type="button"
            onClick={() => setEnvelopeOpen(true)}
            className="w-full rounded-2xl bg-gradient-to-br from-champagne-tint/70 via-warm-ivory to-blush-pink/55 border border-champagne-gold/50 p-10 flex flex-col items-center text-center gap-4 hover:scale-[1.01] transition-transform"
          >
            <div className="w-16 h-16 rounded-full bg-ruby-red text-warm-ivory border-2 border-champagne-gold shadow-lg flex items-center justify-center animate-shimmer">
              <MaterialIcon name={meta.icon} filled className="text-headline-md" />
            </div>
            <p className="font-display italic text-headline-md text-light-primary">
              Sealed for {gift.recipientName}
            </p>
            <span className="font-label text-label-sm text-light-secondary">
              Tap wax seal to unfold your animated letter
            </span>
          </button>
        ) : (
          <div className="rounded-2xl bg-warm-ivory border border-champagne-gold/45 p-7 sm:p-9 flex flex-col gap-5 shadow-inner transition-all duration-500">
            <p className="font-display italic text-headline-sm text-light-primary">
              Dearest {recipientFirst},
            </p>
            <p className="font-body text-body-lg text-light-on-surface leading-relaxed">
              {gift.letterBody}
            </p>
            {gift.extraMessage && (
              <p className="font-body text-body-md text-light-on-surface-variant italic">
                {gift.extraMessage}
              </p>
            )}
            <div className="pt-4 border-t border-light-outline-variant/40 flex flex-wrap items-center justify-between gap-2">
              <span className="font-display italic text-headline-sm text-light-secondary">
                {gift.closingMessage}
              </span>
              <span className="font-mono text-mono-md text-light-on-surface-variant">
                {gift.specialDate}
              </span>
            </div>
          </div>
        )}
      </section>

      {/* CHAPTER 3: ANIMATED PHOTO GALLERY */}
      {memories.length > 0 && (
        <section className={`relative z-10 rounded-2xl border p-6 sm:p-9 shadow-xl flex flex-col gap-6 ${style.card}`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                Animated Memory Reel
              </span>
              <h2 className="font-display text-headline-md text-light-primary">
                Cherished Photographs ({memories.length})
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSlideshowPlaying((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-soft-lavender border border-light-outline-variant font-label text-label-sm text-light-primary hover:bg-blush-pink/60 transition-colors"
              >
                <MaterialIcon name={slideshowPlaying ? 'pause' : 'play_arrow'} className="text-body-sm" />
                <span>{slideshowPlaying ? 'Auto-Playing' : 'Paused'}</span>
              </button>
              <button
                type="button"
                onClick={() => setActivePhotoIdx((i) => (i - 1 + memories.length) % memories.length)}
                aria-label="Previous memory"
                className="w-9 h-9 rounded-full bg-warm-ivory border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-soft-lavender"
              >
                <MaterialIcon name="chevron_left" className="text-title-md" />
              </button>
              <button
                type="button"
                onClick={() => setActivePhotoIdx((i) => (i + 1) % memories.length)}
                aria-label="Next memory"
                className="w-9 h-9 rounded-full bg-warm-ivory border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-soft-lavender"
              >
                <MaterialIcon name="chevron_right" className="text-title-md" />
              </button>
            </div>
          </div>

          {activePhoto && (
            <div className="rounded-2xl overflow-hidden bg-warm-ivory border border-light-outline-variant/50 grid grid-cols-1 lg:grid-cols-12 items-center shadow-md">
              <div className="lg:col-span-8 overflow-hidden">
                <SafeImage
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  className="w-full h-72 sm:h-80 object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="lg:col-span-4 p-6 flex flex-col gap-2">
                <span className="font-mono text-mono-md text-light-secondary">
                  Memory {activePhotoIdx + 1} of {memories.length}
                </span>
                <h3 className="font-display text-headline-sm text-light-primary">
                  {activePhoto.caption}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {activePhoto.note || 'Preserved forever inside your animated keepsake.'}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {memories.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setActivePhotoIdx(idx);
                  setSlideshowPlaying(false);
                }}
                className={`rounded-xl overflow-hidden border-2 transition-all ${
                  idx === activePhotoIdx
                    ? 'border-light-primary scale-105 shadow-md'
                    : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <SafeImage src={m.src} alt={m.caption} className="w-full h-16 sm:h-20 object-cover" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* CHAPTER 4: OCCASION-SPECIFIC ANIMATED INTERACTION + SURPRISE REVEAL */}
      <section className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Occasion Interactive Moment */}
        <article className={`lg:col-span-6 rounded-2xl border p-6 sm:p-8 shadow-xl flex flex-col justify-between gap-5 ${style.card}`}>
          {gift.occasion === 'birthday' ? (
            <>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-secondary uppercase">
                  Animated Wish Candles
                </span>
                <h3 className="font-display text-headline-md text-light-primary">
                  Make a Wish, {recipientFirst}
                </h3>
              </div>
              <div className="p-5 rounded-xl bg-blush-pink/55 flex items-center justify-around">
                {candlesLit.map((lit, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setCandlesLit((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                    }
                    className="flex flex-col items-center gap-1 p-1"
                    aria-label={`Toggle birthday candle ${idx + 1}`}
                  >
                    <span
                      className={`w-3.5 h-4 rounded-full bg-champagne-gold animate-flame transition-opacity ${
                        lit ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <span className="w-2.5 h-11 rounded-sm bg-rose-pink border border-white/80" />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  const allOut = candlesLit.every((v) => !v);
                  setCandlesLit(allOut ? [true, true, true, true, true] : [false, false, false, false, false]);
                  triggerBurst();
                }}
                className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors"
              >
                {candlesLit.every((v) => !v) ? 'Relight Candles' : 'Blow Out Candles & Burst Confetti'}
              </button>
            </>
          ) : (
            <>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-secondary uppercase">
                  {meta.title} Milestones
                </span>
                <h3 className="font-display text-headline-md text-light-primary">
                  Moments We Treasure
                </h3>
              </div>
              <div className="flex flex-col gap-3">
                {milestones.map((ms) => (
                  <div
                    key={ms.title}
                    className="rounded-xl bg-warm-ivory border border-light-outline-variant/45 p-4 flex items-start gap-3.5"
                  >
                    <span className="px-2.5 py-1 rounded-full bg-soft-lavender font-mono text-label-sm text-light-primary shrink-0">
                      {ms.year}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-headline text-title-md text-light-primary">{ms.title}</span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {ms.subtitle}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setSpecialEffectActive((v) => !v);
                  triggerBurst();
                }}
                className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors"
              >
                {specialEffectActive ? `${meta.title} Magic Active!` : `Send ${meta.title} Animation Burst`}
              </button>
            </>
          )}
        </article>

        {/* Animated Surprise Gift Card */}
        <article className={`lg:col-span-6 rounded-2xl border p-6 sm:p-8 shadow-xl flex flex-col justify-between gap-5 ${style.card}`}>
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              Final Animated Reveal
            </span>
            <h3 className="font-display text-headline-md text-light-primary">
              One Last Surprise for {recipientFirst}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Tap below to reveal your bespoke {meta.title.toLowerCase()} keepsake note.
            </p>
          </div>

          {!surpriseRevealed ? (
            <button
              type="button"
              onClick={() => {
                setSurpriseRevealed(true);
                triggerBurst();
              }}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-light-primary to-deep-plum text-warm-ivory font-label text-label-lg shadow-lg flex items-center justify-center gap-2.5 hover:-translate-y-0.5 transition-transform"
            >
              <MaterialIcon name="redeem" filled className="text-champagne-gold text-title-lg" />
              <span>Reveal Animated Surprise</span>
            </button>
          ) : (
            <div className="rounded-2xl bg-gradient-to-br from-champagne-tint/75 via-warm-ivory to-blush-pink/55 border border-champagne-gold p-6 shadow-md flex flex-col gap-2">
              <span className="font-label text-label-sm text-light-secondary uppercase">
                Surprise Unlocked
              </span>
              <h4 className="font-display text-headline-sm text-light-primary">
                {gift.surpriseTitle || meta.defaultSurpriseTitle}
              </h4>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {gift.surpriseSubtitle || meta.defaultSurpriseSubtitle}
              </p>
            </div>
          )}

          <div className="text-right font-display italic text-headline-sm text-light-secondary">
            {gift.closingMessage}
          </div>
        </article>
      </section>
    </div>
  );
};
