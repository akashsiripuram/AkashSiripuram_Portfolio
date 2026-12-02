import { useState } from "react";
import Icon from "./Icon.jsx";
import { me } from "../content/site.js";

// Copies the email address, for visitors without a mail app set up.
function CopyEmail() {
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
    <button type="button" onClick={copy} className="btn btn-line" aria-live="polite">
      {copied ? "Copied ✓" : "Copy email"}
    </button>
  );
}

export default function Contact() {
  return (
    <footer id="contact" className="border-t border-rule bg-card">
      <div className="container-page py-16 sm:py-24" data-reveal>
        <p className="label">Contact</p>
        <h2 className="mt-3 max-w-3xl font-serif text-3xl font-semibold tracking-tight sm:text-5xl">
          Hiring for an SDE or AI engineering role? Let&apos;s talk.
        </h2>
        <a
          href={`mailto:${me.email}`}
          className="mt-8 inline-flex max-w-full items-center gap-3 font-serif text-xl break-all text-brand underline decoration-brand/30 underline-offset-8 hover:decoration-brand sm:text-3xl"
        >
          <Icon name="mail" size={24} /> {me.email}
        </a>
        <p className="mt-10 flex flex-wrap gap-3">
          <a href={me.resume} target="_blank" rel="noreferrer" className="btn btn-solid">
            View resume <Icon name="arrow" />
          </a>
          <CopyEmail />
          <a href={me.linkedin} target="_blank" rel="noreferrer" className="btn btn-line">
            <Icon name="linkedin" /> LinkedIn
          </a>
          <a href={me.github} target="_blank" rel="noreferrer" className="btn btn-line">
            <Icon name="github" /> GitHub
          </a>
          <a href={me.leetcode} target="_blank" rel="noreferrer" className="btn btn-line">
            <Icon name="code" /> LeetCode
          </a>
        </p>
        <p className="mt-16 text-sm text-soft">
          © {new Date().getFullYear()} {me.name} · {me.city}
        </p>
      </div>
    </footer>
  );
}
