import { useCallback, useEffect, useState } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import CaseStudy from "./components/CaseStudy.jsx";
import Story from "./components/Story.jsx";
import { SideProjects } from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import AskPanel from "./components/AskPanel.jsx";
import { AskContext } from "./lib/ask.js";
import { work } from "./content/site.js";

function Section({ id, title, children }) {
  return (
    <section id={id} className="page pt-16 pb-4 sm:pt-24">
      <h2 className="text-[2rem] font-extrabold tracking-[-0.03em] sm:text-5xl">{title}</h2>
      <div className="mt-8 sm:mt-10">{children}</div>
    </section>
  );
}

export default function App() {
  const [askOpen, setAskOpen] = useState(false);
  const [pending, setPending] = useState(null);

  // Opens the chat panel, optionally sending a question straight away.
  const openAsk = useCallback((question) => {
    if (typeof question === "string" && question.trim()) setPending({ text: question, id: Date.now() });
    setAskOpen(true);
  }, []);
  const closeAsk = useCallback(() => setAskOpen(false), []);

  // "/" opens the chat from anywhere; so does a link ending in #ask.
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
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to my projects
      </a>
      <Nav />
      <main>
        <Hero />
        <Story />
        <Section id="work" title="Projects in detail">
          {work
            .filter((w) => !w.compact)
            .map((item) => (
              <CaseStudy key={item.slug} item={item} />
            ))}
          <SideProjects />
          <div className="h-12 sm:h-20" />
        </Section>
      </main>
      <Contact />
      <AskPanel open={askOpen} onClose={closeAsk} pending={pending} />
    </AskContext.Provider>
  );
}
