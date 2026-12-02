import { recognition, education, skills } from "../data/profile.js";

const Card = ({ title, children, className = "" }) => (
  <div className={`rounded-2xl border border-line bg-surface p-5 sm:p-6 ${className}`}>
    <h3 className="eyebrow">{title}</h3>
    <div className="mt-4">{children}</div>
  </div>
);

export default function Recognition() {
  const { hackathons, certification, competitive } = recognition;
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card title="Hackathons" className="md:col-span-2 lg:col-span-1 lg:row-span-2">
        <p className="font-display text-2xl font-semibold leading-snug">{hackathons.summary}</p>
        <ul className="mt-5 divide-y divide-line">
          {hackathons.items.map((h) => (
            <li key={h.event} className="flex gap-4 py-3">
              <span className="w-10 shrink-0 font-display text-xl font-semibold text-accent">{h.place}</span>
              <span>
                <span className="block font-medium">{h.event}</span>
                <span className="block text-sm text-muted">
                  {h.detail} · {h.date}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Card>
      <Card title="Education">
        <p className="font-semibold">{education.school}</p>
        <p className="text-sm text-muted">{education.degree}</p>
        <p className="mt-3 font-display text-2xl font-semibold">{education.grade}</p>
        <p className="text-sm text-muted">{education.period}</p>
      </Card>
      <Card title="Certification & problem solving">
        <p className="font-semibold">{certification.name}</p>
        <p className="text-sm text-muted">
          {certification.issuer}, {certification.date}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">{competitive}</p>
      </Card>
      <Card title="Skills" className="md:col-span-2">
        <dl className="grid gap-4 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group}>
              <dt className="text-sm font-semibold">{s.group}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">{s.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </div>
  );
}
