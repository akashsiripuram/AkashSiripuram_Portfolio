import { useEffect, useState } from "react";
import { me } from "../content/site.js";

// Navigation styled as a tmux status bar. Each section is a numbered "window";
// the one you're reading gets tmux's * marker as you scroll.
const WINDOWS = [
  ["about", "about"],
  ["projects", "projects"],
  ["experience", "experience"],
  ["contact", "contact"],
  ["shell", "ask"],
];

export default function StatusBar() {
  const [active, setActive] = useState("about");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    WINDOWS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    // The last section is short, so mark it once the page is scrolled to the bottom.
    const atEnd = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActive(WINDOWS[WINDOWS.length - 1][0]);
    };
    window.addEventListener("scroll", atEnd, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", atEnd);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-[#0b0f13]/95 backdrop-blur">
      <div className="page flex h-14 items-center gap-3">
        <a href="#about" className="shrink-0 rounded bg-green px-2 py-0.5 font-mono text-sm font-semibold text-[#08130c]">
          akash
        </a>
        <nav aria-label="Sections" className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none]">
          {WINDOWS.map(([id, label], i) => {
            const on = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={on ? "location" : undefined}
                className={`shrink-0 rounded px-2 py-2 font-mono text-sm whitespace-nowrap ${on ? "bg-raise text-text" : "text-dim hover:text-text"}`}
              >
                {i}:{label}
                <span className={on ? "text-green" : "invisible"}>*</span>
              </a>
            );
          })}
        </nav>
        <a href={me.resume} target="_blank" rel="noreferrer" className="key key-main !min-h-9 shrink-0 !px-3 text-sm">
          resume
        </a>
      </div>
    </header>
  );
}
