import React, { useState } from 'react';
import { useEverafter } from '../context/EverafterContext';
import { MaterialIcon } from './MaterialIcon';

export const PublicFooter: React.FC = () => {
  const { navigate, route } = useEverafter();
  const [legalDialog, setLegalDialog] = useState<'privacy' | 'terms' | null>(null);

  const handleSectionLink = (section: string) => {
    if (route === '/') {
      const el = document.getElementById(section);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', section);
    }
  };

  return (
    <footer className="border-t border-light-outline-variant/50 bg-light-surface-container-low/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-4 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <MaterialIcon
              name="featured_seasonal_and_gifts"
              filled
              className="text-champagne-gold text-headline-sm"
            />
            <span className="font-display text-headline-sm tracking-widest text-light-primary">
              EVERAFTER
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-xs">
            A little website. A lifetime of memories. Crafted for life’s most meaningful celebrations.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-3">
          <span className="font-label text-label-md text-light-primary">Navigation</span>
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Home
          </a>
          <a
            href="#/explore"
            onClick={(e) => {
              e.preventDefault();
              navigate('/explore');
            }}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Explore Occasions
          </a>
          <a
            href="#how-it-works"
            onClick={(e) => {
              e.preventDefault();
              handleSectionLink('how-it-works');
            }}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            How It Works
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleSectionLink('about');
            }}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            About
          </a>
        </div>

        <div className="md:col-span-3 flex flex-col gap-3">
          <span className="font-label text-label-md text-light-primary">Contact</span>
          <a
            href="mailto:hello@everafter.gift"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            hello@everafter.gift
          </a>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            London &amp; San Francisco
          </span>
        </div>

        <div className="md:col-span-2 flex flex-col gap-3">
          <span className="font-label text-label-md text-light-primary">Connect</span>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Instagram
          </a>
          <a
            href="https://pinterest.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Pinterest
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            TikTok
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 border-t border-light-outline-variant/40 flex flex-wrap items-center justify-between gap-4">
        <span className="font-body text-body-sm text-light-on-surface-variant">
          © 2026 EVERAFTER. All rights reserved.
        </span>
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setLegalDialog('privacy')}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => setLegalDialog('terms')}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Terms of Service
          </button>
        </div>
      </div>

      {legalDialog && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 backdrop-blur-sm flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-lg w-full rounded-2xl bg-warm-ivory border border-light-outline-variant p-8 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-headline-md text-light-primary">
                {legalDialog === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDialog(null)}
                className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center text-light-primary hover:bg-soft-lavender"
                aria-label="Close"
              >
                <MaterialIcon name="close" className="text-title-md" />
              </button>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {legalDialog === 'privacy'
                ? 'Every digital keepsake created on EVERAFTER is private by default and accessible only through your unique shareable gift link. Your photographs, letters, and personal details are protected with 256-bit SSL encryption and are never shared or indexed publicly.'
                : 'EVERAFTER provides personalised digital keepsake experiences hosted for lifetime access upon checkout verification. All custom photographs and letters remain the sole property of their creator.'}
            </p>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setLegalDialog(null)}
                className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
