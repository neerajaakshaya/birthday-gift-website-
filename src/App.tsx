/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { EverafterProvider, useEverafter } from './context/EverafterContext';
import { AdvancedStudioPage } from './pages/AdvancedStudioPage';
import { AnniversaryExperiencePage } from './pages/AnniversaryExperiencePage';
import { BirthdayExperiencePage } from './pages/BirthdayExperiencePage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ChristmasExperiencePage } from './pages/ChristmasExperiencePage';
import { DashboardPage } from './pages/DashboardPage';
import { ExperienceSelectionPage } from './pages/ExperienceSelectionPage';
import { ExploreOccasionsPage } from './pages/ExploreOccasionsPage';
import { FinalGiftPreviewPage } from './pages/FinalGiftPreviewPage';
import { FreeGiftPreviewPage } from './pages/FreeGiftPreviewPage';
import { GiftStudioPage } from './pages/GiftStudioPage';
import { HomePage } from './pages/HomePage';
import { LiveGiftPage } from './pages/LiveGiftPage';
import { NewYearExperiencePage } from './pages/NewYearExperiencePage';
import { OccasionShowcasePage } from './pages/OccasionShowcasePage';
import { PublishedPage } from './pages/PublishedPage';
import { TemplateCollectionPage } from './pages/TemplateCollectionPage';

function EverafterRouter() {
  const { route } = useEverafter();

  switch (route) {
    case '/':
      return <HomePage />;
    case '/explore':
      return <ExploreOccasionsPage />;
    case '/experiences':
      return <ExperienceSelectionPage />;
    case '/templates':
      return <TemplateCollectionPage />;
    case '/experience/birthday':
      return <BirthdayExperiencePage />;
    case '/experience/christmas':
      return <ChristmasExperiencePage />;
    case '/experience/newyear':
      return <NewYearExperiencePage />;
    case '/experience/anniversary':
      return <AnniversaryExperiencePage />;
    case '/experience/love':
      return <OccasionShowcasePage occasion="love" />;
    case '/experience/friendship':
      return <OccasionShowcasePage occasion="friendship" />;
    case '/experience/graduation':
      return <OccasionShowcasePage occasion="graduation" />;
    case '/experience/thankyou':
      return <OccasionShowcasePage occasion="thankyou" />;
    case '/experience/justbecause':
      return <OccasionShowcasePage occasion="justbecause" />;
    case '/studio':
      return <GiftStudioPage />;
    case '/studio/advanced':
      return <AdvancedStudioPage />;
    case '/preview/free':
      return <FreeGiftPreviewPage />;
    case '/preview/final':
      return <FinalGiftPreviewPage />;
    case '/checkout':
      return <CheckoutPage />;
    case '/published':
      return <PublishedPage />;
    case '/dashboard':
      return <DashboardPage />;
    case '/gift':
      return <LiveGiftPage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <EverafterProvider>
      <EverafterRouter />
    </EverafterProvider>
  );
}
