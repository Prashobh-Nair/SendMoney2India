import React from 'react';
import { HeroComparisonWidget } from '../components/home/HeroComparisonWidget';
import { ResultsTable } from '../components/home/ResultsTable';
import { TrustBar } from '../components/home/TrustBar';
import { BestProvidersGrid } from '../components/home/BestProvidersGrid';
import { ActiveOffersSection } from '../components/home/ActiveOffersSection';
import { HeadToHeadSection } from '../components/home/HeadToHeadSection';
import { CorridorsSection } from '../components/home/CorridorsSection';
import { GuidesSection } from '../components/home/GuidesSection';
import { FAQSection } from '../components/home/FAQSection';

export const HomePage: React.FC = () => {
  return (
    <div className="relative space-y-4 overflow-hidden animate-fade-up">
      {/* Background Ambient Green Gradient Glow Effects for Light & Dark Theme */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-emerald-400/20 via-teal-400/15 to-transparent dark:from-emerald-500/20 dark:via-teal-500/15 dark:to-transparent blur-[140px] pointer-events-none rounded-full z-0 animate-pulse-glow" />
      <div className="absolute top-[30%] right-0 translate-x-1/3 w-[700px] h-[600px] bg-gradient-to-br from-emerald-500/15 via-green-400/15 to-transparent dark:from-emerald-600/20 dark:via-teal-500/15 dark:to-transparent blur-[160px] pointer-events-none rounded-full z-0" />
      <div className="absolute top-[65%] left-10 w-[750px] h-[500px] bg-gradient-to-tr from-emerald-400/15 via-teal-300/10 to-transparent dark:from-emerald-500/15 dark:via-teal-600/10 dark:to-transparent blur-[150px] pointer-events-none rounded-full z-0 animate-pulse-glow" />
      <div className="absolute bottom-10 right-1/4 w-[850px] h-[450px] bg-gradient-to-bl from-emerald-500/20 via-green-500/10 to-transparent dark:from-emerald-500/20 dark:via-teal-400/10 dark:to-transparent blur-[160px] pointer-events-none rounded-full z-0" />

      {/* Main Content Sections */}
      <div className="relative z-10 space-y-4">
        <HeroComparisonWidget />
        <ResultsTable />
        <TrustBar />
        <BestProvidersGrid />
        <ActiveOffersSection />
        <HeadToHeadSection />
        <CorridorsSection />
        <GuidesSection />
        <FAQSection />
      </div>
    </div>
  );
};
