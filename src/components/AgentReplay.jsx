import { useEffect, useRef, useState } from "react";

// An animated, clearly labelled illustration of the Oracle C2M configuration
// agent: it walks through the kinds of components a utility setup needs and
// counts up to the real result (400+ components, days of work → about an hour).
// It plays once when scrolled into view; people who prefer reduced motion see
// the finished state straight away.

const STEPS = [
  ["read", "Read the configuration brief"],
  ["plan", "Plan components with custom skills"],
  ["call", "Rate schedules → C2M web services"],
  ["call", "Tariffs → C2M web services"],
  ["call", "Business rules → C2M web services"],
  ["call", "Batch jobs → C2M web services"],
];
const TOTAL = 400;
const STEP_MS = 650;

const prefersReducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export default function AgentReplay() {
  const [step, setStep] = useState(0); // how many steps have finished
  const [count, setCount] = useState(0);
  const [run, setRun] = useState(0); // bump to replay
  const boxRef = useRef(null);
  const started = useRef(false);
  const done = step >= STEPS.length;

  // Start the first run when the card scrolls into view.
  useEffect(() => {
    if (prefersReducedMotion()) {
      setStep(STEPS.length);
      setCount(TOTAL);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        setRun(1);
      }
    }, { threshold: 0.4 });
    if (boxRef.current) io.observe(boxRef.current);
    return () => io.disconnect();
  }, []);

  // Advance one step at a time.
  useEffect(() => {
    if (!run) return;
    setStep(0);
    setCount(0);
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setStep(i);
      if (i >= STEPS.length) clearInterval(timer);
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [run]);

  // Count components smoothly towards the share of steps finished.
  useEffect(() => {
    const target = Math.round((Math.max(0, step - 1) / (STEPS.length - 1)) * TOTAL);
    if (count === target) return;
    const id = requestAnimationFrame(() => setCount((c) => (c < target ? Math.min(target, c + 7) : target)));
    return () => cancelAnimationFrame(id);
  }, [step, count]);

  return (
    <figure
      ref={boxRef}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#1b1a17] text-[#ecebe5] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.55)]"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <p className="font-mono text-[11px] text-white/60">codex · c2m-config agent</p>
        <p className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[10px] text-white/60">illustration</p>
      </div>

      <ol className="space-y-2 px-4 py-4 font-mono text-[12.5px] leading-relaxed sm:px-5" aria-label="Agent steps">
        {STEPS.map(([kind, text], i) => {
          const state = i < step ? "done" : i === step && !done && run ? "active" : "todo";
          return (
            <li
              key={text}
              className={`flex items-start gap-2.5 transition-opacity duration-300 ${state === "todo" ? "opacity-30" : "opacity-100"}`}
            >
              <span className={`w-4 shrink-0 text-center ${state === "done" ? "text-emerald-400" : "text-[#f48a52]"}`}>
                {state === "done" ? "✓" : state === "active" ? "›" : "·"}
              </span>
              <span className={kind === "call" ? "text-white/85" : "text-white"}>
                {text}
                {state === "active" && <span className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-[#f48a52]" />}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="border-t border-white/10 px-4 py-4 sm:px-5">
        <div className="flex items-baseline justify-between">
          <p className="font-mono text-[11px] tracking-[0.12em] text-white/55 uppercase">Components configured</p>
          <p className="font-serif text-2xl font-semibold tabular-nums" aria-live="off">
            {count}
            {done ? "+" : ""}
          </p>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-[#f48a52] transition-[width] duration-300" style={{ width: `${(count / TOTAL) * 100}%` }} />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <p className="rounded-xl bg-white/5 px-3 py-2">
            <span className="block font-mono text-[10px] tracking-[0.12em] text-white/50 uppercase">By hand</span>
            <span className="text-white/70 line-through decoration-white/30">days</span>
          </p>
          <p className={`rounded-xl px-3 py-2 transition-colors duration-500 ${done ? "bg-emerald-400/15" : "bg-white/5"}`}>
            <span className="block font-mono text-[10px] tracking-[0.12em] text-white/50 uppercase">With the agent</span>
            <span className={done ? "font-semibold text-emerald-300" : "text-white/70"}>~1 hour</span>
          </p>
        </div>
        {done && run > 0 && (
          <button
            type="button"
            onClick={() => setRun((r) => r + 1)}
            className="mt-3 min-h-10 font-mono text-[11px] text-white/55 underline underline-offset-4 hover:text-white"
          >
            ↻ replay
          </button>
        )}
      </div>
      <figcaption className="sr-only">
        Illustration of the Codex configuration agent Akash built at Oracle: it configures 400+ Oracle Utilities C2M components through web
        services, turning days of manual work into about an hour.
      </figcaption>
    </figure>
  );
}
