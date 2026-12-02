// A typographic cover for projects shown without a screenshot.
export default function Cover({ name, tag, results }) {
  const [big, small] = results[0];
  return (
    <div className="relative overflow-hidden rounded-2xl border border-rule bg-[#1d1c19] p-6 text-[#f6f4ef] sm:p-8">
      <p className="font-mono text-[11px] tracking-[0.14em] uppercase opacity-70">{tag}</p>
      <p className="mt-10 font-serif text-5xl font-semibold tracking-tight sm:text-7xl">{name}</p>
      <p className="mt-6 flex items-baseline gap-3">
        <span className="font-serif text-3xl font-semibold text-[#f48a52]">{big}</span>
        <span className="text-sm opacity-75">{small}</span>
      </p>
      <span aria-hidden="true" className="absolute -right-10 -top-10 size-48 rounded-full border border-current opacity-15" />
      <span aria-hidden="true" className="absolute -right-2 -top-2 size-28 rounded-full border border-current opacity-15" />
    </div>
  );
}
