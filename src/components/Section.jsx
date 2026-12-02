export default function Section({ id, eyebrow, title, intro, children, className = "" }) {
  return (
    <section id={id} className={`wrap border-t border-line py-16 sm:py-24 ${className}`}>
      <div className="mb-10 max-w-2xl sm:mb-14">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
        {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
      {children}
    </section>
  );
}
