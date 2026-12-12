import React, { useMemo, useState } from 'react';
import { AnimationGiftExperience } from '../components/AnimationGiftExperience';
import { MaterialIcon } from '../components/MaterialIcon';
import { ThreeDGiftExperience } from '../components/ThreeDGiftExperience';
import { useEverafter } from '../context/EverafterContext';
import {
  CreationMode,
  DEFAULT_ACTIVE_GIFT,
  getTemplatesForOccasionAndMode,
  GiftDraft,
  OCCASION_META,
  OccasionId,
} from '../data/everafterData';

interface OccasionShowcasePageProps {
  occasion: OccasionId;
}

const DEMO_RECIPIENTS: Record<OccasionId, { recipient: string; sender: string; relationship: string }> = {
  birthday: { recipient: 'Claire Bennett', sender: 'Maya Lin', relationship: 'Best Friend' },
  anniversary: { recipient: 'Elena & Marcus', sender: 'Marcus', relationship: 'Partner' },
  love: { recipient: 'Camille Laurent', sender: 'Theo Sterling', relationship: 'Partner' },
  friendship: { recipient: 'Nadia & Zoe', sender: 'Zoe Park', relationship: 'Best Friend' },
  christmas: { recipient: 'Lucas & Family', sender: 'Sophie', relationship: 'Sister' },
  newyear: { recipient: 'Aria Chen', sender: 'Julian', relationship: 'Partner' },
  graduation: { recipient: 'Liam Patel', sender: 'Mom & Dad', relationship: 'Family' },
  thankyou: { recipient: 'Dr. Hannah Brooks', sender: 'Sienna & Leo', relationship: 'Mentor' },
  justbecause: { recipient: 'Milo Rivera', sender: 'Ava', relationship: 'Best Friend' },
};

