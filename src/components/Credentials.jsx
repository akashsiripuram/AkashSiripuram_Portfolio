import { wins, credentials, stack } from "../content/site.js";

function Panel({ title, className = "", children }) {
  return (
    <section className={`rounded-2xl border border-rule bg-card p-5 sm:p-6 ${className}`}>
      <h3 className="label">{title}</h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function Credentials() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Panel title="Hackathons" className="md:col-span-2 lg:col-span-1 lg:row-span-2">
        <p className="font-serif text-2xl leading-snug font-semibold">{wins.headline}</p>
        <ul className="mt-4 divide-y divide-rule">
          {wins.list.map((w) => (
            <li key={w.event} className="flex gap-4 py-3">
              <span className="w-10 shrink-0 font-serif text-xl font-semibold text-brand">{w.place}</span>
              <span>
                <span className="block font-medium">{w.event}</span>
                <span className="block text-sm text-soft">
                  {w.detail} · {w.when}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title="Education">
        <p className="font-semibold">{credentials.school}</p>
        <p className="text-sm text-soft">{credentials.degree}</p>
        <p className="mt-3 font-serif text-2xl font-semibold">CGPA {credentials.cgpa}</p>
        <p className="text-sm text-soft">{credentials.years}</p>
      </Panel>
      <Panel title="Certification & problem solving">
        <p className="font-semibold">{credentials.cert}</p>
        <p className="mt-3 text-sm leading-relaxed text-soft">{credentials.dsa}</p>
      </Panel>
      <Panel title="Skills" className="md:col-span-2">
        <dl className="grid gap-4 sm:grid-cols-2">
          {stack.map(([group, items]) => (
            <div key={group}>
              <dt className="text-sm font-semibold">{group}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-soft">{items}</dd>
            </div>
          ))}
        </dl>
      </Panel>
    </div>
  );
}
