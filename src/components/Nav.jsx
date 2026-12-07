import { useState } from "react";
import Icon from "./Icon.jsx";
import { me } from "../content/site.js";
import { useAsk } from "../lib/ask.js";

const LINKS = [
  ["#work", "Work"],
  ["#experience", "Experience"],
  ["#contact", "Contact"],
];

function ThemeButton() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  function flip() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage blocked: the theme still changes for this visit.
    }
  }
  return (
    <button
      type="button"
      onClick={flip}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="grid size-11 place-items-center rounded-lg text-ink-soft hover:text-ink"
    >
      <Icon name={dark ? "sun" : "moon"} size={19} />
    </button>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const openAsk = useAsk();
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/92 backdrop-blur-md">
      <div className="page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="text-[1.05rem] font-extrabold tracking-tight">
          {me.name}
        </a>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {LINKS.map(([href, text]) => (
            <a key={href} href={href} className="rounded-lg px-3 py-2 text-[0.95rem] text-ink-soft hover:text-ink">
              {text}
            </a>
          ))}
          <button type="button" onClick={() => openAsk()} className="rounded-lg px-3 py-2 text-[0.95rem] text-ink-soft hover:text-ink">
            Ask about me
          </button>
          <ThemeButton />
          <a href={me.resume} target="_blank" rel="noreferrer" className="button button-solid ml-2">
            Resume
          </a>
        </nav>
        <div className="flex items-center md:hidden">
          <ThemeButton />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-lg"
          >
            <Icon name={open ? "close" : "menu"} size={21} />
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="page flex flex-col border-t border-line pb-4 md:hidden">
          {LINKS.map(([href, text]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="border-b border-line py-3.5">
              {text}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openAsk();
            }}
            className="border-b border-line py-3.5 text-left"
          >
            Ask about me
          </button>
          <a href={me.resume} target="_blank" rel="noreferrer" className="button button-solid mt-4 justify-center">
            Read my resume
          </a>
        </nav>
      )}
    </header>
  );
}
