import Icon from "./Icon.jsx";
import AgentReplay from "./AgentReplay.jsx";
import AskBar from "./AskBar.jsx";
import { me, numbers } from "../content/site.js";

export default function Hero() {
  const [before, highlight, after] = me.pitch;
  return (
    <section id="top" className="relative">
      {/* Soft accent glow behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[34rem] bg-[radial-gradient(ellipse_at_20%_30%,color-mix(in_srgb,var(--c-brand)_14%,transparent),transparent_60%)]"
      />
      <div className="container-page pb-16 pt-10 sm:pt-16 lg:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="label rise">
              {me.org} · {me.city}
            </p>
            <h1 className="rise rise-2 mt-5 font-serif text-[2.6rem] leading-[1.04] font-semibold tracking-tight sm:text-6xl xl:text-7xl">
              {before} <em className="font-medium text-brand">{highlight}</em> {after}
            </h1>
            <p className="rise rise-3 mt-6 max-w-xl text-lg leading-relaxed text-soft">{me.about}</p>
            <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
              <a href={me.resume} target="_blank" rel="noreferrer" className="btn btn-solid">
                View resume <Icon name="arrow" />
              </a>
              <a href={`mailto:${me.email}`} className="btn btn-line">
                <Icon name="mail" /> Email me
              </a>
            </div>
            <AskBar />
            <p className="mt-6 flex items-start gap-2 text-sm text-soft">
              <span className="relative mt-1.5 flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {me.status}
            </p>
          </div>
          <div className="rise rise-3 lg:col-span-5">
            <AgentReplay />
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rule bg-rule lg:grid-cols-4">
          {numbers.map((x) => (
            <li key={x.n} className="bg-card p-5 sm:p-6">
              <p className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{x.n}</p>
              <p className="mt-2 text-sm leading-snug text-soft">{x.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
