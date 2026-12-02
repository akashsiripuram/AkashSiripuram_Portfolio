import { useState } from "react";
import Icon from "./Icon.jsx";
import { projects } from "../content/site.js";

// Shows the three strongest side projects; the rest are one tap away.
export default function Projects() {
  const [all, setAll] = useState(false);
  const shown = all ? projects : projects.filter((p) => p.featured);
  return (
    <div id="projects" data-reveal className="mt-6 overflow-hidden rounded-2xl border border-rule bg-card">
      <h3 className="label border-b border-rule px-5 py-4 sm:px-6">More projects</h3>
      <ul className="divide-y divide-rule">
        {shown.map((p) => (
          <li key={p.name} className="grid gap-1.5 px-5 py-4 sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-6 sm:px-6">
            <p className="font-semibold">{p.name}</p>
            <p className="text-sm leading-relaxed text-soft">
              {p.what} <span className="font-mono text-[11px]">{p.tech}</span>
            </p>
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
      <button
        type="button"
        onClick={() => setAll(!all)}
        aria-expanded={all}
        className="min-h-12 w-full border-t border-rule text-sm font-medium text-soft transition-colors hover:text-text"
      >
        {all ? "Show fewer" : `Show all ${projects.length} projects`}
      </button>
    </div>
  );
}
