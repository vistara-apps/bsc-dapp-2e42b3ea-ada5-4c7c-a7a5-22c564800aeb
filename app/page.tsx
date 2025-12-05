import { AppShell } from '@/components/AppShell';
import { HeroSection } from '@/components/HeroSection';
import { FeaturesGrid } from '@/components/FeaturesGrid';
import { StatsSection } from '@/components/StatsSection';

export default function HomePage() {
  return (
    <AppShell>
      <HeroSection />
      <StatsSection />
      <FeaturesGrid />
    </AppShell>
  );
}
