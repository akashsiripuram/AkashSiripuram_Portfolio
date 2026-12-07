import Whoami from "./Whoami.jsx";
import RecruiterJson from "./RecruiterJson.jsx";

// The opening screen as a split terminal (like tmux): who I am on the left,
// the recruiter summary on the right. Panes stack on phones.
export default function Hero() {
  return (
    <section id="about" aria-label="About" className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
      <div className="min-w-0 px-4 pt-8 pb-10 sm:px-8 sm:pt-10 sm:pb-12">
        <Whoami />
      </div>
      <div className="min-w-0 border-t border-line bg-panel/60 px-4 pt-8 pb-10 sm:px-8 sm:pt-10 lg:border-t-0 lg:border-l">
        <RecruiterJson />
      </div>
    </section>
  );
}
