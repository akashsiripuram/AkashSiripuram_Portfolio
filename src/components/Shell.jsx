import { useEffect, useRef, useState } from "react";
import Prompt from "./Prompt.jsx";
import { me, work, jobs, stack, awards, wins, credentials } from "../content/site.js";
import { searchAnswer } from "../lib/facts.js";

// An interactive prompt. Known commands print their output; anything else is
// treated as a question about Akash and answered by /api/ask (Claude, using only
// the site's facts), falling back to the built-in search when that's unavailable.

const HELP = `Commands:
  about        who I am
  projects     what I've built
  experience   where I've worked
  skills       what I work with
  awards       recognition at Oracle
  wins         hackathons and education
  contact      how to reach me
  resume       open my resume
  clear        clear the screen
Or just ask a question, like "has he worked with LangGraph?"`;

const COMMANDS = {
  help: () => HELP,
  about: () => `${me.name}, ${me.title} at ${me.org} (${me.city}).\n${me.pitch.join(" ")}\n${me.status}.`,
  whoami: () => COMMANDS.about(),
  projects: () => work.map((w) => `${w.slug.padEnd(10)} ${w.results[0][0]} ${w.results[0][1]}  (${w.name})`).join("\n"),
  ls: () => COMMANDS.projects(),
  experience: () => jobs.map((j) => `[${j.when}] ${j.role}, ${j.org}`).join("\n"),
  skills: () => stack.map(([g, items]) => `${g}: ${items}`).join("\n"),
  awards: () => awards.map((a) => `★ ${a.name}, ${a.org}${a.detail ? `\n  ${a.detail}` : ""}`).join("\n"),
  wins: () =>
    [`${wins.headline}:`, ...wins.list.map((w) => `  ${w.place} ${w.event} (${w.when})`), `${credentials.degree}, ${credentials.school}, CGPA ${credentials.cgpa}`].join("\n"),
  contact: () => `email     ${me.email}\nlinkedin  ${me.linkedin}\ngithub    ${me.github}`,
  resume: () => {
    window.open(me.resume, "_blank", "noopener");
    return "Opening resume in a new tab…";
  },
  email: () => {
    window.location.href = `mailto:${me.email}`;
    return `Opening your mail app to ${me.email}…`;
  },
  "sudo hire akash": () => `Permission granted. Email ${me.email} and let's talk.`,
};

async function askServer(conversation) {
  try {
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: conversation }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.text) return data.text;
    if (res.status === 429 || res.status === 400) return data.error || "Please try again in a moment.";
    return null;
  } catch {
    return null;
  }
}

const SUGGESTIONS = ["help", "projects", "What did Akash build at Oracle?", "Which hackathons has he won?"];

export default function Shell() {
  const [lines, setLines] = useState([]); // { cmd, out }
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const chat = useRef([]); // question/answer turns sent to the API for follow-ups
  const offline = useRef(false);
  const inputRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (lines.length) endRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [lines, busy]);

  async function run(raw) {
    const cmd = raw.trim().slice(0, 500);
    if (!cmd || busy) return;
    setDraft("");
    setCursor(-1);
    setHistory((h) => [cmd, ...h].slice(0, 30));
    const key = cmd.toLowerCase().replace(/^\.\//, "");

    if (key === "clear") {
      setLines([]);
      return;
    }
    if (COMMANDS[key]) {
      setLines((l) => [...l, { cmd, out: COMMANDS[key]() }]);
      return;
    }

    // A question: ask Claude (or the built-in search when the API isn't set up).
    setLines((l) => [...l, { cmd, out: null }]);
    setBusy(true);
    let answer = null;
    if (!offline.current) {
      answer = await askServer([...chat.current, { role: "user", content: cmd }]);
      if (answer === null) offline.current = true;
    }
    if (answer === null) answer = searchAnswer(cmd);
    chat.current = [...chat.current, { role: "user", content: cmd }, { role: "assistant", content: answer }].slice(-8);
    setLines((l) => l.map((x, i) => (i === l.length - 1 ? { ...x, out: answer } : x)));
    setBusy(false);
  }

  function onKeyDown(e) {
    // Arrow keys walk through previous commands, like a real shell.
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const next = Math.min(cursor + 1, history.length - 1);
      setCursor(next);
      setDraft(history[next]);
    } else if (e.key === "ArrowDown" && cursor >= 0) {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(next);
      setDraft(next >= 0 ? history[next] : "");
    }
  }

  return (
    <div onClick={() => inputRef.current?.focus({ preventScroll: true })} className="rounded-md border border-line bg-panel p-4 sm:p-5">
      <p className="text-dim">
        Type a command or ask anything about my work. Answers come only from this page. Try one:
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              run(s);
            }}
            className="min-h-10 rounded border border-line bg-raise px-3 text-left font-mono text-sm text-text hover:border-green hover:text-green"
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-4" aria-live="polite">
        {lines.map((l, i) => (
          <div key={i}>
            <Prompt>{l.cmd}</Prompt>
            {l.out === null ? (
              <p className="mt-1 font-mono text-sm text-dim">thinking…</p>
            ) : (
              <pre className="mt-1.5 font-mono text-sm leading-relaxed whitespace-pre-wrap break-words text-text/90">{l.out}</pre>
            )}
          </div>
        ))}
      </div>

      <form
        className="mt-4 flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          run(draft);
        }}
      >
        <label htmlFor="shell-input" className="shrink-0 font-mono text-[0.95rem] sm:text-base">
          <span className="text-green">akash@portfolio</span>
          <span className="text-dim">:</span>
          <span className="text-blue">~</span>
          <span className="text-dim">$</span>
          <span className="sr-only">Type a command or a question</span>
        </label>
        <input
          id="shell-input"
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          disabled={busy}
          maxLength={500}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
          enterKeyHint="send"
          placeholder="help"
          className="min-h-11 min-w-0 flex-1 bg-transparent font-mono text-base text-text caret-green outline-none placeholder:text-dim/60"
        />
      </form>
      <div ref={endRef} />
    </div>
  );
}
