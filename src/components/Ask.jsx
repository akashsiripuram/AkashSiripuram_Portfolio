import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import { me, starterQuestions } from "../content/site.js";
import { search, searchAnswer } from "../lib/facts.js";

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

function jumpLinks(question) {
  const seen = new Map();
  for (const hit of search(question, 4)) if (!seen.has(hit.anchor)) seen.set(hit.anchor, hit.section);
  return [...seen].slice(0, 3);
}

export default function Ask() {
  const [chat, setChat] = useState([]);
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [offline, setOffline] = useState(false);
  const logRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll so the newest question sits at the top and its answer reads from the start.
  useEffect(() => {
    const log = logRef.current;
    const questions = log?.querySelectorAll("[data-q]");
    if (!questions?.length) return;
    log.scrollTo({ top: questions[questions.length - 1].offsetTop - 12, behavior: "smooth" });
  }, [chat, waiting]);

  // Arriving from an "Ask my portfolio" link focuses the box.
  useEffect(() => {
    const focus = () => {
      if (window.location.hash === "#ask") setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 450);
    };
    focus();
    window.addEventListener("hashchange", focus);
    return () => window.removeEventListener("hashchange", focus);
  }, []);

  async function ask(text) {
    const question = text.trim().slice(0, 500);
    if (!question || waiting) return;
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
    setChat([...next, { role: "assistant", content: answer, jumps: jumpLinks(question) }]);
    setWaiting(false);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="space-y-4 text-soft lg:col-span-4">
        <p className="leading-relaxed">
          Short on time? Ask in your own words. Answers come only from this portfolio, so nothing is made up — and anything it can&apos;t
          answer, you can{" "}
          <a href={`mailto:${me.email}`} className="underline-link text-text">
            email me
          </a>
          .
        </p>
        <p className="text-sm">It uses the same idea as TubeGPT: retrieve the relevant facts, then answer only from them.</p>
      </div>

      <div className="flex h-[32rem] flex-col overflow-hidden rounded-2xl border border-rule bg-card sm:h-[36rem] lg:col-span-8">
        <div className="flex items-center justify-between border-b border-rule px-4 py-3 sm:px-5">
          <p className="flex items-center gap-2 text-sm font-medium">
            <Icon name="chat" className="text-brand" /> Ask about {me.short}
          </p>
          <p className="font-mono text-[11px] text-soft">{offline ? "search mode" : "AI · answers from this site"}</p>
        </div>

        <div ref={logRef} className="relative flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5" aria-live="polite" aria-busy={waiting}>
          <p className="max-w-[88%] rounded-2xl rounded-bl-md bg-bg px-4 py-2.5 text-[15px] leading-relaxed">{hello}</p>

          {chat.map((m, i) =>
            m.role === "user" ? (
              <div key={i} data-q className="flex justify-end">
                <p className="max-w-[88%] rounded-2xl rounded-br-md bg-text px-4 py-2.5 text-[15px] leading-relaxed text-bg">{m.content}</p>
              </div>
            ) : (
              <div key={i}>
                <p className="max-w-[88%] whitespace-pre-line rounded-2xl rounded-bl-md bg-bg px-4 py-2.5 text-[15px] leading-relaxed">
                  {m.content}
                </p>
                {m.jumps.length > 0 && (
                  <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 pl-1 text-xs text-soft">
                    See:
                    {m.jumps.map(([anchor, section]) => (
                      <a key={anchor} href={`#${anchor}`} className="underline-link">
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

          {chat.length === 0 && (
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
          className="flex items-center gap-2 border-t border-rule p-3"
          onSubmit={(e) => {
            e.preventDefault();
            ask(draft);
          }}
        >
          <label htmlFor="ask-box" className="sr-only">
            Your question about {me.short}
          </label>
          <input
            id="ask-box"
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={500}
            autoComplete="off"
            enterKeyHint="send"
            placeholder="e.g. What has he built with LangGraph?"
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
      </div>
    </div>
  );
}
