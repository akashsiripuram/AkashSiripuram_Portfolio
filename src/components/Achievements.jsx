import { awards, wins, credentials, stack } from "../content/site.js";

export function Achievements() {
  return (
    <div className="space-y-5">
      <div>
        <p className="font-medium">Recognition at Oracle</p>
        <ul className="mt-2 space-y-2">
          {awards.map((a) => (
            <li key={a.name}>
              <span className="font-mono text-amber">★</span> <span className="font-medium">{a.name}</span>
              <span className="text-dim">, {a.org}</span>
              {a.detail && <p className="measure mt-0.5 pl-5 text-dim">{a.detail}</p>}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="font-medium">{wins.headline}</p>
        <ul className="mt-2 space-y-1 text-dim">
          {wins.list.map((w) => (
            <li key={w.event}>
              <span className="font-mono text-amber">{w.place.padEnd(4, " ")}</span> {w.event}, {w.detail}, {w.when}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-dim">
        <span className="font-medium text-text">Education:</span> {credentials.degree}, {credentials.school} ({credentials.years}), CGPA{" "}
        <span className="font-mono text-amber">{credentials.cgpa}</span>
      </p>
      <p className="text-dim">
        <span className="font-medium text-text">Certification:</span> {credentials.cert}
      </p>
      <p className="text-dim">
        <span className="font-medium text-text">Problem solving:</span> {credentials.dsa}
      </p>
    </div>
  );
}

export function Skills() {
  return (
    <dl className="space-y-2">
      {stack.map(([group, items]) => (
        <div key={group} className="grid gap-x-6 sm:grid-cols-[11rem_1fr]">
          <dt className="font-mono text-sm text-green sm:pt-0.5">{group.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-")}</dt>
          <dd className="text-dim">{items}</dd>
        </div>
      ))}
    </dl>
  );
}
