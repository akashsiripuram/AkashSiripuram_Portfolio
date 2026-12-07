import { jobs } from "../content/site.js";

// One line per role. Detailed bullets stay in site.js for the assistant,
// so the page doesn't repeat the case studies.
export default function Experience() {
  return (
    <ol className="relative space-y-8 border-l border-rule pl-6 sm:pl-8">
      {jobs.map((j, i) => (
        <li key={j.role + j.when} data-reveal className="relative">
          <span
            aria-hidden="true"
            className={`absolute top-2 -left-[1.95rem] size-3 rounded-full border-2 border-bg sm:-left-[2.45rem] ${i === 0 ? "bg-brand" : "bg-rule"}`}
          />
          <p className="font-mono text-xs text-soft">{j.when}</p>
          <h3 className="mt-1 text-lg font-semibold">
            {j.role} <span className="font-normal text-soft">· {j.org}</span>
          </h3>
          <p className="mt-1 max-w-2xl leading-relaxed text-soft">{j.summary}</p>
        </li>
      ))}
    </ol>
  );
}
