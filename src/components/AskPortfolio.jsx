import { useEffect, useRef, useState } from "react";
import { FiArrowUp, FiMessageCircle } from "react-icons/fi";
import { person, suggestedQuestions } from "../data/profile.js";
import { offlineAnswer, search } from "../lib/knowledge.js";

const GREETING = {
  role: "assistant",
  content: `Hi! I answer questions about ${person.firstName}'s work, projects and experience, using only what's on this site. What would you like to know?`,
};

// Section anchors a question relates to, shown as "Jump to" links under an answer.
function sourcesFor(question) {
  const seen = new Map();
  for (const hit of search(question, 4)) if (!seen.has(hit.anchor)) seen.set(hit.anchor, hit.topic);
  return [...seen].slice(0, 3).map(([anchor, topic]) => ({ anchor, topic }));
}

async function askApi(history) {
  const res = await fetch("/api/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
  });
  const data = await res.json().catch(() => ({}));
  if (res.ok && data.text) return { text: data.text };
  // Rate limited or a bad request: show the message. Anything else (no function under
  // `vite dev`, no API key, an outage): answer with the offline search instead.
  if (res.status === 429 || res.status === 400) return { error: data.error || "Please try again in a moment." };
  return { offline: true };
}

export default function AskPortfolio() {
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [offline, setOffline] = useState(false);
  const logRef = useRef(null);
  const inputRef = useRef(null);

  // Keep the latest question at the top of the log so long answers read from the start.
  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    const questions = log.querySelectorAll("[data-role='user']");
    const last = questions[questions.length - 1];
    log.scrollTo({ top: last ? last.offsetTop - 12 : 0, behavior: "smooth" });
  }, [messages, busy]);

  // Focus the input when someone arrives via an "Ask my portfolio" link.
  useEffect(() => {
    const onHash = () => window.location.hash === "#ask" && setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 400);
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  async function send(text) {
    const question = text.trim().slice(0, 500);
    if (!question || busy) return;
    setInput("");
    const history = [...messages, { role: "user", content: question }];
    setMessages(history);
    setBusy(true);

    let reply;
    let useOffline = offline;
    if (!useOffline) {
      try {
        const r = await askApi(history.filter((m) => m !== GREETING));
        if (r.offline) useOffline = true;
        else reply = r.text ?? r.error;
      } catch {
        useOffline = true;
      }
    }
    if (useOffline) {
      setOffline(true);
      reply = offlineAnswer(question).text;
    }
    setMessages([...history, { role: "assistant", content: reply, sources: sourcesFor(question) }]);
    setBusy(false);
  }

  const asked = messages.some((m) => m.role === "user");

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <p className="leading-relaxed text-muted">
          Short on time? Ask a question in your own words. Answers come only from this portfolio, so nothing is made up. For anything it
          can't answer, email{" "}
          <a className="link text-ink" href={`mailto:${person.email}`}>
            {person.firstName}
          </a>
          .
        </p>
        <p className="mt-4 text-sm text-muted">
          Built with the same retrieval-and-grounding approach as TubeGPT: every answer is limited to facts from this site.
        </p>
      </div>

      <div className="flex h-[32rem] flex-col overflow-hidden rounded-2xl border border-line bg-surface sm:h-[36rem] lg:col-span-8">
        <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-5">
          <p className="flex items-center gap-2 text-sm font-medium">
            <FiMessageCircle className="text-accent" /> Ask about {person.firstName}
          </p>
          <span className="font-mono text-[11px] text-muted">{offline ? "search mode" : "AI · grounded"}</span>
        </div>

        <div ref={logRef} className="relative flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5" aria-live="polite" aria-busy={busy}>
          {messages.map((m, i) => (
            <div key={i} data-role={m.role} className={m.role === "user" ? "flex justify-end" : ""}>
              <div
                className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed ${
                  m.role === "user" ? "rounded-br-md bg-ink text-paper" : "rounded-bl-md bg-paper"
                }`}
              >
                {m.content}
              </div>
              {m.sources?.length > 0 && (
                <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 pl-1 text-xs text-muted">
                  Jump to:
                  {m.sources.map((s) => (
                    <a key={s.anchor} href={`#${s.anchor}`} className="link">
                      {s.topic}
                    </a>
                  ))}
                </p>
              )}
            </div>
          ))}
          {busy && (
            <div className="inline-flex gap-1 rounded-2xl rounded-bl-md bg-paper px-4 py-3" aria-label="Thinking">
              {[0, 150, 300].map((d) => (
                <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${d}ms` }} />
              ))}
            </div>
          )}
          {!asked && (
            <div className="flex flex-wrap gap-2 pt-1">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  className="min-h-[40px] rounded-full border border-line px-3.5 text-left text-sm transition-colors hover:border-accent hover:text-accent"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 border-t border-line p-3"
        >
          <label htmlFor="ask-input" className="sr-only">
            Your question
          </label>
          <input
            id="ask-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            autoComplete="off"
            placeholder={`e.g. What has ${person.firstName} built with LangGraph?`}
            className="min-h-[44px] flex-1 rounded-full border border-line bg-paper px-4 text-base outline-none placeholder:text-muted focus:border-accent"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send question"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-accent-ink transition-opacity disabled:opacity-40"
          >
            <FiArrowUp size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
