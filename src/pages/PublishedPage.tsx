import React, { useState } from 'react';
import { JourneyStepper } from '../components/JourneyStepper';
import { MaterialIcon } from '../components/MaterialIcon';
import { OccasionArtwork } from '../components/OccasionArtwork';
import { QrCodeCard } from '../components/QrCodeCard';
import { useEverafter } from '../context/EverafterContext';
import { OCCASION_META } from '../data/everafterData';

export const PublishedPage: React.FC = () => {
  const { navigate, lastPublishedGift, activeGift, lastSyncStatus } = useEverafter();
  const [linkCopied, setLinkCopied] = useState(false);

  const gift = lastPublishedGift || activeGift;
  const meta = OCCASION_META[gift.occasion] || OCCASION_META.birthday;
  const slugWithToken = gift.accessToken
    ? `${gift.slug}?k=${encodeURIComponent(gift.accessToken)}`
    : gift.slug;
  const liveGiftUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/#/gift/${slugWithToken}`
      : `https://everafter.gift/#/gift/${slugWithToken}`;
  const displayDomainUrl = `everafter.gift/${gift.slug}`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `I created a personalised ${meta.title} digital gift for you: ${liveGiftUrl}`
  )}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(liveGiftUrl).catch(() => {});
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 2200);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-warm-ivory via-blush-pink/35 to-soft-lavender/50 flex flex-col justify-between text-light-on-background">
      {/* DECORATIVE GLOWING PARTICLES */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-24 left-16 w-3 h-3 rounded-full bg-champagne-gold/70 blur-[1px] animate-shimmer" />
        <div className="absolute top-40 right-24 w-4 h-4 rounded-full bg-rose-pink/55 blur-[1px] animate-shimmer" />
        <div className="absolute top-72 left-1/4 w-2.5 h-2.5 rounded-full bg-champagne-gold/80 animate-shimmer" />
        <div className="absolute top-56 right-1/3 w-3 h-3 rounded-full bg-soft-lavender border border-champagne-gold/60 animate-shimmer" />
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-warm-ivory/85 border-b border-light-outline-variant/40">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <MaterialIcon name="featured_seasonal_and_gifts" filled className="text-champagne-gold text-title-lg" />
            <span className="font-display text-headline-sm tracking-widest text-light-primary">
              EVERAFTER
            </span>
          </button>

          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-champagne-tint/80 border border-champagne-gold/60">
            <MaterialIcon name="auto_awesome" filled className="text-light-tertiary text-body-md" />
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              Published &amp; Shareable
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-soft-lavender transition-colors whitespace-nowrap shrink-0"
          >
            <MaterialIcon name="collections_bookmark" className="text-body-md" />
            <span>My Gifts</span>
          </button>
        </div>
      </header>

      {/* MAIN CELEBRATION CONTENT */}
      <main className="max-w-5xl w-full mx-auto px-6 md:px-8 pt-6 pb-14 flex flex-col items-center gap-8 relative z-10">
        <JourneyStepper currentStep={7} />

        {/* SUCCESS ANIMATION & HEADING */}
        <section className="text-center flex flex-col items-center gap-4 max-w-2xl pt-2">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-champagne-tint via-blush-pink to-soft-lavender border-2 border-champagne-gold shadow-xl flex items-center justify-center animate-celebration">
            <div className="w-14 h-14 rounded-full bg-light-surface-container-lowest flex items-center justify-center shadow-inner">
              <MaterialIcon name="check_circle" filled className="text-display-sm text-champagne-gold" />
            </div>
          </div>

          <h1 className="font-display text-display-md text-light-primary text-balance">
            Your Surprise Is Ready!
          </h1>
          <p className="font-display italic text-headline-sm text-light-secondary">
            Share the unique link or scannable QR code below with {gift.recipientName}.
          </p>
        </section>

        {/* PUBLISHED GIFT CARD & PREVIEW */}
        <section className="w-full rounded-2xl bg-light-surface-container-lowest/90 backdrop-blur-md border border-light-surface-bright shadow-2xl p-6 md:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Gift Website Preview */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="rounded-2xl overflow-hidden border border-light-outline-variant/50 shadow-lg bg-warm-ivory">
              <OccasionArtwork
                occasion={gift.occasion}
                mode={gift.mode}
                image={meta.heroImage}
                title={gift.templateName}
                className="w-full h-56"
              />
              <div className="p-4 flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                  {meta.title} · {gift.mode === '3d' ? 'Interactive 3D' : 'Animation Mode'}
                </span>
                <span className="font-display text-headline-sm text-light-primary">
                  {gift.greetingHeadline}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {gift.closingMessage}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Details, URL, QR Code & Interactive Share Buttons */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-warm-ivory/90 border border-light-outline-variant/50 p-4 flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Recipient
                </span>
                <span className="font-display text-headline-sm text-light-primary">
                  {gift.recipientName}
                </span>
              </div>
              <div className="rounded-xl bg-warm-ivory/90 border border-light-outline-variant/50 p-4 flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Occasion &amp; Mode
                </span>
                <span className="font-display text-headline-sm text-light-primary">
                  {meta.title} ({gift.mode === '3d' ? '3D' : '2D'})
                </span>
              </div>
            </div>

            {/* Unique Published Gift URL */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md text-light-primary">
                  Unique Shareable Gift Link
                </span>
                <span className="font-mono text-label-sm text-light-secondary">
                  {displayDomainUrl}
                </span>
              </div>
              <div className="rounded-xl bg-soft-lavender/50 border border-light-outline-variant/60 px-4 py-3 flex items-center justify-between gap-3">
                <span className="font-mono text-body-sm text-light-primary truncate">
                  {liveGiftUrl}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-light-surface-container-lowest font-label text-label-sm text-light-secondary shrink-0">
                  Live Here
                </span>
              </div>
            </div>

            {/* Real Scannable QR Code */}
            <QrCodeCard url={liveGiftUrl} slug={gift.slug} recipientName={gift.recipientName} />

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-soft-lavender transition-colors"
              >
                <MaterialIcon name="content_copy" className="text-body-md" />
                <span>{linkCopied ? 'Link Copied!' : 'Copy Gift Link'}</span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-blush-pink/50 transition-colors"
              >
                <MaterialIcon name="share" className="text-body-md text-rose-pink" />
                <span>Share on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => navigate('/gift', slugWithToken)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-lg transition-transform duration-state-change hover:-translate-y-0.5 hover:bg-light-primary-container"
              >
                <span>Open Live Gift</span>
                <MaterialIcon name="arrow_forward" className="text-body-md text-champagne-gold" />
              </button>
            </div>

            {gift.passcode && gift.passcode.trim().length > 0 && (
              <div className="rounded-xl bg-champagne-tint/55 border border-champagne-gold/60 px-4 py-2.5 flex items-center gap-2.5">
                <MaterialIcon name="shield_lock" className="text-light-primary text-body-md" />
                <span className="font-body text-body-sm text-light-primary">
                  Passcode Lock Enabled: <strong className="font-mono">{gift.passcode}</strong> (share privately with {gift.recipientName}; no recipient login needed).
                </span>
              </div>
            )}
          </div>
        </section>

        {/* SUPABASE & HOSTING STATUS NOTE */}
        <section className="w-full rounded-2xl bg-warm-ivory/90 border border-light-outline-variant/60 p-5 flex items-start gap-3">
          <MaterialIcon name="info" className="text-champagne-gold text-title-md shrink-0 mt-0.5" />
          <p className="font-body text-body-sm text-light-on-surface-variant">
            <strong>Access &amp; Storage Status:</strong> {lastSyncStatus?.message || 'Active immediately in this browser via encrypted capability link (?k=...) & IndexedDB media storage.'} For multi-device cloud hosting across browsers, configure <span className="font-mono">VITE_SUPABASE_URL</span>, <span className="font-mono">VITE_SUPABASE_ANON_KEY</span>, and apply <span className="font-mono">supabase/schema.sql</span>.
          </p>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-light-outline-variant/40 bg-warm-ivory/80 py-6">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-body-sm font-body text-light-on-surface-variant">
          <span>EVERAFTER · A little website. A lifetime of memories.</span>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="font-label text-label-sm text-light-primary hover:underline"
          >
            Manage in My Gifts
          </button>
        </div>
      </footer>
    </div>
  );
};
