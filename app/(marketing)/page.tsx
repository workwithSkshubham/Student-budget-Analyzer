import React from 'react';
import { HeroSection } from '@/components/marketing/HeroSection';
import { InteractiveTicker } from '@/components/marketing/InteractiveTicker';
import { InteractiveFeatureGallery } from '@/components/marketing/InteractiveFeatureGallery';
import { BenefitsSection } from '@/components/marketing/BenefitsSection';
import { HowItWorksSection } from '@/components/marketing/HowItWorksSection';
import { DashboardPreviewSection } from '@/components/marketing/DashboardPreviewSection';
import { AiAssistantSection } from '@/components/marketing/AiAssistantSection';
import { FinalCtaSection } from '@/components/marketing/FinalCtaSection';

export default function HomePage() {
  return (
    <div className="flex flex-col bg-[var(--color-background)] text-[var(--color-text)]">
      <HeroSection />
      <InteractiveTicker />
      <InteractiveFeatureGallery />
      <BenefitsSection />
      <HowItWorksSection />
      <DashboardPreviewSection />
      <AiAssistantSection />
      <FinalCtaSection />
    </div>
  );
}
