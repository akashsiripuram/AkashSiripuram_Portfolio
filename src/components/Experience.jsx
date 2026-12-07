import { jobs, clubs } from "../content/site.js";

// Experience as a log, newest first.
export default function Experience() {
  return (
    <div className="space-y-6">
      {jobs.map((j) => (
        <div key={j.role + j.when} className="grid gap-x-6 gap-y-1 sm:grid-cols-[11rem_1fr]">
          <p className="tabular font-mono text-sm text-amber sm:pt-0.5">[{j.when}]</p>
          <div>
            <p className="font-medium">
              {j.role} <span className="text-dim">at</span> {j.org}
            </p>
            <ul className="measure mt-1.5 space-y-1 text-dim">
              {j.did.slice(0, 2).map((d) => (
                <li key={d} className="relative pl-4 before:absolute before:left-0 before:font-mono before:text-green before:content-['-']">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
      <div className="grid gap-x-6 gap-y-1 sm:grid-cols-[11rem_1fr]">
        <p className="font-mono text-sm text-amber">[community]</p>
        <p className="text-dim">{clubs.map((c) => `${c.role}, ${c.org}`).join("; ")}</p>
      </div>
    </div>
  );
}
