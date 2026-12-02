// A step-by-step flow: vertical on phones, horizontal from md up.
export default function Diagram({ title, steps }) {
  return (
    <figure className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <figcaption className="eyebrow mb-5">{title}</figcaption>
      <ol className="flex flex-col gap-3 md:flex-row md:items-stretch md:gap-0">
        {steps.map((s, i) => (
          <li key={s.name} className="flex flex-col md:flex-1 md:flex-row md:items-center">
            <div className="flex-1 rounded-xl border border-line bg-paper p-3.5">
              <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-1 text-sm font-semibold leading-snug">{s.name}</p>
              <p className="mt-1 text-xs leading-snug text-muted">{s.detail}</p>
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden className="mx-auto my-1 text-muted md:mx-1.5 md:my-0">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
