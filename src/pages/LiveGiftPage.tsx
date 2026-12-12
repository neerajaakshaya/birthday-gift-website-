import React, { useEffect, useState } from 'react';
import { AnimationGiftExperience } from '../components/AnimationGiftExperience';
import { MaterialIcon } from '../components/MaterialIcon';
import { ThreeDGiftExperience } from '../components/ThreeDGiftExperience';
import { useEverafter } from '../context/EverafterContext';
import { GiftDraft, OCCASION_META } from '../data/everafterData';
import { fetchRemoteGiftBySlug } from '../services/giftRepository';

export const LiveGiftPage: React.FC = () => {
  const {
    navigate,
    routeSlug,
    routeToken,
    getGiftBySlug,
    activeGift,
    musicPlaying,
    toggleMusicPlayback,
  } = useEverafter();

  const localGift = routeSlug ? getGiftBySlug(routeSlug) : undefined;
  const [remoteGift, setRemoteGift] = useState<GiftDraft | null>(null);
  const [loadingRemote, setLoadingRemote] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [unlockedSlug, setUnlockedSlug] = useState<string | null>(null);
  const [passcodeError, setPasscodeError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!localGift && routeSlug && routeToken) {
      setLoadingRemote(true);
      void fetchRemoteGiftBySlug(routeSlug, routeToken)
        .then((res) => {
          if (!cancelled) setRemoteGift(res);
        })
        .finally(() => {
          if (!cancelled) setLoadingRemote(false);
        });
    } else {
      setRemoteGift(null);
    }
    return () => {
      cancelled = true;
    };
  }, [localGift, routeSlug, routeToken]);

  const gift = localGift || remoteGift || activeGift;
  const meta = OCCASION_META[gift.occasion] || OCCASION_META.birthday;

  const isDemoSlug = gift.slug === 'claire-30' || gift.slug === 'julian-elena';
  const tokenRejected =
    Boolean(routeSlug) &&
    Boolean(routeToken) &&
    Boolean(gift.accessToken) &&
    !isDemoSlug &&
    routeToken !== gift.accessToken;

  const needsPasscode =
    Boolean(gift.passcode && gift.passcode.trim().length > 0) &&
    unlockedSlug !== gift.slug;

  const handleUnlockPasscode = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcodeInput.trim() === (gift.passcode || '').trim()) {
      setPasscodeError(false);
      setUnlockedSlug(gift.slug);
    } else {
      setPasscodeError(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-ivory text-light-on-background">
      {/* MINIMAL RECIPIENT HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-warm-ivory/85 border-b border-light-outline-variant/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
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

          <div className="hidden md:flex items-center gap-2 font-label text-label-sm text-light-secondary">
            <MaterialIcon name={meta.icon} filled className="text-champagne-gold text-body-md" />
            <span>
              {meta.title} Keepsake · For {gift.recipientName}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => toggleMusicPlayback(gift.song)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-soft-lavender transition-colors whitespace-nowrap"
            >
              <MaterialIcon
                name={musicPlaying ? 'pause_circle' : 'play_circle'}
                filled
                className="text-champagne-gold text-body-md"
              />
              <span>
                {musicPlaying ? 'Playing' : 'Play Music'} · {gift.song}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-soft-lavender border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-blush-pink/50 transition-colors whitespace-nowrap"
            >
              <span>My Gifts</span>
            </button>
          </div>
        </div>
      </header>

      {/* ACTUAL PUBLISHED GIFT EXPERIENCE (NO LOGIN REQUIRED FOR RECIPIENT) */}
      <main className="flex-1">
        {loadingRemote ? (
          <div className="max-w-xl mx-auto my-20 p-10 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/50 text-center flex flex-col items-center gap-3 shadow-xl">
            <MaterialIcon name="auto_awesome" filled className="text-display-md text-champagne-gold animate-shimmer" />
            <h1 className="font-display text-headline-md text-light-primary">
              Unwrapping Your Private Keepsake...
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Fetching your photos, voice notes, and celebration scenes securely.
            </p>
          </div>
        ) : tokenRejected ? (
          <div className="max-w-lg mx-auto my-20 p-10 rounded-2xl bg-light-surface-container-lowest border border-champagne-gold/50 text-center flex flex-col items-center gap-4 shadow-xl">
            <MaterialIcon name="lock" filled className="text-display-md text-ruby-red" />
            <h1 className="font-display text-headline-md text-light-primary">
              Private Gift Link Protected
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              This private gift URL requires the full access token (<span className="font-mono">?k=...</span>) shared by {gift.senderName}. Ask the sender to share the complete link or QR code.
            </p>
          </div>
        ) : needsPasscode ? (
          <form
            onSubmit={handleUnlockPasscode}
            className="max-w-md mx-auto my-16 p-8 rounded-2xl bg-light-surface-container-lowest border border-champagne-gold/55 text-center flex flex-col items-center gap-4 shadow-2xl"
          >
            <div className="w-14 h-14 rounded-full bg-blush-pink flex items-center justify-center text-light-primary">
              <MaterialIcon name="shield_lock" filled className="text-headline-md text-champagne-gold" />
            </div>
            <h1 className="font-display text-headline-md text-light-primary">
              A Private Keepsake for {gift.recipientName}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              No account needed—just enter the secret passcode shared by {gift.senderName} to open your surprise.
            </p>
            <input
              type="password"
              value={passcodeInput}
              onChange={(e) => {
                setPasscodeInput(e.target.value);
                setPasscodeError(false);
              }}
              placeholder="Enter gift passcode"
              className="w-full rounded-xl bg-warm-ivory border border-light-outline-variant px-4 py-3 text-center font-mono text-body-md text-light-on-surface"
            />
            {passcodeError && (
              <span className="font-body text-body-sm text-ruby-red">
                That passcode did not match. Please double-check with {gift.senderName}.
              </span>
            )}
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-lg hover:bg-light-primary-container transition-colors"
            >
              Open My Gift
            </button>
          </form>
        ) : gift.mode === '3d' ? (
          <ThreeDGiftExperience
            gift={gift}
            musicPlaying={musicPlaying}
            onToggleMusic={toggleMusicPlayback}
          />
        ) : (
          <AnimationGiftExperience
            gift={gift}
            musicPlaying={musicPlaying}
            onToggleMusic={toggleMusicPlayback}
          />
        )}
      </main>

      {/* RECIPIENT FOOTER */}
      <footer className="border-t border-light-outline-variant/40 bg-warm-ivory py-7 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display text-headline-sm tracking-widest text-light-primary">
            EVERAFTER
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant text-center">
            Crafted with love by {gift.senderName} for {gift.recipientName} · everafter.gift/{gift.slug}
          </span>
          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="font-label text-label-sm text-light-primary hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            Create Your Own Gift
          </button>
        </div>
      </footer>
    </div>
  );
};
