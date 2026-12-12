import React from 'react';
import { useEverafter } from '../context/EverafterContext';
import { CreationMode, DEFAULT_ACTIVE_GIFT, getTemplatesForOccasionAndMode, GiftDraft, OCCASION_META, OccasionId } from '../data/everafterData';
import { AnimationGiftExperience } from './AnimationGiftExperience';
import { MaterialIcon } from './MaterialIcon';
import { ThreeDGiftExperience } from './ThreeDGiftExperience';

export type ExperienceDemoTab = 'editorial' | 'animation' | '3d';

interface ExperienceModeBarProps {
  occasion: OccasionId;
  activeTab: ExperienceDemoTab;
  onChangeTab: (tab: ExperienceDemoTab) => void;
  darkSurface?: boolean;
}

export const ExperienceModeBar: React.FC<ExperienceModeBarProps> = ({
  occasion,
  activeTab,
  onChangeTab,
  darkSurface = false,
}) => {
  const { selectOccasionForStudio, navigate } = useEverafter();
  const meta = OCCASION_META[occasion];

  const handleUseOccasion = () => {
    const mode: CreationMode = activeTab === 'animation' ? 'animation' : '3d';
    selectOccasionForStudio(occasion, mode);
    navigate('/experiences');
  };

  return (
    <div
      className={`border-b px-4 sm:px-6 py-3 ${
        darkSurface
          ? 'bg-black/25 border-champagne-gold/25 text-warm-ivory'
          : 'bg-light-surface-container-lowest/70 border-light-outline-variant/40 text-light-primary'
      }`}
    >
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`font-label text-label-sm mr-2 ${
              darkSurface ? 'text-champagne-tint' : 'text-light-secondary'
            }`}
          >
            {meta.title} Mode:
          </span>
          {(
            [
              { id: 'editorial', label: 'Signature Story', icon: 'menu_book' },
              { id: 'animation', label: 'Animation Card', icon: 'auto_stories' },
              { id: '3d', label: 'Interactive 3D', icon: 'view_in_ar' },
            ] as { id: ExperienceDemoTab; label: string; icon: string }[]
          ).map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeTab(t.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                  active
                    ? darkSurface
                      ? 'bg-champagne-gold text-light-on-background shadow-sm'
                      : 'bg-light-primary text-light-on-primary shadow-sm'
                    : darkSurface
                      ? 'bg-white/10 text-warm-ivory hover:bg-white/20'
                      : 'bg-warm-ivory border border-light-outline-variant text-light-primary hover:bg-soft-lavender'
                }`}
              >
                <MaterialIcon name={t.icon} className="text-body-sm" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleUseOccasion}
          className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
            darkSurface
              ? 'bg-warm-ivory text-light-primary hover:bg-blush-pink'
              : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
          }`}
        >
          <span>Create {meta.title} Gift</span>
          <MaterialIcon name="arrow_forward" className="text-body-sm" />
        </button>
      </div>
    </div>
  );
};

export const OccasionEmbeddedModeView: React.FC<{
  occasion: OccasionId;
  mode: CreationMode;
}> = ({ occasion, mode }) => {
  const { activeGift, musicPlaying, toggleMusicPlayback } = useEverafter();
  const meta = OCCASION_META[occasion];
  const tpl = getTemplatesForOccasionAndMode(occasion, mode)[0];

  const gift: GiftDraft =
    activeGift.status === 'published' && activeGift.occasion === occasion
      ? { ...activeGift, mode }
      : {
          ...DEFAULT_ACTIVE_GIFT,
          id: `embed-${occasion}-${mode}`,
          occasion,
          mode,
          templateId: tpl?.id,
          templateName: tpl?.name || meta.tagline,
          greetingHeadline: meta.defaultGreeting(
            occasion === 'birthday'
              ? 'Claire'
              : occasion === 'anniversary'
                ? 'Elena'
                : occasion === 'christmas'
                  ? 'Lucas'
                  : 'Aria'
          ),
          letterBody: meta.defaultLetter,
          extraMessage: meta.defaultExtra,
          surpriseTitle: meta.defaultSurpriseTitle,
          surpriseSubtitle: meta.defaultSurpriseSubtitle,
          milestones: meta.defaultMilestones,
          theme: meta.theme,
          animationStyle: tpl?.animationStyle || meta.defaultAnimationStyle,
          song: meta.defaultSong,
        };

  const content =
    mode === '3d' ? (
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
    );

  if (occasion === 'birthday') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8">
        {content}
      </div>
    );
  }

  return content;
};
