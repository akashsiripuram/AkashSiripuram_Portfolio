import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

// The hero's centrepiece: a small node graph of the configuration agent Akash
// built at Oracle. On load a signal runs once from the brief, through the Codex
// plugin, out to the four kinds of C2M component and into the finished utility,
// where the count climbs to 400+. Nodes can be dragged; "Run again" replays it.
// It is an illustration of how the agent works, labelled as such, not live output.

const NODES = {
  brief: { title: "Brief", detail: "Engineer describes the setup" },
  codex: { title: "Codex plugin", detail: "Custom skills plan every component" },
  rates: { title: "Rate schedules", detail: "C2M web services" },
  tariffs: { title: "Tariffs", detail: "C2M web services" },
  rules: { title: "Business rules", detail: "C2M web services" },
  batch: { title: "Batch jobs", detail: "C2M web services" },
  done: { title: "Configured utility", detail: "" },
};
const BRANCHES = ["rates", "tariffs", "rules", "batch"];
// In the narrow layout node widths follow the canvas width, so small phones don't overlap.
const TALL_WIDTH = { brief: "58%", codex: "58%", rates: "45%", tariffs: "45%", rules: "45%", batch: "45%", done: "62%" };
const EDGES = [["brief", "codex"], ...BRANCHES.map((b) => ["codex", b]), ...BRANCHES.map((b) => [b, "done"])];

// Positions are percentages of the canvas, one layout for wide and one for narrow canvases.
const LAYOUTS = {
  wide: { brief: [12, 30], codex: [31, 58], rates: [58, 13], tariffs: [58, 38], rules: [58, 62], batch: [58, 87], done: [86, 50] },
  tall: { brief: [50, 8], codex: [50, 26], rates: [26, 46], tariffs: [74, 46], rules: [26, 64], batch: [74, 64], done: [50, 87] },
};

