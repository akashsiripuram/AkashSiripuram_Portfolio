import { useEffect, useRef, useState } from "react";
import { story, me } from "../content/site.js";
import { useAsk } from "../lib/ask.js";

// The scroll story. Akash's career is drawn as a metro map on a blueprint panel
// that stays pinned while chapters scroll past. Each chapter lights its station
// and draws the line to it; the last station, "Your team", is drawn dashed.
// Desktop: map pinned beside the chapters (vertical line).
// Phones: map pinned along the top (horizontal line).

// Station positions for each orientation, in SVG viewBox units.
const MAP = {
  vertical: {
    box: "0 0 100 150",
    at: { cvr: [24, 10], hack: [24, 34], eduwave: [64, 27], bob: [64, 41], guruji: [24, 60], tubegpt: [64, 72], intern: [24, 92], oracle: [24, 118], you: [24, 142] },
  },
  horizontal: {
    box: "0 0 240 74",
    at: { cvr: [12, 42], hack: [46, 42], eduwave: [26, 14], bob: [66, 14], guruji: [88, 42], tubegpt: [104, 66], intern: [136, 42], oracle: [180, 42], you: [226, 42] },
  },
};

const LABELS = {
  cvr: "CVR",
  hack: "Hackathons",
  eduwave: "EduWave, 1st",
  bob: "Bob, 3rd",
  guruji: "Digital Guruji",
  tubegpt: "TubeGPT",
  intern: "Oracle intern",
  oracle: "Oracle, 400+",
  you: "Your team?",
};

// Shorter labels for the small horizontal map on phones.
const SHORT = { eduwave: "EduWave", bob: "Bob" };

// Lines: [from, to, kind]. The main line is the career; branches are projects.
const LINES = [
  ["cvr", "hack", "main"],
  ["hack", "eduwave", "branch"],
  ["hack", "bob", "branch"],
  ["hack", "guruji", "main"],
  ["guruji", "tubegpt", "branch"],
  ["guruji", "intern", "main"],
  ["intern", "oracle", "main"],
  ["oracle", "you", "next"],
];

// Which chapter first lights each station.
const LIT_AT = {};
story.forEach((ch, i) => [ch.station, ...(ch.extra || [])].forEach((id) => (LIT_AT[id] = i)));

function route([x1, y1], [x2, y2]) {
  // Metro-style routing: a 45° run for the shorter distance, then a straight run.
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.min(Math.abs(dx), Math.abs(dy));
  const mx = x1 + Math.sign(dx) * d;
  const my = y1 + Math.sign(dy) * d;
  return `M${x1},${y1} L${mx},${my} L${x2},${y2}`;
}

