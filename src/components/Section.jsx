export default function Section({ id, label, title, lead, children }) {
  return (
    <section id={id} className="container-page border-t border-rule py-16 sm:py-24">
      <header data-reveal className="mb-10 max-w-2xl sm:mb-14">
        <p className="label">{label}</p>
        <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
        {lead && <p className="mt-4 text-lg leading-relaxed text-soft">{lead}</p>}
      </header>
      {children}
    </section>
  );
}