// Which nodes light up at each phase of the run.
const PHASES = [["brief"], ["brief", "codex"], ["brief", "codex", ...BRANCHES], ["brief", "codex", ...BRANCHES, "done"]];
const PHASE_MS = 750;
const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function edgePath([x1, y1], [x2, y2], tall) {
  // Curves leave along the main direction of travel: sideways when wide, downwards when tall.
  if (tall) {
    const my = (y1 + y2) / 2;
    return `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
  }
  const mx = (x1 + x2) / 2;
  return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
}

export default function AgentGraph() {
  const boxRef = useRef(null);
  const [size, setSize] = useState({ w: 560, h: 440 });
  const tall = size.w < 520;
  const [moved, setMoved] = useState({}); // nodes the visitor has dragged, per layout
  const [phase, setPhase] = useState(-1);
  const [run, setRun] = useState(0);
  const [count, setCount] = useState(0);
  const drag = useRef(null);

  const layoutKey = tall ? "tall" : "wide";
  const pos = (id) => moved[layoutKey]?.[id] ?? LAYOUTS[layoutKey][id];
  const px = (id) => [(pos(id)[0] / 100) * size.w, (pos(id)[1] / 100) * size.h];

  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Play once when the graph first comes into view (or show the end state for reduced motion).
  useEffect(() => {
    if (reducedMotion()) {
      setPhase(PHASES.length - 1);
      setCount(400);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setRun(1);
        io.disconnect();
      }
    }, { threshold: 0.35 });
    if (boxRef.current) io.observe(boxRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!run) return;
    setCount(0);
    setPhase(0);
    const timers = PHASES.slice(1).map((_, i) => setTimeout(() => setPhase(i + 1), PHASE_MS * (i + 1)));
    return () => timers.forEach(clearTimeout);
  }, [run]);

  // Count up to 400 once the signal reaches the configured utility.
  useEffect(() => {
    if (phase !== PHASES.length - 1 || count >= 400) return;
    const id = requestAnimationFrame(() => setCount((c) => Math.min(400, c + 9)));
    return () => cancelAnimationFrame(id);
  }, [phase, count]);

  const onPointerDown = useCallback((id, e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id };
  }, []);
  const onPointerMove = useCallback(
    (e) => {
      if (!drag.current) return;
      const r = boxRef.current.getBoundingClientRect();
      const x = Math.min(92, Math.max(8, ((e.clientX - r.left) / r.width) * 100));
      const y = Math.min(93, Math.max(7, ((e.clientY - r.top) / r.height) * 100));
      setMoved((m) => ({ ...m, [layoutKey]: { ...m[layoutKey], [drag.current.id]: [x, y] } }));
    },
    [layoutKey]
  );
  const endDrag = useCallback(() => (drag.current = null), []);

  const lit = new Set(PHASES[phase] || []);
  // Nodes that lit up in this phase: the signal travels only along edges into them.
  const arriving = new Set((PHASES[phase] || []).filter((id) => !(PHASES[phase - 1] || []).includes(id)));
  const finished = phase === PHASES.length - 1;

  return (
    <figure className="w-full">
      <div
        ref={boxRef}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`drafting-grid relative w-full overflow-hidden rounded-xl border border-line ${tall ? "aspect-[2/3]" : "aspect-[5/4]"}`}
        aria-hidden="true"
      >
        <svg className="absolute inset-0 size-full" width={size.w} height={size.h}>
          {EDGES.map(([a, b]) => {
            const d = edgePath(px(a), px(b), tall);
            const on = lit.has(a) && lit.has(b);
            return (
              <g key={`${a}-${b}-${layoutKey}`}>
                <path d={d} fill="none" stroke="var(--c-line)" strokeWidth="1.5" />
                <path
                  d={d}
                  fill="none"
                  stroke="var(--c-blue)"
                  strokeWidth="1.75"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset={on ? 0 : 1}
                  style={{ transition: `stroke-dashoffset ${PHASE_MS}ms ease-out` }}
                />
                {on && run > 0 && arriving.has(b) && (
                  <circle key={`p${run}-${phase}`} r="4" fill="var(--c-amber)">
                    <animateMotion dur={`${PHASE_MS}ms`} path={d} fill="freeze" />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {Object.entries(NODES).map(([id, node]) => {
          const [x, y] = px(id);
          const isDone = id === "done";
          const on = lit.has(id);
          return (
            <div
              key={id}
              onPointerDown={(e) => onPointerDown(id, e)}
              style={{ left: x, top: y, touchAction: "none", width: tall ? TALL_WIDTH[id] : undefined }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-grab rounded-lg border px-3 py-2 shadow-[0_1px_0_var(--c-line)] transition-colors duration-300 select-none active:cursor-grabbing ${
                tall ? "" : isDone ? "w-[8.25rem]" : "w-[6.75rem]"
              } ${
                isDone && finished
                  ? "border-blue bg-blue text-on-blue"
                  : on
                    ? "border-blue bg-sheet text-ink"
                    : "border-line bg-sheet text-ink-soft"
              }`}
            >
              <p className="text-[0.8rem] leading-tight font-semibold">{node.title}</p>
              {isDone ? (
                <p className="mt-0.5 leading-tight">
                  <span className="tabular block text-2xl font-extrabold tracking-tight">
                    {count}
                    {count >= 400 ? "+" : ""}
                  </span>
                  <span className="text-[0.72rem]">components in about an hour</span>
                </p>
              ) : (
                <p className="mt-0.5 text-[0.7rem] leading-snug opacity-80">{node.detail}</p>
              )}
            </div>
          );
        })}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm text-ink-soft">
        <span>How my configuration agent at Oracle works. An illustration; drag the nodes around.</span>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="min-h-11 font-semibold text-blue underline decoration-blue/40 underline-offset-4 hover:decoration-blue"
        >
          Run again
        </button>
      </figcaption>
      <p className="sr-only">
        The agent reads an engineer&apos;s brief, a Codex plugin with custom skills plans the work, then it creates rate schedules, tariffs,
        business rules and batch jobs through Oracle Utilities C2M web services, configuring more than 400 components in about an hour
        instead of days.
      </p>
    </figure>
  );
}
