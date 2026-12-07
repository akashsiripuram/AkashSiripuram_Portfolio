// A case study laid out like a spec sheet: the story on the left at reading
// width, the facts (results, stack, links) in a narrow column on the right.
// The TubeGPT pipeline is a real sequence, so its steps are numbered; the Oracle
// study includes the interactive agent graph.
import AgentGraph from "./AgentGraph.jsx";

export default function CaseStudy({ item }) {
  const { slug, tag, name, oneLiner, problem, did, results, tech, flow, footnote } = item;
  return (
    <article id={slug} className="grid gap-x-14 gap-y-8 border-t border-line py-12 sm:py-16 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-8">
        <p className="text-[0.95rem] font-semibold text-blue">{tag}</p>
        <h3 className="mt-2 text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">{name}</h3>
        <p className="measure mt-4 text-lg">{oneLiner}</p>
        <p className="measure mt-6 text-ink-soft">
          <strong className="font-semibold text-ink">The problem.</strong> {problem}
        </p>
        <ul className="measure mt-5 space-y-3">
          {did.map((d) => (
            <li key={d} className="relative pl-5 text-ink-soft before:absolute before:top-[0.7em] before:left-0 before:h-0.5 before:w-2.5 before:bg-blue">
              {d}
            </li>
          ))}
        </ul>
        {slug === "oracle" && (
          <div className="mt-8">
            <AgentGraph />
          </div>
        )}
        {flow && flow.label === "Retrieval pipeline" && (
          <ol className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-5">
            {flow.steps.map(([step, detail], i) => (
              <li key={step} className="bg-sheet px-4 py-3">
                <span className="tabular text-sm font-bold text-blue">{i + 1}</span>
                <p className="mt-1 text-[0.95rem] leading-tight font-semibold">{step}</p>
                <p className="mt-0.5 text-sm leading-snug text-ink-soft">{detail}</p>
              </li>
            ))}
          </ol>
        )}
      </div>

      <aside className="min-w-0 lg:col-span-4 lg:border-l lg:border-line lg:pl-8">
        <dl className="space-y-5">
          {results.map(([value, what]) => (
            <div key={what}>
              <dt className="tabular text-2xl font-extrabold tracking-tight">{value}</dt>
              <dd className="text-sm text-ink-soft">{what}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-7 text-sm text-ink-soft">
          <span className="font-semibold text-ink">Built with</span> {tech.join(", ")}
        </p>
        {footnote && <p className="mt-4 text-sm text-ink-soft">{footnote}</p>}
      </aside>
    </article>
  );
}
