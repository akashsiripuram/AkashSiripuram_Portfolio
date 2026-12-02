import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import { me, starterQuestions } from "../content/site.js";
import { search, searchAnswer } from "../lib/facts.js";

// "Ask my portfolio": a chat that answers only from the site's facts.
// Opens as a bottom sheet on phones and a right-hand drawer on larger screens.
// It stays mounted while closed so the conversation survives reopening.

const hello = `Hi! Ask me anything about ${me.short}'s work, projects or experience. I only answer from what's on this site.`;

// Ask the serverless function. Returns { text } or { error }, or { offline: true }
// when it isn't available (local dev, no API key, outage).
async function askServer(conversation) {
  try {
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: conversation }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.text) return { text: data.text };
    if (res.status === 429 || res.status === 400) return { error: data.error || "Please try again in a moment." };
    return { offline: true };
  } catch {
    return { offline: true };
  }
}

// Sections of the page an answer relates to, shown as "See:" links.
function relatedSections(question) {
  const seen = new Map();
  for (const hit of search(question, 4)) if (!seen.has(hit.anchor)) seen.set(hit.anchor, hit.section);
  return [...seen].slice(0, 3);
}

export default function AskPanel({ open, onClose, pending }) {
  const [chat, setChat] = useState([]);
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [offline, setOffline] = useState(false);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const busy = useRef(false);

  async function ask(text) {
    const question = text.trim().slice(0, 500);
    if (!question || busy.current) return;
    busy.current = true;
    const next = [...chat, { role: "user", content: question }];
    setChat(next);
    setDraft("");
    setWaiting(true);

    let answer;
    let useSearch = offline;
    if (!useSearch) {
      const r = await askServer(next.map(({ role, content }) => ({ role, content })));
      if (r.offline) useSearch = true;
      else answer = r.text ?? r.error;
    }
    if (useSearch) {
      setOffline(true);
      answer = searchAnswer(question);
    }
    setChat([...next, { role: "assistant", content: answer, see: relatedSections(question) }]);
    setWaiting(false);
    busy.current = false;
  }

  // A question typed in the hero bar arrives here.
  useEffect(() => {
    if (pending?.text) ask(pending.text);
  }, [pending?.id]);

  // On open: focus the box, lock page scroll, close on Escape.
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 250);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Keep the newest question at the top so its answer reads from the start.
  useEffect(() => {
    const log = logRef.current;
    const questions = log?.querySelectorAll("[data-q]");
    if (questions?.length) log.scrollTo({ top: questions[questions.length - 1].offsetTop - 12, behavior: "smooth" });
  }, [chat, waiting]);

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open} inert={!open ? "" : undefined}>
      <div onClick={onClose} className={`absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="ask-title"
        className={`absolute inset-x-0 bottom-0 flex h-[88dvh] flex-col overflow-hidden rounded-t-3xl border border-rule bg-card shadow-2xl transition-transform duration-300 ease-out sm:inset-y-3 sm:right-3 sm:left-auto sm:h-auto sm:w-[28rem] sm:rounded-3xl ${
          open ? "translate-y-0 sm:translate-x-0" : "translate-y-full sm:translate-x-[110%] sm:translate-y-0"
        }`}
      >
        <span aria-hidden="true" className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-rule sm:hidden" />
        <header className="flex items-center justify-between gap-3 border-b border-rule px-5 py-3.5">
          <div>
            <h2 id="ask-title" className="flex items-center gap-2 font-medium">
              <Icon name="chat" className="text-brand" /> Ask about {me.short}
            </h2>
            <p className="mt-0.5 font-mono text-[11px] text-soft">
              {offline ? "search mode · answers from this site" : "AI · answers only from this site"}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-11 place-items-center rounded-full text-soft hover:text-text">
            <Icon name="close" size={20} />
          </button>
        </header>

        <div ref={logRef} className="relative flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 py-5" aria-live="polite" aria-busy={waiting}>
          <p className="max-w-[90%] rounded-2xl rounded-bl-md bg-bg px-4 py-2.5 text-[15px] leading-relaxed">{hello}</p>

          {chat.map((m, i) =>
            m.role === "user" ? (
              <div key={i} data-q className="flex justify-end">
                <p className="max-w-[90%] rounded-2xl rounded-br-md bg-text px-4 py-2.5 text-[15px] leading-relaxed text-bg">{m.content}</p>
              </div>
            ) : (
              <div key={i}>
                <p className="max-w-[90%] whitespace-pre-line rounded-2xl rounded-bl-md bg-bg px-4 py-2.5 text-[15px] leading-relaxed">{m.content}</p>
                {m.see.length > 0 && (
                  <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 pl-1 text-xs text-soft">
                    See:
                    {m.see.map(([anchor, section]) => (
                      <a key={anchor} href={`#${anchor}`} onClick={onClose} className="underline-link">
                        {section}
                      </a>
                    ))}
                  </p>
                )}
              </div>
            )
          )}

          {waiting && (
            <p className="inline-flex gap-1 rounded-2xl rounded-bl-md bg-bg px-4 py-3.5" role="status" aria-label="Writing an answer">
              {[0, 150, 300].map((d) => (
                <span key={d} className="size-1.5 animate-bounce rounded-full bg-soft" style={{ animationDelay: `${d}ms` }} />
              ))}
            </p>
          )}

          {chat.length === 0 && !waiting && (
            <div className="flex flex-wrap gap-2">
              {starterQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="min-h-10 rounded-full border border-rule px-3.5 text-left text-sm transition-colors hover:border-brand hover:text-brand"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>

        <form
          className="flex items-center gap-2 border-t border-rule p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          onSubmit={(e) => {
            e.preventDefault();
            ask(draft);
          }}
        >
          <label htmlFor="ask-input" className="sr-only">
            Your question about {me.short}
          </label>
          <input
            id="ask-input"
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={500}
            autoComplete="off"
            enterKeyHint="send"
            placeholder="Ask a follow-up…"
            className="min-h-11 min-w-0 flex-1 rounded-full border border-rule bg-bg px-4 text-base outline-none placeholder:text-soft focus:border-brand"
          />
          <button
            type="submit"
            disabled={waiting || !draft.trim()}
            aria-label="Send"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-on-brand transition-opacity disabled:opacity-40"
          >
            <Icon name="up" size={18} />
          </button>
        </form>
      </section>
    </div>
  );
}
