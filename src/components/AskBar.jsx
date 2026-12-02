import { useEffect, useState } from "react";
import Icon from "./Icon.jsx";
import { useAsk } from "../lib/ask.js";
import { starterQuestions } from "../content/site.js";

// Search-style box in the hero. Typing a question (or tapping a suggestion)
// opens the Ask panel with it. The placeholder cycles through examples.
export default function AskBar() {
  const openAsk = useAsk();
  const [text, setText] = useState("");
  const [hint, setHint] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setHint((h) => (h + 1) % starterQuestions.length), 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <form
      className="rise rise-3 mt-8 max-w-xl"
      onSubmit={(e) => {
        e.preventDefault();
        openAsk(text);
        setText("");
      }}
    >
      <label htmlFor="ask-bar" className="label">
        Ask my portfolio · AI
      </label>
      <div className="mt-2 flex items-center gap-2 rounded-full border border-rule bg-card p-1.5 pl-4 shadow-[0_8px_30px_-18px_rgb(0_0_0/0.35)] transition-colors focus-within:border-brand">
        <Icon name="chat" className="text-brand" />
        <input
          id="ask-bar"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={500}
          autoComplete="off"
          enterKeyHint="send"
          placeholder={starterQuestions[hint]}
          className="min-h-10 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-soft"
        />
        <kbd className="hidden rounded-md border border-rule px-1.5 py-0.5 font-mono text-[11px] text-soft lg:inline">/</kbd>
        <button type="submit" aria-label="Ask" className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-on-brand">
          <Icon name="up" size={17} />
        </button>
      </div>
    </form>
  );
}
