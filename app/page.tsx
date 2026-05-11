import { Suspense } from 'react';
import { getLatestMemePairs } from '@/lib/dexscreener';
import { PairsTable } from '@/app/components/pairs-table';
import { TableSkeleton } from '@/app/components/table-skeleton';

async function DashboardContent() {
  const pairs = await getLatestMemePairs();

  return <PairsTable pairs={pairs} />;
}

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-100">MemeScope</h1>
        <p className="mt-2 text-slate-400">Track newly launched meme coin pairs from Dexscreener.</p>
      </div>
      <Suspense fallback={<TableSkeleton />}>
        <DashboardContent />
      </Suspense>
    </main>
  );
}
