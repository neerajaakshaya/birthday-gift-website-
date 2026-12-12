import React from 'react';
import { AppRoute, useEverafter } from '../context/EverafterContext';
import { MaterialIcon } from './MaterialIcon';

interface PublicHeaderProps {
  activeNav?: 'home' | 'explore';
  ctaTarget?: AppRoute;
}

export const PublicHeader: React.FC<PublicHeaderProps> = ({
  activeNav = 'home',
  ctaTarget = '/explore',
}) => {
  const { navigate, route } = useEverafter();

  const handleHowItWorks = (e: React.MouseEvent) => {
    e.preventDefault();
    if (route === '/') {
      const el = document.getElementById('how-it-works');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', 'how-it-works');
    }
  };

  const handleAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    if (route === '/') {
      const el = document.getElementById('about');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', 'about');
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-warm-ivory/75 border-b border-light-outline-variant/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between gap-6">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-sm shrink-0"
        >
          <MaterialIcon
            name="featured_seasonal_and_gifts"
            filled
            className="text-champagne-gold text-headline-sm"
          />
          <span className="font-display text-headline-sm tracking-widest text-light-primary whitespace-nowrap">
            EVERAFTER
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className={`font-body text-body-md transition-colors duration-state-change whitespace-nowrap ${
              activeNav === 'home'
                ? 'text-light-primary hover:text-light-secondary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Home
          </a>
          <a
            href="#/explore"
            onClick={(e) => {
              e.preventDefault();
              navigate('/explore');
            }}
            className={`font-body text-body-md transition-colors duration-state-change whitespace-nowrap ${
              activeNav === 'explore'
                ? 'text-light-primary hover:text-light-secondary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Explore Occasions
          </a>
          <a
            href="#how-it-works"
            onClick={handleHowItWorks}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap"
          >
            How It Works
          </a>
          <a
            href="#about"
            onClick={handleAbout}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap"
          >
            About
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant text-light-primary font-label text-label-md transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-light-surface-container-lowest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold whitespace-nowrap"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => navigate(ctaTarget)}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-md transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold whitespace-nowrap"
          >
            Create a Gift
          </button>
        </div>
      </div>
    </header>
  );
};
