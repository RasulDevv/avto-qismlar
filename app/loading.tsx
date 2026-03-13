export default function Loading() {
  return <div className="mx-auto max-w-7xl px-4 py-20"><div className="h-10 w-64 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" /><div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-80 animate-pulse rounded-2xl bg-zinc-200 dark:bg-zinc-800" />)}</div></div>;
}
