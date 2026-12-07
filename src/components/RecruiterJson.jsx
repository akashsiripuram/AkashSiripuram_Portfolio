import { useState } from "react";
import { recruiter, me } from "../content/site.js";

// recruiter.json: everything a recruiter screens for, in one colour-coded glance.
// Keys in blue, strings in soft white, numbers in amber, punctuation dimmed.
// Only results are highlighted: 400+, 80%, 9.18, 10+, and a leading count like "5 hackathon wins".
const NUM = /(\b\d+\.\d+\b|\b\d+[+%]|^\d+\b)/g;

function Str({ text }) {
  // Highlight numbers inside strings (400+, 80%, 9.18) so results stand out.
  const parts = text.split(NUM);
  return (
    <span className="text-text">
      <span className="text-dim">&quot;</span>
      {parts.map((p, i) => (i % 2 ? <span key={i} className="text-amber">{p}</span> : p))}
      <span className="text-dim">&quot;</span>
    </span>
  );
}

function asText() {
  return recruiter.map(([k, v]) => `${k.replace(/_/g, " ")}: ${Array.isArray(v) ? v.join(", ") : v}`).join("\n") + `\nemail: ${me.email}`;
}

export default function RecruiterJson() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(asText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard blocked: the summary is still on screen to select. */
    }
  }
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <p className="min-w-0 font-mono text-[0.95rem] break-words sm:text-base sm:whitespace-nowrap">
          <span className="text-green">akash@portfolio</span>
          <span className="text-dim">:</span>
          <span className="text-blue">~</span>
          <span className="text-dim">$ </span>
          cat recruiter.json
        </p>
        <button type="button" onClick={copy} aria-live="polite" className="min-h-9 shrink-0 rounded border border-line px-2.5 font-mono text-xs text-dim hover:border-blue hover:text-blue">
          {copied ? "copied" : "copy"}
        </button>
      </div>
      <pre className="mt-4 font-mono text-[0.8rem] leading-[1.7] whitespace-pre-wrap break-words sm:text-[0.85rem]">
        <span className="text-dim">{"{"}</span>
        {"\n"}
        {recruiter.map(([key, value], i) => (
          <span key={key}>
            {"  "}
            <span className="text-blue">&quot;{key}&quot;</span>
            <span className="text-dim">: </span>
            {Array.isArray(value) ? (
              value.join(", ").length > 46 && key !== "core_stack" ? (
                <>
                  <span className="text-dim">[</span>
                  {"\n"}
                  {value.map((v, j) => (
                    <span key={v}>
                      {"    "}
                      <Str text={v} />
                      {j < value.length - 1 && <span className="text-dim">,</span>}
                      {"\n"}
                    </span>
                  ))}
                  {"  "}
                  <span className="text-dim">]</span>
                </>
              ) : (
                <>
                  <span className="text-dim">[</span>
                  {value.map((v, j) => (
                    <span key={v}>
                      <Str text={v} />
                      {j < value.length - 1 && <span className="text-dim">, </span>}
                    </span>
                  ))}
                  <span className="text-dim">]</span>
                </>
              )
            ) : (
              <Str text={value} />
            )}
            {i < recruiter.length - 1 && <span className="text-dim">,</span>}
            {"\n"}
          </span>
        ))}
        <span className="text-dim">{"}"}</span>
      </pre>
    </div>
  );
}
