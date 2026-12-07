import { useState } from "react";
import { work, projects } from "../content/site.js";

// Each project is a folder: name and result always visible, details on click
// (like running `cat <project>/README.md`).
function ProjectRow({ item }) {
  const [open, setOpen] = useState(item.slug === "oracle");
  const [value, what] = item.results[0];
  return (
    <li id={item.slug} className="border-b border-line last:border-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="grid w-full grid-cols-[auto_1fr] items-baseline gap-x-3 gap-y-1 py-4 text-left sm:grid-cols-[auto_1fr_auto]"
      >
        <span className="font-mono text-dim" aria-hidden="true">
          {open ? "▾" : "▸"}
        </span>
        <span>
          <span className="font-mono font-semibold text-blue sm:text-lg">{item.slug}/</span>
          <span className="ml-3 text-dim">{item.name}</span>
        </span>
        <span className="col-start-2 font-mono text-sm sm:col-start-3">
          <span className="text-amber">{value}</span> <span className="text-dim">{what}</span>
        </span>
      </button>
      {open && (
        <div className="pb-6 pl-6 sm:pl-7">
          <p className="font-mono text-sm text-dim">$ cat {item.slug}/README.md</p>
          <p className="measure mt-3">{item.oneLiner}</p>
          <p className="measure mt-3 text-dim">
            <span className="text-text">Problem:</span> {item.problem}
          </p>
          <ul className="measure mt-3 space-y-1.5 text-dim">
            {item.did.map((d) => (
              <li key={d} className="relative pl-4 before:absolute before:left-0 before:font-mono before:text-green before:content-['-']">
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-sm text-dim">
            stack: <span className="text-text">{item.tech.join(", ")}</span>
          </p>
          {item.results.length > 1 && (
            <p className="mt-1 font-mono text-sm text-dim">
              results:{" "}
              {item.results.map(([v, w], i) => (
                <span key={w}>
                  {i > 0 && ", "}
                  <span className="text-amber">{v}</span> {w}
                </span>
              ))}
            </p>
          )}
          {item.links.length > 0 && (
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-sm">
              {item.links.map(([label, href]) => (
                <a key={href} href={href} target="_blank" rel="noreferrer" className="term-link py-1">
                  {label.toLowerCase()}
                </a>
              ))}
            </p>
          )}
          {item.footnote && <p className="mt-3 text-sm text-dim">{item.footnote}</p>}
        </div>
      )}
    </li>
  );
}

export function FeaturedProjects() {
  return (
    <ul className="rounded-md border border-line bg-panel px-4 sm:px-5">
      {work.map((item) => (
        <ProjectRow key={item.slug} item={item} />
      ))}
    </ul>
  );
}

export function OtherProjects() {
  return (
    <ul className="space-y-3">
      {projects.map((p) => (
        <li key={p.name} className="grid gap-x-4 sm:grid-cols-[10rem_1fr]">
          <span className="font-mono font-semibold">{p.name.toLowerCase().replace(/\s+/g, "-")}</span>
          <span className="text-dim">
            {p.what}{" "}
            <a href={p.code} target="_blank" rel="noreferrer" className="term-link font-mono text-sm">
              code
            </a>
            {p.live && (
              <>
                {" "}
                <a href={p.live} target="_blank" rel="noreferrer" className="term-link font-mono text-sm">
                  live
                </a>
              </>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
