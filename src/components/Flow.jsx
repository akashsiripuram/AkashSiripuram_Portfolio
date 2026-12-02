// Numbered steps: a swipeable row on phones, a 2-column grid on tablets and in
// narrow columns, and a single row with arrows on wide screens.
export default function Flow({ label, steps }) {
  return (
    <figure className="rounded-2xl border border-rule bg-card p-4 sm:p-6">
      <figcaption className="label mb-4 flex justify-between gap-3">
        {label}
        <span className="whitespace-nowrap sm:hidden" aria-hidden="true">swipe →</span>
      </figcaption>
      <ol className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 xl:flex xl:items-stretch xl:gap-0">
        {steps.map(([name, detail], i) => (
          <li key={name} className="flex w-[11.5rem] shrink-0 snap-start sm:w-auto xl:flex-1 xl:items-center">
            <div className="flex-1 rounded-xl border border-rule bg-bg px-3.5 py-3 sm:flex sm:items-baseline sm:gap-3 xl:block">
              <span className="font-mono text-[11px] text-brand">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="mt-1 block text-sm font-semibold leading-snug sm:mt-0 xl:mt-1">{name}</span>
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
