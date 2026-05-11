export function TableSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="flex gap-2">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div key={idx} className="h-8 w-24 rounded-md bg-slate-800" />
        ))}
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="mb-3 h-6 w-full rounded bg-slate-800 last:mb-0" />
        ))}
      </div>
    </div>
  );
}
