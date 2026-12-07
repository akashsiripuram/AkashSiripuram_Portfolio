import { wins, credentials } from "../content/site.js";

// One compact strip: hackathon wins, degree, certification, problem solving.
export default function Credentials() {
  return (
    <div data-reveal className="grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule md:grid-cols-[1.4fr_1fr]">
      <div className="bg-card p-5 sm:p-6">
        <p className="label">Hackathons</p>
        <p className="mt-3 font-serif text-2xl font-semibold">{wins.headline}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {wins.list.map((w) => (
            <li key={w.event} className="rounded-full border border-rule px-3 py-1.5 text-sm">
              <span className="font-semibold text-brand">{w.place}</span> {w.event}
            </li>
          ))}
        </ul>
      </div>
      <dl className="grid gap-px bg-rule">
        {[
          ["Education", `${credentials.school} · CGPA ${credentials.cgpa}`],
          ["Certification", credentials.cert],
          ["Problem solving", credentials.dsa],
        ].map(([k, v]) => (
          <div key={k} className="bg-card px-5 py-4 sm:px-6">
            <dt className="label">{k}</dt>
            <dd className="mt-1 text-sm">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