export const OccasionShowcasePage: React.FC<OccasionShowcasePageProps> = ({ occasion }) => {
  const {
    navigate,
    activeGift,
    selectOccasionForStudio,
    musicPlaying,
    toggleMusicPlayback,
  } = useEverafter();

  const [demoMode, setDemoMode] = useState<CreationMode>(activeGift.mode || '3d');
  const meta = OCCASION_META[occasion];

  const demoGift: GiftDraft = useMemo(() => {
    if (activeGift.status === 'published' && activeGift.occasion === occasion) {
      return { ...activeGift, mode: demoMode };
    }
    const matchingTpl = getTemplatesForOccasionAndMode(occasion, demoMode)[0];
    const names = DEMO_RECIPIENTS[occasion];
    return {
      ...DEFAULT_ACTIVE_GIFT,
      id: `demo-${occasion}-${demoMode}`,
      slug: `${occasion}-showcase`,
      occasion,
      mode: demoMode,
      experience: demoMode === '3d' ? 'The Gift Box Reveal' : 'The Love Letter',
      templateId: matchingTpl?.id,
      templateName: matchingTpl?.name || meta.tagline,
      recipientName: names.recipient,
      senderName: names.sender,
      relationship: names.relationship,
      greetingHeadline: meta.defaultGreeting(names.recipient.split(' ')[0] || names.recipient),
      letterBody: meta.defaultLetter,
      extraMessage: meta.defaultExtra,
      closingMessage: `With warmth, ${names.sender}`,
      surpriseTitle: meta.defaultSurpriseTitle,
      surpriseSubtitle: meta.defaultSurpriseSubtitle,
      milestones: meta.defaultMilestones,
      theme: meta.theme,
      animationStyle: matchingTpl?.animationStyle || meta.defaultAnimationStyle,
      song: meta.defaultSong,
    };
  }, [activeGift, demoMode, meta, occasion]);

  const handleUseOccasion = () => {
    selectOccasionForStudio(occasion, demoMode);
    navigate('/templates');
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-ivory text-light-on-background">
      {/* STICKY SHOWCASE TOP BAR */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-warm-ivory/90 border-b border-light-outline-variant/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"
            >
              <MaterialIcon name="arrow_back" className="text-body-md" />
              <span>All Occasions</span>
            </button>
            <span className="text-light-outline-variant hidden sm:inline" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="hidden sm:flex items-center gap-2 whitespace-nowrap"
            >
              <MaterialIcon name="featured_seasonal_and_gifts" filled className="text-champagne-gold text-title-lg" />
              <span className="font-display text-headline-sm tracking-widest text-light-primary">
                EVERAFTER
              </span>
            </button>
          </div>

          {/* MODE SWITCHER (ANIMATION VS INTERACTIVE 3D) */}
          <div
            role="group"
            aria-label="Switch demo mode"
            className="inline-flex items-center p-1 rounded-full bg-soft-lavender/75 border border-light-outline-variant/60"
          >
            <button
              type="button"
              onClick={() => setDemoMode('animation')}
              aria-pressed={demoMode === 'animation'}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                demoMode === 'animation'
                  ? 'bg-light-primary text-light-on-primary shadow-sm'
                  : 'text-light-primary hover:bg-white/60'
              }`}
            >
              <MaterialIcon name="auto_stories" className="text-body-sm" />
              <span>Animation Mode</span>
            </button>
            <button
              type="button"
              onClick={() => setDemoMode('3d')}
              aria-pressed={demoMode === '3d'}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                demoMode === '3d'
                  ? 'bg-light-primary text-light-on-primary shadow-sm'
                  : 'text-light-primary hover:bg-white/60'
              }`}
            >
              <MaterialIcon name="view_in_ar" className="text-body-sm" />
              <span>Interactive 3D</span>
            </button>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => toggleMusicPlayback(demoGift.song)}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-soft-lavender transition-colors whitespace-nowrap"
            >
              <MaterialIcon
                name={musicPlaying ? 'pause_circle' : 'play_circle'}
                filled
                className="text-champagne-gold text-body-md"
              />
              <span>{musicPlaying ? 'Pause' : 'Music'}</span>
            </button>
            <button
              type="button"
              onClick={handleUseOccasion}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shadow-md hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              <span>Create {meta.title} Gift</span>
              <MaterialIcon name="arrow_forward" className="text-body-sm text-champagne-gold" />
            </button>
          </div>
        </div>
      </header>

      {/* OCCASION CONTEXT SUB-BAR */}
      <div className="bg-soft-lavender/45 border-b border-light-outline-variant/40 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MaterialIcon name={meta.icon} filled className="text-champagne-gold text-title-md" />
            <span className="font-label text-label-md text-light-primary">
              {meta.title} · {demoMode === '3d' ? 'Interactive 3D Experience' : '2D Animation Experience'}
            </span>
          </div>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            {demoMode === '3d' ? meta.threeDHighlights : meta.animationHighlights}
          </span>
        </div>
      </div>

      {/* LIVE INTERACTIVE STAGE */}
      <main className="flex-1">
        {demoMode === '3d' ? (
          <ThreeDGiftExperience
            gift={demoGift}
            musicPlaying={musicPlaying}
            onToggleMusic={toggleMusicPlayback}
          />
        ) : (
          <AnimationGiftExperience
            gift={demoGift}
            musicPlaying={musicPlaying}
            onToggleMusic={toggleMusicPlayback}
          />
        )}
      </main>

      {/* BOTTOM CONVERSION FOOTER */}
      <footer className="border-t border-light-outline-variant/40 bg-warm-ivory py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5 text-center sm:text-left">
            <span className="font-display text-headline-sm text-light-primary">
              Ready to build your {meta.title} keepsake?
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Personalise names, photographs, music, and receive a shareable link &amp; QR code.
            </span>
          </div>
          <button
            type="button"
            onClick={handleUseOccasion}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-md hover:bg-light-primary-container transition-colors whitespace-nowrap"
          >
            <span>Browse {meta.title} Templates</span>
            <MaterialIcon name="arrow_forward" className="text-body-md text-champagne-gold" />
          </button>
        </div>
      </footer>
    </div>
  );
};
