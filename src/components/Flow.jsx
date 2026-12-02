// Numbered steps: stacked on phones and in narrow columns, a row on wide screens.
export default function Flow({ label, steps }) {
  return (
    <figure className="rounded-2xl border border-rule bg-card p-4 sm:p-6">
      <figcaption className="label mb-4">{label}</figcaption>
      <ol className="grid gap-2 sm:grid-cols-2 xl:flex xl:items-stretch xl:gap-0">
        {steps.map(([name, detail], i) => (
          <li key={name} className="flex xl:flex-1 xl:items-center">
            <div className="flex flex-1 items-baseline gap-3 rounded-xl border border-rule bg-bg px-3.5 py-3 xl:block">
              <span className="font-mono text-[11px] text-brand">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block text-sm font-semibold leading-snug xl:mt-1">{name}</span>
                <span className="block text-xs leading-snug text-soft">{detail}</span>
              </span>
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="hidden px-1.5 text-soft xl:inline">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
