import { AppShell } from '@/components/AppShell';
import { LiquidityManager } from '@/components/LiquidityManager';

export default function LiquidityPage() {
  return (
    <AppShell variant="dashboard">
      <LiquidityManager />
    </AppShell>
  );
}
