import Icon from "./Icon.jsx";
import { projects, building } from "../content/site.js";

export default function Projects() {
  return (
    <>
      <p className="mt-2 rounded-2xl border border-dashed border-rule px-5 py-4 text-sm text-soft sm:px-6">
        <strong className="font-medium text-text">Now building:</strong> {building}.
      </p>
      <div id="projects" className="mt-6 overflow-hidden rounded-2xl border border-rule bg-card">
        <h3 className="label border-b border-rule px-5 py-4 sm:px-6">More projects</h3>
        <ul className="divide-y divide-rule">
          {projects.map((p) => (
            <li key={p.name} className="grid gap-1.5 px-5 py-4 sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-6 sm:px-6">
              <p className="font-semibold">{p.name}</p>
              <div>
                <p className="text-sm leading-relaxed text-soft">{p.what}</p>
                <p className="mt-1 font-mono text-[11px] text-soft">{p.tech}</p>
              </div>
              <p className="flex gap-5 text-sm">
                <a href={p.code} target="_blank" rel="noreferrer" className="underline-link inline-flex items-center gap-1.5 py-2 sm:py-0">
                  <Icon name="github" size={14} /> Code
                </a>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="underline-link inline-flex items-center gap-1.5 py-2 sm:py-0">
                    Live <Icon name="arrow" size={14} />
                  </a>
                )}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
