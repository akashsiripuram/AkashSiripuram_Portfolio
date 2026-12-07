import TopBar from "./components/TopBar.jsx";
import Whoami from "./components/Whoami.jsx";
import Block from "./components/Block.jsx";
import Highlights from "./components/Highlights.jsx";
import { FeaturedProjects, OtherProjects } from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import { Achievements, Skills } from "./components/Achievements.jsx";
import Shell from "./components/Shell.jsx";
import Contact from "./components/Contact.jsx";
import { me } from "./content/site.js";

// The whole page is one terminal session inside a window: each section is a
// command and its output, ending with a live prompt visitors can type into.
export default function App() {
  return (
    <>
      <a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-green focus:px-4 focus:py-2 focus:text-bg">
        Skip to projects
      </a>
      <TopBar />
      <main className="page py-6 sm:py-10">
        <div className="overflow-hidden rounded-lg border border-line bg-[#12171d] shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)]">
          <div className="flex items-center gap-2 border-b border-line bg-panel px-4 py-2.5" aria-hidden="true">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 truncate font-mono text-xs text-dim">akash@portfolio: ~ (zsh)</span>
          </div>
          <Whoami />
          <Block id="highlights" command="cat highlights.txt">
            <Highlights />
          </Block>
          <Block id="projects" command="ls projects/">
            <FeaturedProjects />
            <p className="mt-8 font-mono text-sm text-dim">$ ls side-projects/</p>
            <div className="mt-3">
              <OtherProjects />
            </div>
          </Block>
          <Block id="experience" command="cat experience.log">
            <Experience />
          </Block>
          <Block id="achievements" command="cat achievements.txt">
            <Achievements />
          </Block>
          <Block id="skills" command="skills --list">
            <Skills />
          </Block>
          <Block id="contact" command="contact">
            <Contact />
          </Block>
          <Block id="shell" command="# your turn: type a command or ask a question">
            <Shell />
          </Block>
        </div>
        <p className="mt-6 text-center font-mono text-xs text-dim">
          {me.name} · {me.city}
        </p>
      </main>
    </>
  );
}
