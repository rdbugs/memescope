import { getLatestMemePairs } from '@/lib/dexscreener';
import { buildDashboardPairs } from '@/lib/dashboard';
import { LayoutShell } from '@/app/components/dashboard/layout-shell';
import { StatsCards } from '@/app/components/dashboard/stats-cards';
import { PairsBoard } from '@/app/components/dashboard/pairs-board';
import { InsightPanels } from '@/app/components/dashboard/insight-panels';

export default async function HomePage() {
  const rawPairs = await getLatestMemePairs();
  const pairs = buildDashboardPairs(rawPairs);

  return (
    <LayoutShell>
      <StatsCards />
      <PairsBoard pairs={pairs} />
      <InsightPanels />
    </LayoutShell>
  );
}
