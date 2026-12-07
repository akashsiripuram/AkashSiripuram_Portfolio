import { me } from "../content/site.js";

const LINKS = [
  ["#projects", "projects"],
  ["#experience", "experience"],
  ["#shell", "ask"],
  ["#contact", "contact"],
];

// Sticky header: the shell title on the left, section shortcuts and the resume on the right.
export default function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="page flex h-14 items-center justify-between gap-3">
        <a href="#about" className="font-mono text-sm font-semibold sm:text-base">
          <span className="text-green">~/</span>akash-siripuram
        </a>
        <nav aria-label="Sections" className="flex items-center gap-1">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="hidden rounded px-2.5 py-2 font-mono text-sm text-dim hover:text-text md:inline-block">
              {label}
            </a>
          ))}
          <a href={me.resume} target="_blank" rel="noreferrer" className="key key-main ml-1 !min-h-9 !px-3 text-sm">
            resume
          </a>
        </nav>
      </div>
    </header>
  );
}
