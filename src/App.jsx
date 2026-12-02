import { useEffect, useState } from "react";
import { FiMessageCircle } from "react-icons/fi";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Section from "./components/Section.jsx";
import CaseStudy from "./components/CaseStudy.jsx";
import MoreProjects from "./components/MoreProjects.jsx";
import AskPortfolio from "./components/AskPortfolio.jsx";
import Experience from "./components/Experience.jsx";
import Recognition from "./components/Recognition.jsx";
import Contact from "./components/Contact.jsx";
import { caseStudies, nowBuilding, person } from "./data/profile.js";

// Floating "Ask" button: shown after the hero, hidden while the chat or footer is on screen.
function AskLauncher() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const visible = new Set();
    const hero = document.getElementById("top");
    const targets = ["top", "ask", "contact"].map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
      setShow(visible.size === 0 && hero != null);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);
  return (
    <a
      href="#ask"
      aria-label={`Ask a question about ${person.firstName}`}
      className={`fixed bottom-5 right-4 z-30 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper shadow-lg transition-all sm:right-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <FiMessageCircle /> Ask about {person.firstName}
    </a>
  );
}

export default function App() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <Section
          id="work"
          eyebrow="Selected work"
          title="Case studies"
          intro="Four projects, each with the problem, what I built and what changed. Production work at Oracle first, then products I've shipped."
        >
          {caseStudies.map((s, i) => (
            <CaseStudy key={s.id} study={s} index={i} />
          ))}
          <p className="mt-4 rounded-2xl border border-dashed border-line px-5 py-4 text-sm text-muted sm:px-6">
            <span className="font-medium text-ink">Now building at Oracle: </span>
            {nowBuilding.replace(/^At Oracle I'm currently building /, "")}
          </p>
          <MoreProjects />
        </Section>
        <Section id="ask" eyebrow="Ask my portfolio" title={`Ask anything about ${person.firstName}`}>
          <AskPortfolio />
        </Section>
        <Section id="experience" eyebrow="Experience" title="Where I've worked">
          <Experience />
        </Section>
        <Section id="recognition" eyebrow="Recognition" title="Wins, education and skills">
          <Recognition />
        </Section>
      </main>
      <Contact />
      <AskLauncher />
    </>
  );
}
