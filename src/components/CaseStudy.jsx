import Icon from "./Icon.jsx";
import Flow from "./Flow.jsx";
import Cover from "./Cover.jsx";

export default function CaseStudy({ item, number }) {
  const { slug, tag, name, oneLiner, problem, did, results, tech, flow, footnote, links } = item;
  return (
    <article id={slug} className="grid gap-8 border-t border-rule py-12 first:border-0 first:pt-0 sm:py-16 lg:grid-cols-12 lg:gap-12">
      <header className="lg:col-span-5">
        <p className="label">
          <span className="text-brand">{String(number).padStart(2, "0")}</span> · {tag}
        </p>
        <h3 className="mt-3 font-serif text-2xl leading-tight font-semibold tracking-tight sm:text-4xl">{name}</h3>
        <p className="mt-4 leading-relaxed text-soft sm:text-lg">{oneLiner}</p>

        <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
          {results.map(([value, what]) => (
            <div key={what} className="border-l-2 border-brand pl-3">
              <dt className="sr-only">{what}</dt>
              <dd className="font-serif text-xl font-semibold sm:text-2xl">{value}</dd>
              <dd className="text-xs text-soft">{what}</dd>
            </div>
          ))}
        </dl>

        {links.length > 0 && (
          <p className="mt-6 flex flex-wrap gap-3">
            {links.map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" className="btn btn-line">
                {label} <Icon name="arrow" />
              </a>
            ))}
          </p>
        )}
      </header>

      <div className="space-y-6 lg:col-span-7">
        {flow ? <Flow {...flow} /> : <Cover name={name} tag={tag} results={results} />}
        <div>
          <h4 className="label">The problem</h4>
          <p className="mt-2 leading-relaxed">{problem}</p>
        </div>
        <div>
          <h4 className="label">What I did</h4>
          <ul className="mt-2 space-y-2.5">
            {did.map((d) => (
              <li key={d} className="flex gap-3 leading-relaxed">
                <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-brand" />
                {d}
              </li>
            ))}
          </ul>
        </div>
        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        {footnote && <p className="text-xs text-soft">{footnote}</p>}
      </div>
    </article>
  );
}
