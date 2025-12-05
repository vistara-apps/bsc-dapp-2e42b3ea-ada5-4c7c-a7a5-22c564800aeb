import { AppShell } from '@/components/AppShell';
import { PortfolioDashboard } from '@/components/PortfolioDashboard';

export default function DashboardPage() {
  return (
    <AppShell variant="dashboard">
      <PortfolioDashboard />
    </AppShell>
  );
}
