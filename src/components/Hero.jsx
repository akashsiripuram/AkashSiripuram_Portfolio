import Icon from "./Icon.jsx";
import { me, numbers } from "../content/site.js";

export default function Hero() {
  const [before, highlight, after] = me.pitch;
  return (
    <section id="top" className="container-page pb-16 pt-12 sm:pt-20 lg:pb-24">
      <p className="label rise">
        {me.title} · {me.org} · {me.city}
      </p>
      <h1 className="rise rise-2 mt-5 max-w-5xl font-serif text-[2.6rem] leading-[1.04] font-semibold tracking-tight sm:text-6xl lg:text-[5.25rem]">
        {before} <em className="font-medium text-brand">{highlight}</em> {after}
      </h1>
      <p className="rise rise-3 mt-6 max-w-2xl text-lg leading-relaxed text-soft">{me.about}</p>

      <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
        <a href={me.resume} target="_blank" rel="noreferrer" className="btn btn-solid">
          View resume <Icon name="arrow" />
        </a>
        <a href={`mailto:${me.email}`} className="btn btn-line">
          <Icon name="mail" /> Email me
        </a>
        <a href="#ask" className="btn btn-line">
          <Icon name="chat" /> Ask my portfolio
        </a>
      </div>
      <p className="mt-6 flex items-start gap-2 text-sm text-soft">
        <span className="mt-1.5 size-2 rounded-full bg-emerald-500" aria-hidden="true" />
        {me.status}
      </p>

      <ul className="mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-rule bg-rule gap-px lg:grid-cols-4">
        {numbers.map((x) => (
          <li key={x.n} className="bg-card p-5 sm:p-6">
            <p className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{x.n}</p>
            <p className="mt-2 text-sm leading-snug text-soft">{x.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
