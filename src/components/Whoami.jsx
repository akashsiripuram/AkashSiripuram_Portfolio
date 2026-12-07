import { useEffect, useState } from "react";
import Prompt from "./Prompt.jsx";
import { me } from "../content/site.js";

// The opening command types itself once, then the answer appears.
// Visitors who prefer reduced motion see everything immediately.
const COMMAND = "whoami";

export default function Whoami() {
  const [typed, setTyped] = useState("");
  const done = typed === COMMAND;

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setTyped(COMMAND);
      return;
    }
    let i = 0;
    const start = setTimeout(function tick() {
      i += 1;
      setTyped(COMMAND.slice(0, i));
      if (i < COMMAND.length) setTimeout(tick, 90);
    }, 350);
    return () => clearTimeout(start);
  }, []);

  return (
    <section id="about" aria-label="About" className="px-4 pt-8 pb-10 sm:px-8 sm:pt-10 sm:pb-12">
      <Prompt as="div">
        <span className="sr-only">{COMMAND}</span>
        <span aria-hidden="true">{typed}</span>
        {!done && <span className="cursor ml-0.5" aria-hidden="true" />}
      </Prompt>

      <div className={`mt-6 transition-opacity duration-500 ${done ? "opacity-100" : "opacity-0"}`}>
        <h1 className="font-mono text-[2rem] leading-tight font-semibold tracking-tight sm:text-5xl">{me.name}</h1>
        <p className="mt-2 font-mono text-green sm:text-lg">
          {me.title} @ {me.org}, {me.city}
        </p>
        <p className="measure mt-6 text-xl leading-snug font-medium sm:text-2xl">{me.pitch.join(" ")}</p>
        <p className="measure mt-4 text-dim sm:text-lg">{me.about.replace(/^[^.]*\.\s*/, "")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={me.resume} target="_blank" rel="noreferrer" className="key key-main">
            ./resume.pdf
          </a>
          <a href={`mailto:${me.email}`} className="key key-alt">
            mail {me.short.toLowerCase()}
          </a>
          <a href="#shell" className="key key-alt">
            ask a question
          </a>
        </div>
        <p className="mt-6 flex items-center gap-2.5 font-mono text-sm text-dim">
          <span className="size-2 shrink-0 rounded-full bg-green" aria-hidden="true" />
          {me.status}
        </p>
      </div>
    </section>
  );
}
