import { FiArrowUpRight } from "react-icons/fi";
import Diagram from "./Diagram.jsx";

export default function CaseStudy({ study, index }) {
  const { id, kicker, title, summary, context, built, outcomes, stack, diagram, image, links, note } = study;
  return (
    <article id={id} className="border-t border-line py-12 first:border-t-0 first:pt-0 sm:py-16">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <header className="lg:col-span-5">
          <p className="eyebrow">
            <span className="text-accent">{String(index + 1).padStart(2, "0")}</span> · {kicker}
          </p>
          <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-4xl">{title}</h3>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{summary}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {outcomes.map((o) => (
              <div key={o.label} className="border-l-2 border-accent pl-3">
                <dt className="sr-only">{o.label}</dt>
                <dd>
                  <span className="block font-display text-xl font-semibold sm:text-2xl">{o.value}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-muted">{o.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          {links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn-ghost">
                  {l.label} <FiArrowUpRight />
                </a>
              ))}
            </div>
          )}
        </header>

        <div className="space-y-6 lg:col-span-7">
          <div>
            <h4 className="eyebrow">The problem</h4>
            <p className="mt-2 leading-relaxed">{context}</p>
          </div>
          <div>
            <h4 className="eyebrow">What I built</h4>
            <ul className="mt-2 space-y-2.5">
              {built.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed">
                  <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          {diagram && <Diagram {...diagram} />}
          {image && (
            <img
              src={image}
              alt={`Screenshot of ${title.split(":")[0]}`}
              loading="lazy"
              width="1400"
              height="640"
              className="w-full rounded-2xl border border-line"
            />
          )}
          <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
            {stack.map((s) => (
              <li key={s} className="chip">{s}</li>
            ))}
          </ul>
          {note && <p className="text-xs text-muted">{note}</p>}
        </div>
      </div>
    </article>
  );
}
