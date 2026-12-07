import Prompt from "./Prompt.jsx";

// A section of the session: the command that was "run", then its output.
export default function Block({ id, command, children }) {
  return (
    <section id={id} aria-label={command} className="border-t border-line px-4 py-10 first:border-0 sm:px-8 sm:py-12">
      <Prompt as="h2">{command}</Prompt>
      <div className="mt-5">{children}</div>
    </section>
  );
}