function MetroMap({ active, vertical }) {
  const { box, at } = MAP[vertical ? "vertical" : "horizontal"];
  return (
    <svg viewBox={box} className="size-full" role="img" aria-label={`Career map, now showing: ${story[active].title}`}>
      {/* Faint full route, so visitors see where the story is going */}
      {LINES.map(([a, b, kind]) => (
        <path key={`ghost-${a}-${b}`} d={route(at[a], at[b])} fill="none" stroke="#2a3866" strokeWidth={kind === "main" ? 3 : 2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={kind === "next" ? "2 3" : undefined} />
      ))}
      {/* Drawn route, up to the current chapter */}
      {LINES.map(([a, b, kind]) => {
        const on = active >= LIT_AT[b];
        return (
          <path
            key={`on-${a}-${b}`}
            d={route(at[a], at[b])}
            fill="none"
            stroke={kind === "next" ? "#f5b44f" : kind === "main" ? "#9aabff" : "#6f86ff"}
            strokeWidth={kind === "main" ? 3 : 2}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="1"
            strokeDasharray={kind === "next" ? "0.04 0.05" : "1"}
            strokeDashoffset={on ? 0 : kind === "next" ? 0 : 1}
            opacity={kind === "next" && !on ? 0 : 1}
            className="transition-[stroke-dashoffset,opacity] duration-700 ease-out motion-reduce:transition-none"
          />
        );
      })}
      {Object.entries(at).map(([id, [x, y]]) => {
        const lit = active >= LIT_AT[id];
        const current = story[active].station === id || (story[active].extra || []).includes(id);
        const isYou = id === "you";
        const r = vertical ? (id === "oracle" ? 4.2 : 3.2) : id === "oracle" ? 4.6 : 3.6;
        const labelRight = vertical;
        const fs = vertical ? 4.6 : 6.4;
        return (
          <g key={id}>
            {current && (
              <circle cx={x} cy={y} r={r + 3} fill="none" stroke="#f5b44f" strokeWidth="1" className="origin-center animate-pulse motion-reduce:animate-none" style={{ transformBox: "fill-box" }} />
            )}
            <circle
              cx={x}
              cy={y}
              r={r}
              fill={lit ? (isYou ? "#f5b44f" : "#e8ecf7") : "#0e1630"}
              stroke={lit ? (isYou ? "#f5b44f" : "#9aabff") : "#2a3866"}
              strokeWidth="1.4"
              strokeDasharray={isYou && !lit ? "1.5 1.5" : undefined}
              className="transition-[fill,stroke] duration-500"
            />
            {(vertical || current || id === "oracle") && (
              <text
                x={labelRight ? x + r + 3 : x}
                y={labelRight ? y + fs * 0.35 : id === "eduwave" || id === "bob" ? y - r - 3 : y + r + fs + 1}
                textAnchor={labelRight ? "start" : "middle"}
                fontSize={fs}
                fontWeight={current ? 800 : 600}
                fill={current ? "#ffffff" : lit ? "#c9d2ee" : "#5b6a99"}
                className="transition-[fill] duration-500"
              >
                {vertical ? LABELS[id] : SHORT[id] || LABELS[id]}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Chapter({ ch, index, onActive }) {
  const ref = useRef(null);
  const openAsk = useAsk();
  useEffect(() => {
    const el = ref.current;
    // A chapter becomes active when it crosses the middle band of the viewport.
    const io = new IntersectionObserver(([e]) => e.isIntersecting && onActive(index), { rootMargin: "-45% 0px -45% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [index, onActive]);

  return (
    <article ref={ref} className="flex min-h-[72svh] flex-col justify-center py-12 lg:min-h-[85vh]">
      <p className="text-lg font-bold text-blue">{ch.when}</p>
      <h3 className="mt-2 text-[2.1rem] leading-[1.05] font-extrabold tracking-[-0.03em] sm:text-5xl">{ch.title}</h3>
      <p className="measure mt-5 text-lg text-ink-soft">{ch.text}</p>
      {ch.metric && (
        <p className="mt-8 flex items-baseline gap-3">
          <span className="tabular text-6xl font-extrabold tracking-[-0.04em] text-ink sm:text-7xl">{ch.metric[0]}</span>
          <span className="text-lg text-ink-soft">{ch.metric[1]}</span>
        </p>
      )}
      {ch.cta && (
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={me.resume} target="_blank" rel="noreferrer" className="button button-solid">
            Read my resume
          </a>
          <a href={`mailto:${me.email}`} className="button button-plain">
            Email me
          </a>
          <button type="button" onClick={() => openAsk()} className="button button-plain">
            Ask about my work
          </button>
        </div>
      )}
    </article>
  );
}

export default function Story() {
  const [active, setActive] = useState(0);
  return (
    <section id="story" aria-label="My story so far" className="relative">
      {/* Phones: map pinned along the top */}
      <div className="sticky top-16 z-20 border-b border-[#2a3866] bg-[#0e1630] px-2 py-2 lg:hidden">
        <div className="mx-auto h-[5.5rem] max-w-xl">
          <MetroMap active={active} vertical={false} />
        </div>
      </div>

      <div className="page grid gap-x-16 lg:grid-cols-12">
        {/* Desktop: map pinned beside the chapters */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="drafting-grid-dark sticky top-24 h-[calc(100vh-8rem)] max-h-[46rem] rounded-2xl p-6">
            <MetroMap active={active} vertical />
          </div>
        </div>
        <div className="lg:col-span-7">
          {story.map((ch, i) => (
            <Chapter key={ch.station} ch={ch} index={i} onActive={setActive} />
          ))}
        </div>
      </div>
    </section>
  );
}
