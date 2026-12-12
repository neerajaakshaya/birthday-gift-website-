import React from 'react';
import { JourneyStepper } from '../components/JourneyStepper';
import { MaterialIcon } from '../components/MaterialIcon';
import { OccasionArtwork } from '../components/OccasionArtwork';
import { PublicFooter } from '../components/PublicFooter';
import { PublicHeader } from '../components/PublicHeader';
import { AppRoute, useEverafter } from '../context/EverafterContext';
import {
  ALL_OCCASIONS,
  OCCASION_META,
  OccasionId,
  TEMPLATES_CATALOG,
  TemplateItem,
} from '../data/everafterData';

export const ExploreOccasionsPage: React.FC = () => {
  const { exploreFilter, setExploreFilter, selectOccasionForStudio, updateActiveGift, navigate } =
    useEverafter();

  const visibleOccasions = ALL_OCCASIONS.filter(
    (id) => exploreFilter === 'all' || id === exploreFilter
  );

  const visibleTemplates = TEMPLATES_CATALOG.filter(
    (t) => exploreFilter === 'all' || t.occasion === exploreFilter
  ).slice(0, exploreFilter === 'all' ? 9 : 6);

  const handleSelectOccasion = (occ: OccasionId) => {
    selectOccasionForStudio(occ);
    navigate('/experiences');
  };

  const handleUseTemplate = (tpl: TemplateItem) => {
    selectOccasionForStudio(tpl.occasion, tpl.mode);
    updateActiveGift({
      templateId: tpl.id,
      templateName: tpl.name,
      theme: tpl.theme,
      mode: tpl.mode,
      animationStyle: tpl.animationStyle,
    });
    navigate('/studio/advanced');
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-warm-ivory via-soft-lavender/40 to-warm-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/3 w-96 h-96 rounded-full bg-blush-pink/55 blur-3xl -translate-y-1/3"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-72 right-1/4 w-96 h-96 rounded-full bg-soft-lavender/75 blur-3xl"
      />

      <PublicHeader activeNav="explore" ctaTarget="/experiences" />

      <main id="occasions-top" className="flex flex-col gap-16 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-6 w-full">
          <JourneyStepper currentStep={1} />
        </div>

        {/* PAGE HEADER & FILTER SECTION */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center text-center gap-7">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest/80 backdrop-blur-md border border-champagne-gold/40 shadow-sm">
            <MaterialIcon name="auto_awesome" filled className="text-champagne-gold text-body-md" />
            <span className="font-label text-label-md text-light-primary">
              Step 1 · 9 Curated Occasions · Animation &amp; Interactive 3D
            </span>
          </div>

          <h1 className="font-display text-display-lg text-light-primary text-balance max-w-4xl">
            What Are We Celebrating Today?
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-2xl">
            Every occasion on EVERAFTER features its own original designs across both 2D Animation Experiences and Interactive 3D Scenes.
          </p>

          {/* Filter Bar for All 9 Occasions */}
          <div
            role="tablist"
            aria-label="Filter occasions"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 p-2 rounded-3xl bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/60 shadow-sm max-w-5xl"
          >
            <button
              type="button"
              onClick={() => setExploreFilter('all')}
              aria-pressed={exploreFilter === 'all'}
              className={`px-4 py-2 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                exploreFilter === 'all'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-transparent text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              All 9 Occasions
            </button>
            {ALL_OCCASIONS.map((id) => {
              const active = exploreFilter === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setExploreFilter(id)}
                  aria-pressed={active}
                  className={`px-4 py-2 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-transparent text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {OCCASION_META[id].title}
                </button>
              );
            })}
          </div>
        </section>

        {/* ALL 9 BESPOKE OCCASION CARDS */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {visibleOccasions.map((occId) => {
              const meta = OCCASION_META[occId];
              const tplCount = TEMPLATES_CATALOG.filter((t) => t.occasion === occId).length;
              return (
                <article
                  key={meta.id}
                  className={`group h-full rounded-2xl border p-7 shadow-xl flex flex-col justify-between gap-6 transition-transform duration-card-lift ease-card-lift hover:-translate-y-1.5 ${meta.cardBgClass}`}
                >
                  <div className="flex flex-col gap-5">
                    <div className="w-full h-56 rounded-xl overflow-hidden shadow-md">
                      <OccasionArtwork
                        occasion={meta.id}
                        image={meta.heroImage}
                        title={`${meta.title} interactive keepsake`}
                        className="w-full h-56"
                      />
                    </div>

                    <header className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-3">
                        <h2
                          className={`font-headline text-headline-lg ${
                            meta.isDark ? 'text-warm-ivory' : 'text-light-primary'
                          }`}
                        >
                          {meta.title}
                        </h2>
                        <span
                          className={`px-3 py-1 rounded-full border font-label text-label-sm whitespace-nowrap ${meta.badgeClass}`}
                        >
                          {tplCount} Designs
                        </span>
                      </div>
                      <p
                        className={`font-body text-body-md text-pretty ${
                          meta.isDark ? 'text-champagne-tint/90' : 'text-light-on-surface-variant'
                        }`}
                      >
                        {meta.description}
                      </p>
                    </header>

                    {/* Highlighted Capabilities for Both Modes */}
                    <div
                      className={`rounded-xl p-3.5 flex flex-col gap-2 text-body-sm border ${
                        meta.isDark
                          ? 'bg-black/25 border-champagne-gold/25 text-champagne-tint'
                          : 'bg-white/75 border-light-outline-variant/45 text-light-on-surface-variant'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <MaterialIcon
                          name="auto_stories"
                          className={`text-body-md shrink-0 mt-0.5 ${
                            meta.isDark ? 'text-champagne-gold' : 'text-light-secondary'
                          }`}
                        />
                        <span>
                          <strong>Animation:</strong> {meta.animationHighlights}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MaterialIcon
                          name="view_in_ar"
                          className={`text-body-md shrink-0 mt-0.5 ${
                            meta.isDark ? 'text-champagne-gold' : 'text-light-primary'
                          }`}
                        />
                        <span>
                          <strong>3D Scene:</strong> {meta.threeDHighlights}
                        </span>
                      </div>
                    </div>
                  </div>

                  <footer className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleSelectOccasion(meta.id)}
                      className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-label text-label-sm shadow-sm transition-transform duration-state-change group-hover:translate-x-0.5 whitespace-nowrap ${meta.ctaClass}`}
                    >
                      <span>Select &amp; Choose Mode</span>
                      <MaterialIcon name="arrow_forward" className="text-body-sm" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(`/experience/${meta.id}` as AppRoute)}
                      className={`px-4 py-3 rounded-full border font-label text-label-sm transition-colors whitespace-nowrap ${
                        meta.isDark
                          ? 'bg-warm-ivory/10 border-champagne-gold/35 text-warm-ivory hover:bg-warm-ivory/20'
                          : 'bg-light-surface-container-lowest/90 border-light-outline-variant text-light-primary hover:bg-soft-lavender'
                      }`}
                    >
                      Live Demo
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </section>

        {/* FEATURED TEMPLATES ACROSS ALL 9 OCCASIONS */}
        <section
          id="featured-templates"
          className="max-w-7xl mx-auto px-6 lg:px-8 w-full flex flex-col gap-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-display text-display-md text-light-primary text-balance">
                Featured Animation &amp; 3D Templates
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Handcrafted occasion-specific designs ready to personalise with photographs, letters, and music.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/templates')}
              className="font-label text-label-md text-light-primary hover:text-light-secondary underline whitespace-nowrap"
            >
              View Full Template Collection ({TEMPLATES_CATALOG.length})
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {visibleTemplates.map((tpl) => {
              const meta = OCCASION_META[tpl.occasion];
              return (
                <article
                  key={tpl.id}
                  className="group h-full rounded-2xl bg-light-surface-container-lowest/90 backdrop-blur-md border border-light-outline-variant/60 p-5 shadow-md flex flex-col justify-between gap-5 transition-transform duration-card-lift ease-card-lift hover:-translate-y-1"
                >
                  <div className="flex flex-col gap-4">
                    <div className="w-full h-48 rounded-xl overflow-hidden">
                      <OccasionArtwork
                        occasion={tpl.occasion}
                        mode={tpl.mode}
                        image={tpl.image}
                        title={tpl.name}
                        className="w-full h-48"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="px-3 py-1 rounded-full bg-soft-lavender text-light-primary font-label text-label-sm">
                        {meta.title}
                      </span>
                      <span className="font-label text-label-sm text-light-secondary">
                        {tpl.categoryLabel}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-headline text-headline-sm text-light-primary">{tpl.name}</h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                        {tpl.description}
                      </p>
                    </div>
                  </div>
                  <footer className="pt-2 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleUseTemplate(tpl)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors whitespace-nowrap"
                    >
                      <span>Use Template</span>
                      <MaterialIcon name="auto_awesome" className="text-body-sm text-champagne-gold" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        selectOccasionForStudio(tpl.occasion, tpl.mode);
                        updateActiveGift({
                          templateId: tpl.id,
                          templateName: tpl.name,
                          theme: tpl.theme,
                          mode: tpl.mode,
                        });
                        navigate('/preview/free');
                      }}
                      className="px-4 py-2.5 rounded-full bg-warm-ivory border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-soft-lavender transition-colors whitespace-nowrap"
                    >
                      Preview
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};
