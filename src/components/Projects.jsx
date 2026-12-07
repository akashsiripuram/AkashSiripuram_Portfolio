import { useState } from "react";
import { work, projects } from "../content/site.js";

// Hackathon builds in a compact table, then side projects (3 shown, rest on request).
export function HackathonBuilds() {
  const builds = work.filter((w) => w.compact);
  return (
    <div className="border-t border-line py-12 sm:py-16">
      <h3 className="text-2xl font-extrabold tracking-tight">Hackathon wins</h3>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {builds.map((b) => (
          <li key={b.slug} id={b.slug} className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-[10rem_1fr_11rem]">
            <div>
              <p className="text-lg font-bold">{b.name}</p>
              <p className="text-sm font-semibold text-blue">{b.results[0][0]} {b.results[0][1]}</p>
            </div>
            <p className="measure text-ink-soft">{b.oneLiner}</p>
            <p className="flex gap-5 md:flex-col md:gap-1 md:text-right">
              {b.links.map(([label, href]) => (
                <a key={href} href={href} target="_blank" rel="noreferrer" className="text-link py-1.5 md:py-0">
                  {label}
                </a>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SideProjects() {
  const [all, setAll] = useState(false);
  const shown = all ? projects : projects.filter((p) => p.featured);
  return (
    <div id="projects" className="border-t border-line py-12 sm:py-16">
      <h3 className="text-2xl font-extrabold tracking-tight">Other things I&apos;ve built</h3>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {shown.map((p) => (
          <li key={p.name} className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[10rem_1fr_11rem]">
            <p className="text-lg font-bold">{p.name}</p>
            <p className="measure text-ink-soft">
              {p.what} <span className="text-sm">({p.tech})</span>
            </p>
            <p className="flex gap-5 md:flex-col md:gap-1 md:text-right">
              <a href={p.code} target="_blank" rel="noreferrer" className="text-link py-1.5 md:py-0">
                Code
              </a>
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" className="text-link py-1.5 md:py-0">
                  Live site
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
        className="mt-4 min-h-11 font-semibold text-blue underline decoration-blue/40 underline-offset-4 hover:decoration-blue"
      >
        {all ? "Show fewer projects" : `Show all ${projects.length} projects`}
      </button>
    </div>
  );
}
