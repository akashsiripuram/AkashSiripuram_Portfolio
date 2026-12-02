import { useEffect, useState } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Section from "./components/Section.jsx";
import CaseStudy from "./components/CaseStudy.jsx";
import CompactCase from "./components/CompactCase.jsx";
import Projects from "./components/Projects.jsx";
import Ask from "./components/Ask.jsx";
import Experience from "./components/Experience.jsx";
import Credentials from "./components/Credentials.jsx";
import Contact from "./components/Contact.jsx";
import Icon from "./components/Icon.jsx";
import { me, work } from "./content/site.js";

// Floating shortcut to the chat, hidden over the hero, the chat itself and the footer.
function AskButton() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScreen = new Set();
    const watch = ["top", "ask", "contact"].map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? onScreen.add(e.target.id) : onScreen.delete(e.target.id);
      setShow(onScreen.size === 0);
    });
    watch.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <a
      href="#ask"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed right-4 bottom-5 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-text px-5 text-sm font-medium text-bg shadow-lg transition sm:right-6 ${
        show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <Icon name="chat" /> Ask about {me.short}
    </a>
  );
}

export default function App() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-text focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to work
      </a>
      <Nav />
      <main>
        <Hero />
        <Section
          id="work"
          label="Selected work"
          title="Case studies"
          lead="Production work at Oracle first, then products I've shipped."
        >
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
        <Section id="ask" label="Ask my portfolio" title={`Ask anything about ${me.short}`}>
          <Ask />
        </Section>
        <Section id="experience" label="Experience" title="Where I've worked">
          <Experience />
        </Section>
        <Section id="credentials" label="Credentials" title="Wins and education">
          <Credentials />
        </Section>
      </main>
      <Contact />
      <AskButton />
    </>
  );
}
