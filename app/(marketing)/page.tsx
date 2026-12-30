import React from 'react';
import { BusyBoxIntro } from '@/components/marketing/BusyBoxIntro';
import { InteractiveTicker } from '@/components/marketing/InteractiveTicker';
import { HeroSection } from '@/components/marketing/HeroSection';
import { FeaturesGrid } from '@/components/marketing/FeaturesGrid';
import { FinalCtaSection } from '@/components/marketing/FinalCtaSection';

export default function HomePage() {
  return (
    <div className="flex flex-col bg-[var(--color-background)] text-[var(--color-text)]">
      <BusyBoxIntro />
      <InteractiveTicker />
      <HeroSection />
      <FeaturesGrid />
      <FinalCtaSection />
    </div>
  );
}
