import { useState } from "react";
import { useAsk } from "../lib/ask.js";
import { me } from "../content/site.js";

// A question box under the hero. Asking opens the chat panel with the answer.
export default function AskBar() {
  const openAsk = useAsk();
  const [text, setText] = useState("");
  return (
    <form
      className="mt-12 rounded-xl border border-line bg-sheet p-4 sm:p-5"
      onSubmit={(e) => {
        e.preventDefault();
        openAsk(text);
        setText("");
      }}
    >
      <label htmlFor="ask-bar" className="block font-semibold">
        Short on time? Ask about my work.
      </label>
      <p className="mt-1 text-sm text-ink-soft">Answers come only from what&apos;s on this page. Press / to open it from anywhere.</p>
      <div className="mt-3 flex gap-2">
        <input
          id="ask-bar"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={500}
          autoComplete="off"
          enterKeyHint="send"
          placeholder={`For example: what did ${me.short} build at Oracle?`}
          className="min-h-12 min-w-0 flex-1 rounded-lg border border-line bg-paper px-4 text-base outline-none placeholder:text-ink-soft/80 focus:border-blue"
        />
        <button type="submit" className="button button-solid shrink-0">
          Ask
        </button>
      </div>
    </form>
  );
}
