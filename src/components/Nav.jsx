import { useEffect, useState } from "react";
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
      // Storage blocked: the switch still applies for this visit.
    }
  }
  return (
    <button
      type="button"
      onClick={flip}
      aria-label={dark ? "Use light theme" : "Use dark theme"}
      className="grid size-11 place-items-center rounded-full text-soft transition-colors hover:text-text"
    >
      <Icon name={dark ? "sun" : "moon"} size={18} />
    </button>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const openAsk = useAsk();

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        solid || open ? "border-rule bg-bg/90 backdrop-blur-md" : "border-transparent bg-bg"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#top" className="font-serif text-lg font-semibold tracking-tight">
          {me.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {LINKS.map(([href, text]) => (
            <a key={href} href={href} className="rounded-full px-3 py-2 text-sm text-soft transition-colors hover:text-text">
              {text}
            </a>
          ))}
          <button type="button" onClick={() => openAsk()} className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-soft transition-colors hover:text-text">
            <Icon name="chat" className="text-brand" /> Ask my portfolio
          </button>
          <ThemeButton />
          <a href={me.resume} target="_blank" rel="noreferrer" className="btn btn-solid ml-1">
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
            className="grid size-11 place-items-center rounded-full"
          >
            <Icon name={open ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Primary" className="container-page flex flex-col pb-4 md:hidden">
          {LINKS.map(([href, text]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="border-b border-rule py-3.5 text-base last:border-0">
              {text}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openAsk();
            }}
            className="flex items-center gap-2 py-3.5 text-left text-base"
          >
            <Icon name="chat" className="text-brand" /> Ask my portfolio
          </button>
          <a href={me.resume} target="_blank" rel="noreferrer" className="btn btn-solid mt-3">
            View resume
          </a>
        </nav>
      )}
    </header>
  );
}
