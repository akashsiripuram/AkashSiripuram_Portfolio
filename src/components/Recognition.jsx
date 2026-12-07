import { wins, credentials } from "../content/site.js";

export default function Recognition() {
  return (
    <dl className="grid gap-x-14 gap-y-8 md:grid-cols-2">
      <div>
        <dt className="font-bold">{wins.headline}</dt>
        <dd>
          <ul className="mt-2 space-y-1.5 text-ink-soft">
            {wins.list.map((w) => (
              <li key={w.event}>
                <span className="font-semibold text-ink">{w.place}</span> at {w.event}, {w.detail.replace(/^(\d+\+ teams)/, "out of $1")} ({w.when})
              </li>
            ))}
          </ul>
        </dd>
      </div>
      <div className="space-y-6">
        <div>
          <dt className="font-bold">Education</dt>
          <dd className="mt-1 text-ink-soft">
            {credentials.degree}, {credentials.school}, {credentials.years}. CGPA {credentials.cgpa}.
          </dd>
        </div>
        <div>
          <dt className="font-bold">Certification</dt>
          <dd className="mt-1 text-ink-soft">{credentials.cert}</dd>
        </div>
        <div>
          <dt className="font-bold">Problem solving</dt>
          <dd className="mt-1 text-ink-soft">{credentials.dsa}</dd>
        </div>
      </div>
    </dl>
  );
}
