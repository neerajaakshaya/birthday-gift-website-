import React from 'react';
import { AppRoute, useEverafter } from '../context/EverafterContext';

const JOURNEY_STEPS: { step: number; label: string; route: AppRoute }[] = [
  { step: 1, label: 'Occasion', route: '/explore' },
  { step: 2, label: 'Mode (2D / 3D)', route: '/experiences' },
  { step: 3, label: 'Templates', route: '/templates' },
  { step: 4, label: 'Details & Photos', route: '/studio/advanced' },
  { step: 5, label: 'Preview Gift', route: '/preview/final' },
  { step: 6, label: 'Checkout', route: '/checkout' },
  { step: 7, label: 'Link & QR', route: '/published' },
];

export const JourneyStepper: React.FC<{ currentStep: number }> = ({ currentStep }) => {
  const { navigate } = useEverafter();

  return (
    <nav aria-label="Gift Creation Journey" className="w-full overflow-x-auto py-2">
      <ol className="flex items-center justify-center gap-1.5 sm:gap-2 min-w-max mx-auto px-2">
        {JOURNEY_STEPS.map((item, idx) => {
          const isCurrent = item.step === currentStep;
          const isCompleted = item.step < currentStep;
          return (
            <React.Fragment key={item.step}>
              <li>
                <button
                  type="button"
                  onClick={() => navigate(item.route)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap transition-colors ${
                    isCurrent
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : isCompleted
                        ? 'bg-champagne-tint/85 text-light-primary border border-champagne-gold/50 hover:bg-champagne-tint'
                        : 'bg-light-surface-container-lowest/80 text-light-on-surface-variant border border-light-outline-variant/50 hover:text-light-primary'
                  }`}
                >
                  <span className="tabular-nums">{item.step}.</span>
                  <span>{item.label}</span>
                </button>
              </li>
              {idx < JOURNEY_STEPS.length - 1 && (
                <li aria-hidden="true" className="text-light-outline-variant text-label-sm select-none">
                  /
                </li>
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};
