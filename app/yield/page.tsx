import { AppShell } from '@/components/AppShell';
import { YieldAggregator } from '@/components/YieldAggregator';

export default function YieldPage() {
  return (
    <AppShell variant="dashboard">
      <YieldAggregator />
    </AppShell>
  );
}
