import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiCode } from "react-icons/fi";
import { person } from "../data/profile.js";

export default function Contact() {
  const links = [
    { label: "LinkedIn", href: person.links.linkedin, icon: FiLinkedin },
    { label: "GitHub", href: person.links.github, icon: FiGithub },
    { label: "LeetCode", href: person.links.leetcode, icon: FiCode },
  ];
  return (
    <footer id="contact" className="border-t border-line bg-surface">
      <div className="wrap py-16 sm:py-24">
        <p className="eyebrow">Contact</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight sm:text-5xl">
          Hiring for an SDE or AI engineering role? Let&apos;s talk.
        </h2>
        <a
          href={`mailto:${person.email}`}
          className="mt-8 inline-flex max-w-full items-center gap-3 break-all font-display text-xl text-accent underline decoration-accent/30 underline-offset-8 transition-colors hover:decoration-accent sm:text-3xl"
        >
          <FiMail className="shrink-0" /> {person.email}
        </a>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={person.resumeUrl} target="_blank" rel="noreferrer" className="btn-primary">
            View resume <FiArrowUpRight />
          </a>
          {links.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="btn-ghost">
              <Icon /> {label}
            </a>
          ))}
        </div>
        <p className="mt-16 text-sm text-muted">
          © {new Date().getFullYear()} {person.name} · {person.location}
        </p>
      </div>
    </footer>
  );
}
