// One shell prompt line: akash@portfolio:~$ <command>
export default function Prompt({ children, as: Tag = "p" }) {
  return (
    <Tag className="font-mono text-[0.95rem] break-words sm:text-base">
      <span className="text-green">akash@portfolio</span>
      <span className="text-dim">:</span>
      <span className="text-blue">~</span>
      <span className="text-dim">$ </span>
      <span className="text-text">{children}</span>
    </Tag>
  );
}
