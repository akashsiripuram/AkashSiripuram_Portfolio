import AgentGraph from "./AgentGraph.jsx";
import AskBar from "./AskBar.jsx";
import { me, numbers } from "../content/site.js";

export default function Hero() {
  return (
    <section id="top" className="page pt-10 pb-16 sm:pt-16 lg:pb-20">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h1 className="text-[2.35rem] font-extrabold tracking-[-0.03em] sm:text-5xl lg:text-[3.4rem]">{me.headline}</h1>
          <p className="measure mt-6 text-lg text-ink-soft">{me.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={me.resume} target="_blank" rel="noreferrer" className="button button-solid">
              Read my resume
            </a>
            <a href={`mailto:${me.email}`} className="button button-plain">
              Email me
            </a>
          </div>
          <p className="mt-5 flex items-center gap-2.5 text-[0.95rem] text-ink-soft">
            <span className="size-2.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
            {me.status}
          </p>
        </div>
        <div className="lg:col-span-7">
          <AgentGraph />
        </div>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
        {numbers.map((x, i) => (
          <div key={x.n} className={`pr-4 ${i % 2 ? "border-l border-line pl-4 sm:pl-5" : "sm:border-l sm:border-line sm:pl-5 sm:first:border-0 sm:first:pl-0"}`}>
            <dt className="tabular text-2xl font-extrabold tracking-tight">{x.n}</dt>
            <dd className="mt-1 text-sm leading-snug text-ink-soft">{x.short}</dd>
          </div>
        ))}
      </dl>

      <AskBar />
    </section>
  );
}
