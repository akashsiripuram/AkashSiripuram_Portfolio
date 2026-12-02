import { jobs, clubs } from "../content/site.js";

export default function Experience() {
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <ol className="space-y-10 lg:col-span-8">
        {jobs.map((j) => (
          <li key={j.role + j.when} className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:gap-8">
            <p className="font-mono text-xs text-soft sm:pt-1.5">{j.when}</p>
            <div>
              <h3 className="text-lg font-semibold">
                {j.role} <span className="font-normal text-soft">· {j.org}, {j.where}</span>
              </h3>
              <ul className="mt-3 space-y-2 text-soft">
                {j.did.map((d) => (
                  <li key={d} className="flex gap-3 leading-relaxed">
                    <span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-soft" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <aside className="lg:col-span-4">
        <h3 className="label">Community</h3>
        <ul className="mt-4 space-y-4">
          {clubs.map((c) => (
            <li key={c.org} className="rounded-2xl border border-rule bg-card p-5">
              <p className="font-semibold">{c.org}</p>
              <p className="text-sm text-soft">
                {c.role} · {c.when}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-soft">{c.what}</p>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
