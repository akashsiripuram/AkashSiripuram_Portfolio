import { jobs } from "../content/site.js";

// Roles in date order: a timeline is a real sequence, so it reads top to bottom.
export default function Experience() {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {jobs.map((j) => (
        <li key={j.role + j.when} className="grid gap-x-8 gap-y-1 py-6 md:grid-cols-[10rem_1fr]">
          <p className="tabular text-[0.95rem] text-ink-soft">{j.when}</p>
          <div>
            <h3 className="text-lg font-bold">
              {j.role}, <span className="font-semibold">{j.org}</span>
            </h3>
            <p className="measure mt-1 text-ink-soft">{j.summary}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
