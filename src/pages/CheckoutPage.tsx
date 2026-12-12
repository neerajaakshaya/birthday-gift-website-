import React, { useState } from 'react';
import { JourneyStepper } from '../components/JourneyStepper';
import { MaterialIcon } from '../components/MaterialIcon';
import { useEverafter } from '../context/EverafterContext';
import { OCCASION_META, PACKAGES } from '../data/everafterData';

type PayMode = 'upi' | 'debit' | 'credit' | 'other';

export const CheckoutPage: React.FC = () => {
  const { navigate, activeGift, selectPackage, publishCurrentGift, profile } = useEverafter();

  const [payMode, setPayMode] = useState<PayMode>('upi');
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [bankOption, setBankOption] = useState('HDFC Bank NetBanking');
  const [billingEmail, setBillingEmail] = useState(profile.email || 'maya.lin@example.com');
  const [awaitingVerification, setAwaitingVerification] = useState(false);
  const [legalModal, setLegalModal] = useState<'terms' | 'privacy' | null>(null);

  const occasionLabel = OCCASION_META[activeGift.occasion]?.title || 'Celebration';

  const handleViewAfterVerification = () => {
    publishCurrentGift(billingEmail);
    navigate('/published');
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-warm-ivory via-soft-lavender/40 to-blush-pink/30 flex flex-col justify-between text-light-on-background">
      {/* CHECKOUT HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-warm-ivory/85 border-b border-light-outline-variant/40">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/preview/free')}
              className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              <MaterialIcon name="arrow_back" className="text-body-md" />
              <span>Back to Preview</span>
            </button>
            <span className="text-light-outline-variant" aria-hidden="true">
              |
            </span>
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
          </div>

          <div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/50">
            <MaterialIcon name="verified_user" filled className="text-champagne-gold text-body-md" />
            <span className="font-label text-label-md text-light-primary">
              256-Bit Encrypted Checkout
            </span>
          </div>

          <span className="hidden sm:inline font-mono text-mono-md text-light-on-surface-variant">
            everafter.gift/{activeGift.slug}
          </span>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-6 md:px-8 pt-6 pb-14 flex flex-col gap-10">
        <JourneyStepper currentStep={6} />

        {/* HEADING */}
        <section className="text-center flex flex-col items-center gap-3 max-w-3xl mx-auto">
          <span className="font-label text-label-sm text-light-secondary uppercase tracking-widest">
            Step 8 · Unlock &amp; Share Forever
          </span>
          <h1 className="font-display text-display-md text-light-primary text-balance">
            Choose Your Perfect Gift Package.
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant">
            Select a keepsake tier for {activeGift.recipientName}&apos;s {occasionLabel} surprise. Your unique shareable gift link and QR code are generated upon payment confirmation.
          </p>
        </section>

        {/* THREE PRICING PACKAGES */}
        <section aria-label="Pricing Packages" className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PACKAGES.map((pkg) => {
            const active = activeGift.packageId === pkg.id;
            return (
              <article
                key={pkg.id}
                className={`rounded-2xl backdrop-blur-md p-8 flex flex-col justify-between gap-6 transition-all ${
                  active
                    ? 'bg-light-surface-container-lowest border-2 border-light-primary shadow-2xl'
                    : 'bg-light-surface-container-lowest/85 border border-light-outline-variant/60 shadow-lg'
                }`}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-label text-label-md uppercase tracking-wider ${
                        pkg.id === 'Luxury'
                          ? 'text-light-secondary'
                          : active
                            ? 'text-light-primary'
                            : 'text-light-on-surface-variant'
                      }`}
                    >
                      {pkg.id}
                    </span>
                    {pkg.recommended && (
                      <span className="px-3.5 py-1 rounded-full bg-champagne-tint border border-champagne-gold font-label text-label-sm text-light-primary">
                        Recommended
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-display-md text-light-primary tabular-nums">
                      ₹{pkg.price}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      one-time
                    </span>
                  </div>

                  <ul className="flex flex-col gap-3 pt-2 border-t border-light-outline-variant/40">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 font-body text-body-md text-light-on-surface"
                      >
                        <MaterialIcon
                          name="check_circle"
                          filled={pkg.recommended || active}
                          className="text-champagne-gold text-title-md"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => selectPackage(pkg.id, pkg.price)}
                  className={
                    active
                      ? 'w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-md'
                      : 'w-full py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-soft-lavender transition-colors'
                  }
                >
                  {active ? `Selected: ${pkg.id}` : `Select ${pkg.id}`}
                </button>
              </article>
            );
          })}
        </section>

        {/* ORDER SUMMARY & PAYMENT SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: ORDER SUMMARY & CONFIRMATION DETAILS */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl bg-light-surface-container-lowest/90 backdrop-blur-md border border-light-outline-variant/60 p-8 shadow-xl flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-light-outline-variant/40 pb-4">
                <h2 className="font-display text-headline-md text-light-primary">Order Summary</h2>
                <span className="font-mono text-mono-md text-light-on-surface-variant">#EA-3084</span>
              </div>

              <dl className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between">
                  <dt className="font-body text-body-md text-light-on-surface-variant">Occasion</dt>
                  <dd className="font-label text-label-md text-light-primary">{occasionLabel}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="font-body text-body-md text-light-on-surface-variant">Creation Mode</dt>
                  <dd className="font-label text-label-md text-light-primary">
                    {activeGift.mode === '3d' ? 'Interactive 3D Experience' : 'Animation Experience'}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="font-body text-body-md text-light-on-surface-variant">
                    Storytelling Chapter
                  </dt>
                  <dd className="font-label text-label-md text-light-primary">
                    {activeGift.experience}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="font-body text-body-md text-light-on-surface-variant">
                    Selected Template
                  </dt>
                  <dd className="font-label text-label-md text-light-primary">
                    {activeGift.templateName}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="font-body text-body-md text-light-on-surface-variant">
                    Recipient Name
                  </dt>
                  <dd className="font-label text-label-md text-light-primary">
                    {activeGift.recipientName}
                  </dd>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant/40">
                  <dt className="font-body text-body-md text-light-on-surface-variant">
                    Selected Package
                  </dt>
                  <dd className="font-label text-label-md text-light-secondary">
                    {activeGift.packageId}
                  </dd>
                </div>
              </dl>

              <div className="rounded-xl bg-soft-lavender/50 border border-light-outline-variant/40 p-4 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-primary">Final Amount</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Includes all taxes · No recurring fees
                  </span>
                </div>
                <span className="font-display text-headline-lg text-light-primary tabular-nums">
                  ₹{activeGift.price}
                </span>
              </div>
            </div>

            {/* Order Confirmation Details */}
            <div className="rounded-2xl bg-warm-ivory/90 border border-light-outline-variant/60 p-6 shadow-md flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <MaterialIcon name="mark_email_read" filled className="text-champagne-gold text-title-md" />
                <h3 className="font-display text-headline-sm text-light-primary">
                  Order Confirmation Details
                </h3>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Once your payment is verified by the gateway, your unique gift link (
                <span className="font-mono text-mono-md text-light-primary">
                  everafter.gift/{activeGift.slug}
                </span>
                ) will be activated and sent to {activeGift.senderName}&apos;s email with your receipt.
              </p>
            </div>
          </div>

          {/* RIGHT: PAYMENT METHODS & SECURE PAY BUTTON */}
          <div className="lg:col-span-7 rounded-2xl bg-light-surface-container-lowest/95 backdrop-blur-md border border-light-outline-variant/60 p-8 shadow-xl flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-light-outline-variant/40 pb-4">
              <h2 className="font-display text-headline-md text-light-primary">Payment Method</h2>
              <div className="flex items-center gap-1.5 text-light-on-surface-variant">
                <MaterialIcon name="lock" className="text-body-md text-champagne-gold" />
                <span className="font-label text-label-sm">PCI-DSS Compliant</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" role="radiogroup" aria-label="Payment Methods">
              {(
                [
                  { id: 'upi', label: 'UPI', icon: 'qr_code_2' },
                  { id: 'debit', label: 'Debit Card', icon: 'credit_card' },
                  { id: 'credit', label: 'Credit Card', icon: 'payments' },
                  { id: 'other', label: 'Other Methods', icon: 'account_balance' },
                ] as { id: PayMode; label: string; icon: string }[]
              ).map((tab) => {
                const active = payMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setPayMode(tab.id)}
                    className={`rounded-xl p-3.5 flex flex-col items-center gap-1.5 text-center transition-all ${
                      active
                        ? 'border-2 border-light-primary bg-soft-lavender/60'
                        : 'border border-light-outline-variant bg-warm-ivory/90 hover:bg-soft-lavender/30'
                    }`}
                  >
                    <MaterialIcon
                      name={tab.icon}
                      className={`text-title-lg ${
                        active ? 'text-light-primary' : 'text-light-on-surface-variant'
                      }`}
                    />
                    <span className="font-label text-label-sm text-light-primary">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Panel 1: UPI */}
            {payMode === 'upi' && (
              <div className="rounded-2xl bg-warm-ivory/80 border border-light-outline-variant/50 p-6 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="upi-id" className="font-label text-label-md text-light-primary">
                    Enter UPI ID / VPA
                  </label>
                  <input
                    id="upi-id"
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@okaxis"
                    className="w-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Supported apps:
                  </span>
                  {['Google Pay', 'PhonePe', 'Paytm', 'BHIM UPI'].map((app) => (
                    <span
                      key={app}
                      className="px-3 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-primary"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Panel 2: Debit / Credit Card */}
            {(payMode === 'debit' || payMode === 'credit') && (
              <div className="rounded-2xl bg-warm-ivory/80 border border-light-outline-variant/50 p-6 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="card-number" className="font-label text-label-md text-light-primary">
                    Card Number
                  </label>
                  <input
                    id="card-number"
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4532 •••• •••• 8910"
                    className="w-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 font-mono text-mono-md text-light-on-surface"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="card-expiry" className="font-label text-label-md text-light-primary">
                      Expiry (MM/YY)
                    </label>
                    <input
                      id="card-expiry"
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="09/29"
                      className="w-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 font-mono text-mono-md text-light-on-surface"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="card-cvv" className="font-label text-label-md text-light-primary">
                      CVV
                    </label>
                    <input
                      id="card-cvv"
                      type="password"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      placeholder="•••"
                      className="w-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 font-mono text-mono-md text-light-on-surface"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Panel 3: Other Supported Payment Methods */}
            {payMode === 'other' && (
              <div className="rounded-2xl bg-warm-ivory/80 border border-light-outline-variant/50 p-6 flex flex-col gap-3">
                <label htmlFor="other-bank" className="font-label text-label-md text-light-primary">
                  Net Banking &amp; Digital Wallets
                </label>
                <select
                  id="other-bank"
                  value={bankOption}
                  onChange={(e) => setBankOption(e.target.value)}
                  className="w-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface"
                >
                  <option>HDFC Bank NetBanking</option>
                  <option>ICICI Bank NetBanking</option>
                  <option>State Bank of India</option>
                  <option>Axis Bank</option>
                  <option>Amazon Pay Wallet</option>
                </select>
              </div>
            )}

            {/* Billing Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="billing-email" className="font-label text-label-md text-light-primary">
                Email for Order Receipt &amp; Gift Link
              </label>
              <input
                id="billing-email"
                type="email"
                value={billingEmail}
                onChange={(e) => setBillingEmail(e.target.value)}
                className="w-full rounded-xl bg-warm-ivory/80 border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface"
              />
            </div>

            {/* Pay Securely Button */}
            <button
              type="button"
              onClick={() => setAwaitingVerification(true)}
              className="w-full inline-flex items-center justify-center gap-2.5 py-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-xl transition-transform duration-state-change hover:-translate-y-0.5 hover:bg-light-primary-container"
            >
              <MaterialIcon name="lock" className="text-title-md text-champagne-gold" />
              <span>
                {awaitingVerification ? 'Awaiting Gateway Verification...' : 'Pay Securely'}
              </span>
            </button>

            {/* Gateway Verification Notice */}
            {awaitingVerification && (
              <div className="rounded-xl bg-champagne-tint/60 border border-champagne-gold px-4 py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <MaterialIcon name="hourglass_top" className="text-light-tertiary text-title-md mt-0.5" />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label text-label-sm text-light-primary">
                      Frontend Checkout Simulation Active
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Production payment gateway verification (Razorpay / Stripe webhook) requires backend integration. Continue to generate your local gift link &amp; QR code now.
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleViewAfterVerification}
                  className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shrink-0 hover:bg-light-primary-container transition-colors whitespace-nowrap"
                >
                  Generate Gift Link &amp; QR
                </button>
              </div>
            )}

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-light-outline-variant/40">
              <div className="flex items-center gap-2">
                <MaterialIcon name="enhanced_encryption" className="text-champagne-gold text-title-md" />
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  256-Bit SSL Security
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MaterialIcon name="all_inclusive" className="text-champagne-gold text-title-md" />
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Lifetime Gift Hosting
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MaterialIcon name="support_agent" className="text-champagne-gold text-title-md" />
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Dedicated Care Team
                </span>
              </div>
            </div>

            {/* Privacy Policy & Terms Links */}
            <p className="font-body text-body-sm text-light-on-surface-variant text-center">
              By proceeding, you agree to EVERAFTER&apos;s{' '}
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="text-light-primary underline hover:text-light-secondary"
              >
                Terms of Service
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="text-light-primary underline hover:text-light-secondary"
              >
                Privacy Policy
              </button>
              .
            </p>
          </div>
        </section>
      </main>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-light-scrim/40 backdrop-blur-sm p-6"
          role="dialog"
          aria-modal="true"
          aria-label={legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
        >
          <div className="max-w-lg w-full rounded-2xl bg-warm-ivory border border-light-outline-variant p-8 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-headline-md text-light-primary">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close dialog"
                className="w-8 h-8 rounded-full border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-soft-lavender"
              >
                <MaterialIcon name="close" className="text-body-md" />
              </button>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {legalModal === 'privacy'
                ? 'Your photographs, letters, and personalised gift links are stored securely and shared only with recipients you choose.'
                : 'Every EVERAFTER digital keepsake includes one-time creation and private link hosting with unlimited recipient views.'}
            </p>
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="self-end px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
