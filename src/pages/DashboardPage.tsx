import React, { useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { OccasionArtwork } from '../components/OccasionArtwork';
import { QrCodeCard } from '../components/QrCodeCard';
import { useEverafter } from '../context/EverafterContext';
import { GiftDraft, OCCASION_META } from '../data/everafterData';

export const DashboardPage: React.FC = () => {
  const {
    navigate,
    creations,
    orders,
    profile,
    updateProfile,
    loadGiftIntoStudio,
  } = useEverafter();

  const [showingEmpty, setShowingEmpty] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [qrOpenId, setQrOpenId] = useState<string | null>(null);
  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [notifyOnOpen, setNotifyOnOpen] = useState(profile.notifyOnOpen);
  const [profileSaved, setProfileSaved] = useState(false);

  const publishedGifts = creations.filter((g) => g.status === 'published');
  const draftGifts = creations.filter((g) => g.status === 'draft');

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const getGiftSlugWithToken = (gift: GiftDraft) =>
    gift.accessToken ? `${gift.slug}?k=${encodeURIComponent(gift.accessToken)}` : gift.slug;

  const getLiveGiftUrl = (gift: GiftDraft) => {
    const slugWithToken = getGiftSlugWithToken(gift);
    return typeof window !== 'undefined'
      ? `${window.location.origin}/#/gift/${slugWithToken}`
      : `https://everafter.gift/#/gift/${slugWithToken}`;
  };

  const handleCopyCardLink = (gift: GiftDraft) => {
    navigator.clipboard?.writeText(getLiveGiftUrl(gift)).catch(() => {});
    setCopiedId(gift.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const handleOpenPublished = (gift: GiftDraft) => {
    loadGiftIntoStudio(gift);
    navigate('/gift', getGiftSlugWithToken(gift));
  };

  const handleEditGift = (gift: GiftDraft) => {
    loadGiftIntoStudio(gift);
    navigate('/studio/advanced');
  };

  const handleSaveProfile = () => {
    updateProfile({
      fullName: fullName.trim() || 'Maya Lin',
      email: email.trim() || 'maya.lin@example.com',
      notifyOnOpen,
    });
    setProfileSaved(true);
    window.setTimeout(() => setProfileSaved(false), 2000);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-warm-ivory via-soft-lavender/40 to-blush-pink/25 flex flex-col justify-between text-light-on-background">
      {/* HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-warm-ivory/85 border-b border-light-outline-variant/40">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2"
          >
            <MaterialIcon name="featured_seasonal_and_gifts" filled className="text-champagne-gold text-title-lg" />
            <span className="font-display text-headline-sm tracking-widest text-light-primary">
              EVERAFTER
            </span>
          </button>

          <nav aria-label="Dashboard Navigation" className="hidden md:flex items-center gap-8">
            <button
              type="button"
              onClick={() => scrollTo('published-gifts')}
              className="font-label text-label-md text-light-primary border-b-2 border-light-primary pb-0.5"
            >
              My Creations
            </button>
            <button
              type="button"
              onClick={() => scrollTo('saved-drafts')}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Drafts
            </button>
            <button
              type="button"
              onClick={() => scrollTo('order-history')}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Orders
            </button>
            <button
              type="button"
              onClick={() => scrollTo('account-settings')}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Account
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowingEmpty((v) => !v)}
              className="px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              {showingEmpty ? 'Show My Gifts' : 'Preview Empty State'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-md hover:bg-light-primary-container transition-colors"
            >
              <MaterialIcon name="add" className="text-body-md text-champagne-gold" />
              <span>Create New Gift</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-6 md:px-8 py-10 flex flex-col gap-12">
        {/* WELCOME SECTION */}
        <section className="rounded-2xl bg-gradient-to-r from-blush-pink/55 via-warm-ivory to-soft-lavender/65 border border-light-surface-bright shadow-xl p-8 md:p-9 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-widest">
              MY CREATIONS · WELCOME BACK, {profile.fullName.toUpperCase()}
            </span>
            <h1 className="font-display text-display-md text-light-primary text-balance">
              Every Gift Has a Story.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Manage your published digital keepsakes, continue unfinished drafts, and track your orders in one serene space.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="rounded-2xl bg-light-surface-container-lowest/90 border border-light-outline-variant/50 px-5 py-4 text-center">
              <span className="font-display text-headline-lg text-light-primary block tabular-nums">
                {publishedGifts.length}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Published
              </span>
            </div>
            <div className="rounded-2xl bg-light-surface-container-lowest/90 border border-light-outline-variant/50 px-5 py-4 text-center">
              <span className="font-display text-headline-lg text-light-primary block tabular-nums">
                {draftGifts.length}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Saved Draft
              </span>
            </div>
          </div>
        </section>

        {/* EMPTY STATE OR POPULATED CONTENT */}
        {showingEmpty ? (
          <section className="rounded-2xl bg-light-surface-container-lowest/90 border-2 border-dashed border-light-outline-variant p-14 text-center flex flex-col items-center gap-4 shadow-md">
            <div className="w-16 h-16 rounded-full bg-soft-lavender flex items-center justify-center text-light-primary">
              <MaterialIcon name="featured_seasonal_and_gifts" filled className="text-display-md text-champagne-gold" />
            </div>
            <h2 className="font-display text-headline-lg text-light-primary">
              Your Keepsake Gallery Awaits
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-lg">
              You haven&apos;t created any digital gifts yet. Choose an occasion and craft a personalised surprise they&apos;ll cherish forever.
            </p>
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-lg hover:bg-light-primary-container transition-colors"
            >
              <span>Create Your First Gift</span>
              <MaterialIcon name="arrow_forward" className="text-body-md text-champagne-gold" />
            </button>
          </section>
        ) : (
          <div className="flex flex-col gap-12">
            {/* MY PUBLISHED GIFTS */}
            <section id="published-gifts" className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                    Live &amp; Shareable
                  </span>
                  <h2 className="font-display text-headline-md text-light-primary">
                    My Published Gifts
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {publishedGifts.map((gift) => {
                  const meta = OCCASION_META[gift.occasion] || OCCASION_META.birthday;
                  const liveUrl = getLiveGiftUrl(gift);
                  const showQr = qrOpenId === gift.id;
                  return (
                    <article
                      key={gift.id}
                      className="rounded-2xl bg-light-surface-container-lowest/90 border border-light-outline-variant/60 shadow-xl overflow-hidden flex flex-col"
                    >
                      <div className="relative h-56 overflow-hidden">
                        <OccasionArtwork
                          occasion={gift.occasion}
                          mode={gift.mode}
                          image={meta.heroImage}
                          title={`${gift.recipientName} ${meta.title} Gift`}
                          className="w-full h-56"
                        />
                        <div className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-champagne-tint/95 border border-champagne-gold font-label text-label-sm text-light-primary">
                          Published · Live
                        </div>
                      </div>
                      <div className="p-6 flex flex-col gap-4 flex-1 justify-between">
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                              {meta.title} · {gift.mode === '3d' ? 'Interactive 3D' : 'Animation'}
                            </span>
                            <span className="font-mono text-mono-md text-light-on-surface-variant">
                              {gift.updatedAt}
                            </span>
                          </div>
                          <h3 className="font-display text-headline-sm text-light-primary">
                            For {gift.recipientName}
                          </h3>
                          <span className="font-mono text-mono-md text-light-on-surface-variant truncate">
                            everafter.gift/{gift.slug}
                          </span>
                        </div>

                        {showQr && (
                          <QrCodeCard
                            url={liveUrl}
                            slug={gift.slug}
                            recipientName={gift.recipientName}
                          />
                        )}

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-light-outline-variant/40">
                          <button
                            type="button"
                            onClick={() => handleOpenPublished(gift)}
                            className="py-2.5 px-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm text-center hover:bg-light-primary-container transition-colors whitespace-nowrap"
                          >
                            Open Gift
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEditGift(gift)}
                            className="py-2.5 px-2 rounded-full bg-warm-ivory border border-light-outline-variant text-light-primary font-label text-label-sm text-center hover:bg-soft-lavender transition-colors whitespace-nowrap"
                          >
                            Edit Gift
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopyCardLink(gift)}
                            className="py-2.5 px-2 rounded-full bg-warm-ivory border border-light-outline-variant text-light-primary font-label text-label-sm text-center hover:bg-soft-lavender transition-colors whitespace-nowrap"
                          >
                            {copiedId === gift.id ? 'Copied!' : 'Copy Link'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setQrOpenId(showQr ? null : gift.id)}
                            className="py-2.5 px-2 rounded-full bg-warm-ivory border border-light-outline-variant text-light-primary font-label text-label-sm text-center hover:bg-blush-pink/50 transition-colors whitespace-nowrap"
                          >
                            {showQr ? 'Hide QR' : 'QR Code'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* SAVED DRAFTS */}
            <section id="saved-drafts" className="flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                  Work in Progress
                </span>
                <h2 className="font-display text-headline-md text-light-primary">Saved Drafts</h2>
              </div>

              <div className="flex flex-col gap-4">
                {draftGifts.map((draft) => {
                  const meta = OCCASION_META[draft.occasion] || OCCASION_META.christmas;
                  return (
                    <article
                      key={draft.id}
                      className="rounded-2xl bg-light-surface-container-lowest/90 border border-light-outline-variant/60 shadow-lg p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                    >
                      <div className="md:col-span-4 rounded-xl overflow-hidden h-44">
                        <OccasionArtwork
                          occasion={draft.occasion}
                          mode={draft.mode}
                          image={meta.heroImage}
                          title={`${draft.recipientName} ${meta.title} Draft`}
                          className="w-full h-44"
                        />
                      </div>
                      <div className="md:col-span-8 flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <span className="px-3.5 py-1 rounded-full bg-soft-lavender border border-light-outline-variant font-label text-label-sm text-light-primary">
                            Draft · {draft.mode === '3d' ? 'Interactive 3D' : 'Animation'}
                          </span>
                          <span className="font-mono text-mono-md text-light-on-surface-variant">
                            {draft.updatedAt}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="font-label text-label-sm text-light-secondary uppercase">
                            {meta.title}
                          </span>
                          <h3 className="font-display text-headline-sm text-light-primary">
                            For {draft.recipientName}
                          </h3>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-light-outline-variant/40">
                          <button
                            type="button"
                            onClick={() => {
                              loadGiftIntoStudio(draft);
                              navigate('/preview/final');
                            }}
                            className="px-5 py-2.5 rounded-full bg-warm-ivory border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-soft-lavender transition-colors"
                          >
                            Preview Gift
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEditGift(draft)}
                            className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors"
                          >
                            Edit Gift
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopyCardLink(draft)}
                            className="px-5 py-2.5 rounded-full bg-warm-ivory border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-soft-lavender transition-colors"
                          >
                            {copiedId === draft.id ? 'Copied!' : 'Copy Link'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              loadGiftIntoStudio(draft);
                              navigate('/checkout');
                            }}
                            className="px-5 py-2.5 rounded-full bg-warm-ivory border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-blush-pink/50 transition-colors"
                          >
                            Share Gift
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* ORDER HISTORY & PAYMENT STATUS + ACCOUNT SETTINGS */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* ORDER HISTORY & PAYMENT STATUS */}
              <div
                id="order-history"
                className="lg:col-span-7 rounded-2xl bg-light-surface-container-lowest/90 border border-light-outline-variant/60 p-7 shadow-lg flex flex-col gap-5"
              >
                <div className="flex items-center justify-between border-b border-light-outline-variant/40 pb-3.5">
                  <h2 className="font-display text-headline-md text-light-primary">
                    Order History &amp; Payment Status
                  </h2>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    {orders.length} Records
                  </span>
                </div>

                <div className="flex flex-col gap-3.5">
                  {orders.map((order) => {
                    const isPaid = order.status === 'Paid & Verified';
                    return (
                      <div
                        key={order.id}
                        className="rounded-xl bg-warm-ivory/90 border border-light-outline-variant/50 p-4 flex items-center justify-between gap-4"
                      >
                        <div className="flex flex-col gap-0.5">
                          <span className="font-label text-label-md text-light-primary">
                            {order.id} · {order.recipientLabel}
                          </span>
                          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                            {order.packageLabel} · {order.dateLabel} · ₹{order.amount}
                          </span>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full font-label text-label-sm shrink-0 ${
                            isPaid
                              ? 'bg-champagne-tint border border-champagne-gold text-light-primary'
                              : 'bg-soft-lavender border border-light-outline-variant text-light-primary'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ACCOUNT SETTINGS & CUSTOMER PROFILE */}
              <div
                id="account-settings"
                className="lg:col-span-5 rounded-2xl bg-light-surface-container-lowest/90 border border-light-outline-variant/60 p-7 shadow-lg flex flex-col gap-5"
              >
                <div className="flex items-center justify-between border-b border-light-outline-variant/40 pb-3.5">
                  <h2 className="font-display text-headline-md text-light-primary">
                    Account &amp; Profile
                  </h2>
                  <MaterialIcon name="manage_accounts" className="text-champagne-gold text-title-md" />
                </div>

                <div className="flex flex-col gap-3.5">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="profile-name" className="font-label text-label-sm text-light-primary">
                      Full Name
                    </label>
                    <input
                      id="profile-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl bg-warm-ivory border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="profile-email" className="font-label text-label-sm text-light-primary">
                      Email Address
                    </label>
                    <input
                      id="profile-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl bg-warm-ivory border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface"
                    />
                  </div>

                  <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifyOnOpen}
                      onChange={(e) => setNotifyOnOpen(e.target.checked)}
                      className="rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                    />
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Notify me when recipients open their gift
                    </span>
                  </label>

                  <button
                    type="button"
                    onClick={handleSaveProfile}
                    className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-md hover:bg-light-primary-container transition-colors"
                  >
                    {profileSaved ? 'Profile Saved!' : 'Save Profile Settings'}
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-light-outline-variant/40 bg-warm-ivory/80 py-6">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-body-sm font-body text-light-on-surface-variant">
          <span>EVERAFTER · A little website. A lifetime of memories.</span>
          <span>All gifts hosted privately with 256-bit SSL encryption.</span>
        </div>
      </footer>
    </div>
  );
};
