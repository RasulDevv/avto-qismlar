export function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand">AutoParts</p>
        <h2 className="text-3xl font-black tracking-tight">{title}</h2>
      </div>
      {description ? <p className="max-w-xl text-sm text-zinc-500">{description}</p> : null}
    </div>
  );
}
