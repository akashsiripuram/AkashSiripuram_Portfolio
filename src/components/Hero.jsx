import { FiArrowUpRight, FiMail, FiMessageCircle } from "react-icons/fi";
import { person, proof } from "../data/profile.js";

export default function Hero() {
  return (
    <section id="top" className="wrap pb-16 pt-10 sm:pt-16 lg:pb-24">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
        <div className="reveal">
          <div className="flex items-center gap-3">
            {person.photo && (
              <img src={person.photo} alt="" width="48" height="48" className="h-12 w-12 shrink-0 rounded-full object-cover lg:hidden" />
            )}
            <p className="eyebrow">
              {person.role} · {person.company} · {person.location}
            </p>
          </div>
          <h1 className="mt-5 font-display text-[2.5rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {person.headline.split("days")[0]}
            <span className="italic text-accent">days</span>
            {person.headline.split("days")[1]}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{person.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={person.resumeUrl} target="_blank" rel="noreferrer" className="btn-primary">
              View resume <FiArrowUpRight />
            </a>
            <a href={`mailto:${person.email}`} className="btn-ghost">
              <FiMail /> Email me
            </a>
            <a href="#ask" className="btn-ghost">
              <FiMessageCircle /> Ask my portfolio
            </a>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden />
            {person.openTo}
          </p>
        </div>
        {person.photo && (
        <img
          src={person.photo}
          alt={`Portrait of ${person.name}`}
          width="320"
          height="320"
          className="reveal hidden aspect-square w-64 rounded-[2rem] object-cover lg:block xl:w-80"
        />
        )}
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
        {proof.map((p) => (
          <div key={p.value} className="bg-surface p-5 sm:p-6">
            <dt className="sr-only">{p.label}</dt>
            <dd>
              <span className="block font-display text-3xl font-semibold tracking-tight sm:text-4xl">{p.value}</span>
              <span className="mt-2 block text-sm leading-snug text-muted">{p.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
