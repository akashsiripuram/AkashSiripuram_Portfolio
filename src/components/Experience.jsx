import { experience, community } from "../data/profile.js";

export default function Experience() {
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <ol className="space-y-10 lg:col-span-8">
        {experience.map((e) => (
          <li key={e.role + e.period} className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-8">
            <p className="font-mono text-xs text-muted sm:pt-1.5">{e.period}</p>
            <div>
              <h3 className="text-lg font-semibold">
                {e.role} <span className="font-normal text-muted">· {e.company}, {e.place}</span>
              </h3>
              <ul className="mt-3 space-y-2">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 leading-relaxed text-muted">
                    <span aria-hidden className="mt-[0.7em] h-1 w-3 shrink-0 bg-line" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <aside className="lg:col-span-4">
        <h3 className="eyebrow">Community</h3>
        <ul className="mt-4 space-y-5">
          {community.map((c) => (
            <li key={c.org} className="rounded-2xl border border-line bg-surface p-5">
              <p className="font-semibold">{c.org}</p>
              <p className="text-sm text-muted">
                {c.role} · {c.period}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.what}</p>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
