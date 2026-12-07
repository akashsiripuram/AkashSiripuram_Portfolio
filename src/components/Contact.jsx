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
    <footer id="contact" className="bg-ink text-paper">
      <div className="page py-16 sm:py-24">
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-[-0.025em] sm:text-5xl">Hiring for an SDE or AI engineering role? Let&apos;s talk.</h2>
        <p className="mt-8">
          <a href={`mailto:${me.email}`} className="text-xl font-bold break-all underline decoration-paper/40 underline-offset-[0.25em] hover:decoration-amber sm:text-3xl">
            {me.email}
          </a>
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={me.resume} target="_blank" rel="noreferrer" className="button bg-paper text-ink hover:bg-amber">
            Read my resume
          </a>
          <button type="button" onClick={copy} aria-live="polite" className="button border-[1.5px] border-paper/30 hover:border-paper">
            {copied ? "Email copied" : "Copy email"}
          </button>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
          {[
            ["LinkedIn", me.linkedin],
            ["GitHub", me.github],
            ["LeetCode", me.leetcode],
          ].map(([label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" className="inline-block py-1.5 underline decoration-paper/40 underline-offset-4 hover:decoration-amber">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-16 text-sm opacity-70">
          {me.name}, {me.city}. {new Date().getFullYear()}.
        </p>
      </div>
    </footer>
  );
}
