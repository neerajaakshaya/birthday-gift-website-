import React, { useMemo, useState } from 'react';
import { JourneyStepper } from '../components/JourneyStepper';
import { MaterialIcon } from '../components/MaterialIcon';
import { OccasionArtwork } from '../components/OccasionArtwork';
import { PublicFooter } from '../components/PublicFooter';
import { PublicHeader } from '../components/PublicHeader';
import { useEverafter } from '../context/EverafterContext';
import {
  ALL_OCCASIONS,
  CreationMode,
  getTemplatesForOccasionAndMode,
  OCCASION_META,
  TemplateItem,
} from '../data/everafterData';

const CATEGORIES = [
  { id: 'all', label: 'All Styles' },
  { id: 'interactive', label: 'Interactive' },
  { id: 'luxury', label: 'Luxury' },
  { id: 'romantic', label: 'Romantic' },
  { id: 'cinematic', label: 'Cinematic' },
  { id: 'elegant', label: 'Elegant' },
  { id: 'cute', label: 'Cute & Playful' },
  { id: 'minimalist', label: 'Minimalist' },
] as const;

export const TemplateCollectionPage: React.FC = () => {
  const {
    activeGift,
    updateActiveGift,
    selectOccasionForStudio,
    selectCreationMode,
    navigate,
  } = useEverafter();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showBothModes, setShowBothModes] = useState(false);
  const [sortBy, setSortBy] = useState<'recommended' | 'popular' | 'newest'>('recommended');

  const meta = OCCASION_META[activeGift.occasion] || OCCASION_META.birthday;
  const activeMode: CreationMode = activeGift.mode || '3d';

  const occasionTemplates = useMemo(() => {
    const pool = getTemplatesForOccasionAndMode(
      activeGift.occasion,
      showBothModes ? undefined : activeMode
    );
    const base =
      selectedCategory === 'all'
        ? [...pool]
        : pool.filter((t) => t.category === selectedCategory);

    if (sortBy === 'popular') {
      base.sort((a, b) => b.popularity - a.popularity);
    } else if (sortBy === 'newest') {
      base.sort((a, b) => a.newestOrder - b.newestOrder);
    }
    return base;
  }, [activeGift.occasion, activeMode, selectedCategory, showBothModes, sortBy]);

  const spotlightTemplate =
    getTemplatesForOccasionAndMode(activeGift.occasion, activeMode)[0] || occasionTemplates[0];

  const applyTemplateToDraft = (tpl: TemplateItem) => {
    updateActiveGift({
      occasion: tpl.occasion,
      mode: tpl.mode,
      templateId: tpl.id,
      templateName: tpl.name,
      theme: tpl.theme,
      animationStyle: tpl.animationStyle,
    });
  };

  const handleSelectTemplate = (tpl: TemplateItem) => {
    applyTemplateToDraft(tpl);
    navigate('/studio/advanced');
  };

  const handlePreviewTemplate = (tpl: TemplateItem) => {
    applyTemplateToDraft(tpl);
    navigate('/preview/free');
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-warm-ivory via-soft-lavender/45 to-blush-pink/30">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/3 w-96 h-96 rounded-full bg-blush-pink/55 blur-3xl -translate-y-1/3"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-72 right-1/4 w-96 h-96 rounded-full bg-soft-lavender/75 blur-3xl"
      />

      <PublicHeader activeNav="explore" ctaTarget="/studio/advanced" />

      <main className="max-w-7xl mx-auto px-6 lg:px-8 pt-6 pb-20 flex flex-col gap-10">
        <JourneyStepper currentStep={3} />

        {/* HEADER & CONTEXT */}
        <section className="flex flex-col items-center text-center gap-5 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-champagne-gold/40 shadow-sm">
            <span className="font-label text-label-sm text-light-secondary">
              Occasion: {meta.title}
            </span>
            <span className="text-light-outline-variant" aria-hidden="true">
              ·
            </span>
            <span className="font-label text-label-sm text-light-primary">
              Mode: {activeMode === '3d' ? 'Interactive 3D' : 'Animation Experience'}
            </span>
          </div>

          <h1 className="font-display text-display-lg text-light-primary text-balance">
            Original {meta.title} Designs.
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-2xl">
            Every template below is uniquely designed for <strong>{meta.title}</strong> and your chosen creation mode—never a generic birthday reuse.
          </p>

          {/* OCCASION & MODE CONTROLS */}
          <div className="flex flex-col items-center gap-3 w-full">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {ALL_OCCASIONS.map((occId) => {
                const active = activeGift.occasion === occId;
                return (
                  <button
                    key={occId}
                    type="button"
                    onClick={() => {
                      selectOccasionForStudio(occId, activeMode);
                      setSelectedCategory('all');
                    }}
                    className={`px-3.5 py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'bg-light-surface-container-lowest/85 border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    {OCCASION_META[occId].title}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/60 shadow-sm">
              <button
                type="button"
                onClick={() => {
                  setShowBothModes(false);
                  selectCreationMode('animation');
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                  !showBothModes && activeMode === 'animation'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-primary hover:bg-soft-lavender'
                }`}
              >
                <MaterialIcon name="auto_stories" className="text-body-sm" />
                <span>Animation Templates</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowBothModes(false);
                  selectCreationMode('3d');
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                  !showBothModes && activeMode === '3d'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-primary hover:bg-soft-lavender'
                }`}
              >
                <MaterialIcon name="view_in_ar" className="text-body-sm" />
                <span>Interactive 3D Templates</span>
              </button>
              <button
                type="button"
                onClick={() => setShowBothModes(true)}
                className={`px-4 py-2 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                  showBothModes
                    ? 'bg-champagne-gold text-light-on-background'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                Show All {meta.title} (2D + 3D)
              </button>
            </div>
          </div>
        </section>

        {/* FILTERS & SORTING BAR */}
        <section
          aria-label="Filter and Sort Templates"
          className="rounded-2xl bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant/60 p-4 shadow-sm flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-warm-ivory border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="sort-select" className="font-label text-label-sm text-light-on-surface-variant">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'recommended' | 'popular' | 'newest')}
              className="rounded-full bg-warm-ivory border border-light-outline-variant px-4 py-1.5 font-label text-label-sm text-light-primary"
            >
              <option value="recommended">Recommended</option>
              <option value="popular">Most Popular</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </section>

        {/* FEATURED DESIGN SPOTLIGHT FOR SELECTED OCCASION & MODE */}
        {spotlightTemplate && (
          <section className="rounded-2xl bg-gradient-to-br from-blush-pink/75 via-soft-lavender/80 to-champagne-tint/70 border border-champagne-gold/45 p-7 md:p-8 shadow-xl grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
            <div className="lg:col-span-6">
              <div className="rounded-xl bg-light-surface-container-lowest/90 p-2 shadow-lg border border-light-surface-bright">
                <div className="px-3 py-1.5 flex items-center gap-1.5 border-b border-light-outline-variant/30">
                  <span className="w-2 h-2 rounded-full bg-rose-pink" />
                  <span className="w-2 h-2 rounded-full bg-champagne-gold" />
                  <span className="w-2 h-2 rounded-full bg-soft-lavender" />
                  <span className="font-mono text-label-sm text-light-on-surface-variant ml-2 truncate">
                    everafter.gift/{spotlightTemplate.domain}
                  </span>
                </div>
                <OccasionArtwork
                  occasion={spotlightTemplate.occasion}
                  mode={spotlightTemplate.mode}
                  image={spotlightTemplate.image}
                  title={spotlightTemplate.name}
                  className="w-full h-64 rounded-b-lg"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-start gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1 rounded-full bg-champagne-gold text-light-on-background font-label text-label-sm">
                  Signature {meta.title} Design
                </span>
                <span className="px-3.5 py-1 rounded-full bg-light-surface-container-lowest/85 text-light-secondary font-label text-label-sm">
                  {spotlightTemplate.badge}
                </span>
              </div>
              <h2 className="font-display text-display-md text-light-primary text-balance">
                {spotlightTemplate.name}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                {spotlightTemplate.description}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handlePreviewTemplate(spotlightTemplate)}
                  className="px-6 py-3 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-soft-lavender transition-colors whitespace-nowrap"
                >
                  Preview Live Experience
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTemplate(spotlightTemplate)}
                  className="px-7 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-md hover:bg-light-primary-container transition-colors whitespace-nowrap"
                >
                  Select &amp; Personalise
                </button>
              </div>
            </div>
          </section>
        )}

        {/* MATCHING TEMPLATES GRID */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-headline text-headline-lg text-light-primary">
              {meta.title} {showBothModes ? 'Animation & 3D' : activeMode === '3d' ? 'Interactive 3D' : 'Animation'} Templates
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant">
              {occasionTemplates.length} Curated Design{occasionTemplates.length === 1 ? '' : 's'}
            </span>
          </div>

          {occasionTemplates.length === 0 ? (
            <div className="rounded-2xl bg-light-surface-container-lowest/85 border border-light-outline-variant/60 p-10 text-center flex flex-col items-center gap-3">
              <p className="font-body text-body-lg text-light-on-surface-variant">
                No templates matched the "{selectedCategory}" filter in this mode.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
              >
                Show All {meta.title} Styles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {occasionTemplates.map((tpl) => {
                const isSelected = activeGift.templateId === tpl.id;
                return (
                  <article
                    key={tpl.id}
                    className={`group h-full rounded-2xl bg-light-surface-container-lowest/90 backdrop-blur-md p-6 shadow-md flex flex-col justify-between gap-5 transition-transform duration-card-lift hover:-translate-y-1 ${
                      isSelected
                        ? 'border-2 border-light-primary ring-4 ring-champagne-gold/25'
                        : 'border border-light-outline-variant/60'
                    }`}
                  >
                    <div className="flex flex-col gap-4">
                      <div className="rounded-xl overflow-hidden border border-light-outline-variant/40 bg-blush-pink/20">
                        <div className="px-3 py-1.5 bg-warm-ivory/90 border-b border-light-outline-variant/30 flex items-center justify-between gap-2">
                          <span className="font-mono text-label-sm text-light-on-surface-variant truncate">
                            {tpl.slug}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-champagne-tint text-light-on-tertiary-container font-label text-label-sm shrink-0">
                            {tpl.badge}
                          </span>
                        </div>
                        <OccasionArtwork
                          occasion={tpl.occasion}
                          mode={tpl.mode}
                          image={tpl.image}
                          title={tpl.name}
                          className="w-full h-56"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-headline text-headline-md text-light-primary">{tpl.name}</h3>
                        <span className="px-3 py-1 rounded-full bg-soft-lavender text-light-primary font-label text-label-sm shrink-0">
                          {tpl.categoryLabel}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {tpl.description}
                      </p>
                    </div>

                    <footer className="flex items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => handlePreviewTemplate(tpl)}
                        className="px-5 py-2.5 rounded-full bg-warm-ivory border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-soft-lavender transition-colors whitespace-nowrap"
                      >
                        Preview Template
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectTemplate(tpl)}
                        className="flex-1 text-center px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors whitespace-nowrap"
                      >
                        Select &amp; Personalise
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};
