import { useCallback, useEffect, useState } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Section from "./components/Section.jsx";
import CaseStudy from "./components/CaseStudy.jsx";
import CompactCase from "./components/CompactCase.jsx";
import Projects from "./components/Projects.jsx";
import AskPanel from "./components/AskPanel.jsx";
import Experience from "./components/Experience.jsx";
import Credentials from "./components/Credentials.jsx";
import Contact from "./components/Contact.jsx";
import Icon from "./components/Icon.jsx";
import { AskContext } from "./lib/ask.js";
import { me, work } from "./content/site.js";

// Floating shortcut to the Ask panel, shown once the hero is off screen.
function AskButton({ onOpen, hidden }) {
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top");
    const footer = document.getElementById("contact");
    const onScreen = new Set();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? onScreen.add(e.target.id) : onScreen.delete(e.target.id);
      setPastHero(onScreen.size === 0);
    });
    [hero, footer].forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const show = pastHero && !hidden;
  return (
    <button
      type="button"
      onClick={() => onOpen()}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed right-4 bottom-5 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-text px-5 text-sm font-medium text-bg shadow-lg transition sm:right-6 ${
        show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <Icon name="chat" /> Ask about {me.short}
    </button>
  );
}

// Reveals elements marked data-reveal as they scroll into view. The "js" class
// is added first so content stays visible if JavaScript never runs.
function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  useReveal();
  const [askOpen, setAskOpen] = useState(false);
  const [pending, setPending] = useState(null);

  // Open the panel, optionally sending a question straight away.
  const openAsk = useCallback((question) => {
    if (typeof question === "string" && question.trim()) setPending({ text: question, id: Date.now() });
    setAskOpen(true);
  }, []);
  const closeAsk = useCallback(() => setAskOpen(false), []);

  // Shortcuts: "/" opens the panel; a #ask link (e.g. shared URL) opens it too.
  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        openAsk();
      }
    };
    const onHash = () => window.location.hash === "#ask" && openAsk();
    onHash();
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
    };
  }, [openAsk]);

  return (
    <AskContext.Provider value={openAsk}>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-text focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to work
      </a>
      <Nav />
      <main>
        <Hero />
        <Section id="work" label="Selected work" title="Case studies" lead="Production work at Oracle first, then products I've shipped.">
          {work
            .filter((w) => !w.compact)
            .map((item, i) => (
              <CaseStudy key={item.slug} item={item} number={i + 1} />
            ))}
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {work
              .filter((w) => w.compact)
              .map((item) => (
                <CompactCase key={item.slug} item={item} />
              ))}
          </div>
          <Projects />
        </Section>
        <Section id="experience" label="Experience" title="Where I've worked">
          <Experience />
        </Section>
        <Section id="credentials" label="Credentials" title="Wins and education">
          <Credentials />
        </Section>
      </main>
      <Contact />
      <AskButton onOpen={openAsk} hidden={askOpen} />
      <AskPanel open={askOpen} onClose={closeAsk} pending={pending} />
    </AskContext.Provider>
  );
}
