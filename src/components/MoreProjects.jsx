import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { moreProjects } from "../data/profile.js";

export default function MoreProjects() {
  return (
    <div id="more" className="mt-6 rounded-2xl border border-line bg-surface">
      <h3 className="eyebrow border-b border-line px-5 py-4 sm:px-6">More projects</h3>
      <ul className="divide-y divide-line">
        {moreProjects.map((p) => (
          <li key={p.title} className="grid gap-2 px-5 py-4 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline sm:gap-6 sm:px-6">
            <span className="font-semibold">{p.title}</span>
            <div>
              <p className="text-sm leading-relaxed text-muted">{p.what}</p>
              <p className="mt-1 font-mono text-[11px] text-muted">{p.stack}</p>
            </div>
            <div className="flex gap-4 text-sm">
              <a href={p.code} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1 py-2 sm:py-0">
                <FiGithub size={14} /> Code
              </a>
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1 py-2 sm:py-0">
                  Live <FiArrowUpRight size={14} />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
