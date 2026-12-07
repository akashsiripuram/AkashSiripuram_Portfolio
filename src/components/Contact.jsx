import { useState } from "react";
import { me } from "../content/site.js";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(me.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${me.email}`;
    }
  }
  return (
    <div>
      <p className="measure text-xl font-medium sm:text-2xl">Hiring for an SDE or AI engineering role? I&apos;d like to hear about it.</p>
      <p className="mt-5 font-mono sm:text-lg">
        <a href={`mailto:${me.email}`} className="term-link break-all">
          {me.email}
        </a>
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={me.resume} target="_blank" rel="noreferrer" className="key key-main">
          ./resume.pdf
        </a>
        <button type="button" onClick={copy} aria-live="polite" className="key key-alt">
          {copied ? "copied ✓" : "copy email"}
        </button>
      </div>
      <dl className="mt-8 space-y-1.5 font-mono text-sm">
        {[
          ["linkedin", me.linkedin],
          ["github", me.github],
          ["leetcode", me.leetcode],
        ].map(([k, v]) => (
          <div key={k} className="flex gap-4">
            <dt className="w-20 shrink-0 text-dim">{k}</dt>
            <dd className="min-w-0">
              <a href={v} target="_blank" rel="noreferrer" className="term-link break-all">
                {v.replace(/^https:\/\/(www\.)?/, "")}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
