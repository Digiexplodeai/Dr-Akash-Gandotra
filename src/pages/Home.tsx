import React, { Suspense, lazy } from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { CredentialsStrip } from '../components/home/CredentialsStrip';
import { SpecialtyBentoGrid } from '../components/home/SpecialtyBentoGrid';
import { DoctorProfileSection } from '../components/home/DoctorProfileSection';
import { EndoscopyShowcase } from '../components/home/EndoscopyShowcase';
import { WhyChoosePractice } from '../components/home/WhyChoosePractice';
import { HealthInsightsCompact } from '../components/home/HealthInsightsCompact';
import { ClinicStatusWidget } from '../components/home/ClinicStatusWidget';

// Lazy-load interactive anatomy experience below the fold for optimal Core Web Vitals
const LazyInteractiveAnatomy = lazy(() =>
  import('../components/home/InteractiveAnatomy').then((m) => ({
    default: m.InteractiveAnatomy,
  }))
);

interface HomeProps {
  onNavigate: (path: string) => void;
}

/**
 * Phase 9 Complete 10-Section Homepage Architecture:
 * 1. HeroSection (Dark #071D25 keynote stage + unmodified portrait + 0–1400ms GSAP timeline)
 * 2. CredentialsStrip (Porcelain White verified PGIMER & Livasa strip)
 * 3. SpecialtyBentoGrid (Asymmetrical 12-col interactive bento grid + expansion drawer)
 * 4. DoctorProfileSection (Original portrait frame + expandable bio)
 * 5. InteractiveAnatomy (Dark #071D25 digestive atlas + 7 organ pins, lazy-loaded)
 * 6. EndoscopyShowcase (Porcelain White optics launch showcase + new macro visual)
 * 7. WhyChoosePractice (Deep Emerald interactive 4-stage patient journey)
 * 8. HealthInsightsCompact (Porcelain White editorial bento journal + video modal)
 * 9. ClinicStatusWidget (Deep Emerald split + Porcelain White Firestore booking card)
 * 10. PremiumFooter (Midnight Navy compact footer rendered in App shell)
 */
export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="w-full overflow-x-clip">
      <HeroSection onNavigate={onNavigate} />
      <CredentialsStrip />
      <SpecialtyBentoGrid onNavigate={onNavigate} />
      <DoctorProfileSection onNavigate={onNavigate} />
      <Suspense fallback={<div className="h-[520px] bg-[#071D25]" aria-hidden="true" />}>
        <LazyInteractiveAnatomy onNavigate={onNavigate} />
      </Suspense>
      <EndoscopyShowcase onNavigate={onNavigate} />
      <WhyChoosePractice />
      <HealthInsightsCompact onNavigate={onNavigate} />
      <ClinicStatusWidget onNavigate={onNavigate} />
    </div>
  );
};
