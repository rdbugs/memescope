'use client';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 text-center">
      <h2 className="text-2xl font-bold text-slate-100">Unable to load meme pairs</h2>
      <p className="mt-3 text-slate-400">Dexscreener may be rate-limiting or temporarily unavailable.</p>
      <button
        onClick={reset}
        className="mt-6 rounded-md bg-cyan-500 px-4 py-2 font-medium text-slate-950 hover:bg-cyan-400"
      >
        Retry
      </button>
    </main>
  );
}
