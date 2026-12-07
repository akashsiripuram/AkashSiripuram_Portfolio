import { useState } from "react";
import { me, numbers } from "../content/site.js";
import { useAsk } from "../lib/ask.js";

// Full-width blueprint panel with the headline set very large. The career story
// starts right below; the question box opens the chat with the visitor's question.
export default function Hero() {
  const openAsk = useAsk();
  const [q, setQ] = useState("");
  return (
    <section id="top" className="drafting-grid-dark text-[#e8ecf7]">
      <div className="page pt-14 pb-16 sm:pt-24 sm:pb-24">
        <h1 className="max-w-[14ch] text-[clamp(2.9rem,9vw,7.25rem)] leading-[0.95] font-extrabold tracking-[-0.045em]">{me.headline}</h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="measure text-lg text-[#a3aecb] sm:text-xl">{me.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={me.resume} target="_blank" rel="noreferrer" className="button bg-[#e8ecf7] text-[#0e1630] hover:bg-[#f5b44f]">
                Read my resume
              </a>
              <a href={`mailto:${me.email}`} className="button border-[1.5px] border-[#2a3866] text-[#e8ecf7] hover:border-[#9aabff]">
                Email me
              </a>
            </div>
            <p className="mt-5 flex items-center gap-2.5 text-[0.95rem] text-[#a3aecb]">
              <span className="size-2.5 shrink-0 rounded-full bg-[#f5b44f]" aria-hidden="true" />
              {me.status}
            </p>
          </div>
          <form
            className="lg:col-span-5"
            onSubmit={(e) => {
              e.preventDefault();
              openAsk(q);
              setQ("");
            }}
          >
            <label htmlFor="hero-ask" className="block font-semibold">
              Short on time? Ask about my work.
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="hero-ask"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                maxLength={500}
                autoComplete="off"
                enterKeyHint="send"
                placeholder="What did he build at Oracle?"
                className="min-h-12 min-w-0 flex-1 rounded-lg border border-[#2a3866] bg-[#131d3b] px-4 text-base text-[#e8ecf7] outline-none placeholder:text-[#7c89b3] focus:border-[#9aabff]"
              />
              <button type="submit" className="button shrink-0 bg-[#9aabff] text-[#0e1630] hover:bg-[#f5b44f]">
                Ask
              </button>
            </div>
            <p className="mt-2 text-sm text-[#7c89b3]">Answers only from this page. Press / anywhere.</p>
          </form>
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-y-6 border-t border-[#2a3866] pt-6 sm:grid-cols-4">
          {numbers.map((x, i) => (
            <div key={x.n} className={i % 2 ? "border-l border-[#2a3866] pl-4 sm:pl-5" : "pr-4 sm:border-l sm:border-[#2a3866] sm:pl-5 sm:first:border-0 sm:first:pl-0"}>
              <dt className="tabular text-3xl font-extrabold tracking-tight">{x.n}</dt>
              <dd className="mt-1 text-sm leading-snug text-[#a3aecb]">{x.short}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
