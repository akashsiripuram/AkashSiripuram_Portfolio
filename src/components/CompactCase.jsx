import Icon from "./Icon.jsx";

// Short card for hackathon builds: name, result, one line, links.
// The full write-up still lives in site.js for the assistant to answer from.
export default function CompactCase({ item }) {
  const { slug, tag, name, oneLiner, results, tech, links } = item;
  const [value, what] = results[0];
  return (
    <article
      id={slug}
      data-reveal
      className="group flex flex-col rounded-2xl border border-rule bg-card p-5 transition duration-300 hover:-translate-y-0.5 hover:border-soft/40 hover:shadow-[0_12px_40px_-20px_rgb(0_0_0/0.35)] sm:p-6"
    >
      <p className="label">{tag}</p>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-3xl font-semibold tracking-tight">{name}</h3>
        <p className="text-right">
          <span className="block font-serif text-2xl font-semibold text-brand">{value}</span>
          <span className="block text-xs text-soft">{what}</span>
        </p>
      </div>
      <p className="mt-3 flex-1 leading-relaxed text-soft">{oneLiner}</p>
      <p className="mt-4 font-mono text-[11px] text-soft">{tech.join(" · ")}</p>
      <p className="mt-5 flex flex-wrap gap-3">
        {links.map(([label, href]) => (
          <a key={href} href={href} target="_blank" rel="noreferrer" className="btn btn-line">
            {label} <Icon name="arrow" />
          </a>
        ))}
      </p>
    </article>
  );
}
