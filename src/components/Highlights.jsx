import { numbers } from "../content/site.js";

export default function Highlights() {
  return (
    <dl className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {numbers.map((x) => (
        <div key={x.n} className="bg-panel px-4 py-4">
          <dt className="tabular font-mono text-3xl font-semibold text-amber">{x.n}</dt>
          <dd className="mt-1 text-sm leading-snug text-dim">{x.text}</dd>
        </div>
      ))}
    </dl>
  );
}
