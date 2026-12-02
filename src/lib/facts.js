// Third-person facts about Akash, built from src/content/site.js.
// The API sends them to Claude as its only source; the browser searches them
// when the API isn't reachable.
import { me, numbers, work, building, projects, jobs, clubs, wins, credentials, stack } from "../content/site.js";

const he = (s) =>
  s
    .replace(/\bI'm\b/g, "he is")
    .replace(/\bI've\b/g, "he has")
    .replace(/\bI\b/g, "he")
    .replace(/\bmy\b/g, "his")
    .replace(/\bMy\b/g, "His");

export function facts() {
  const out = [];
  const add = (section, anchor, text) => out.push({ section, anchor, text: he(text) });

  add(
    "About",
    "top",
    `${me.name} is an ${me.title} at ${me.org}, based in ${me.city}, working on Oracle Utilities Customer to Meter (C2M). He builds agentic automation with Codex, LangGraph and LangChain on top of enterprise billing systems, and ships full-stack products with React, Node.js and FastAPI.`
  );
  add("Availability", "contact", `${me.status}. Email: ${me.email}. LinkedIn: ${me.linkedin}. GitHub: ${me.github}. Resume: ${me.resume}.`);
  numbers.forEach((x) => add("Highlights", "top", `${x.n}: ${x.text}.`));

  work.forEach((w) => {
    add(w.name, w.slug, `${w.name} (${w.tag}): ${w.oneLiner}`);
    add(w.name, w.slug, `The problem ${w.name} solves: ${w.problem}`);
    [...w.did, ...(w.more || [])].forEach((d) => add(w.name, w.slug, d));
    add(w.name, w.slug, `${w.name} results: ${w.results.map(([a, b]) => `${a} ${b}`).join("; ")}. Tech: ${w.tech.join(", ")}.`);
    w.links.forEach(([label, href]) => add(w.name, w.slug, `${w.name} ${label.toLowerCase()}: ${href}`));
  });
  add("Current work", "oracle", `He is currently building ${building}.`);

  projects.forEach((p) =>
    add(p.name, "projects", `${p.name}: ${p.what} Tech: ${p.tech}. Code: ${p.code}${p.live ? `. Live: ${p.live}` : ""}.`)
  );

  jobs.forEach((j) => {
    const s = `${j.role}, ${j.org}`;
    add(s, "experience", `${j.role} at ${j.org} (${j.where}), ${j.when}.`);
    j.did.forEach((d) => add(s, "experience", d));
  });
  clubs.forEach((c) => add(c.org, "experience", `${c.role} at ${c.org}, ${c.when}: ${c.what}`));

  add("Hackathons", "credentials", `${wins.headline} entered.`);
  wins.list.forEach((w) => add("Hackathons", "credentials", `${w.place} place at ${w.event} (${w.detail}), ${w.when}.`));
  add("Education", "credentials", `${credentials.degree}, ${credentials.school}, ${credentials.years}, CGPA ${credentials.cgpa}.`);
  add("Certification", "credentials", credentials.cert);
  add("Competitive programming", "credentials", credentials.dsa);
  stack.forEach(([group, items]) => add("Skills", "credentials", `${group}: ${items}.`));

  return out;
}

export function factSheet() {
  const groups = new Map();
  for (const f of facts()) groups.set(f.section, [...(groups.get(f.section) || []), f.text]);
  return [...groups].map(([section, lines]) => `## ${section}\n${lines.map((l) => `- ${l}`).join("\n")}`).join("\n\n");
}

// ---------- offline search (used when /api/ask is unavailable) ----------
const IGNORE = new Set(
  "a an and are about any as at be been by can could did do does for from had has have he her him his how i in is it its know me my of on or please tell than that the their them there they this to used was were what when where which who why will with would you your akash siripuram".split(" ")
);
const RELATED = {
  ai: ["agent", "agents", "agentic", "langgraph", "langchain", "rag", "codex", "llm", "gemini"],
  agent: ["agents", "agentic", "langgraph", "codex"],
  agents: ["agent", "agentic", "langgraph", "codex"],
  oracle: ["c2m", "codex", "langgraph"],
  hire: ["roles", "open", "email"],
  hiring: ["roles", "open", "email"],
  job: ["roles", "open"],
  available: ["roles", "open"],
  availability: ["roles", "open"],
  contact: ["email", "linkedin"],
  won: ["hackathon", "place"],
  win: ["hackathon", "place"],
  wins: ["hackathon", "place"],
  awards: ["hackathon", "place", "certification"],
  college: ["cgpa", "education"],
  education: ["cgpa", "college"],
  frontend: ["react", "next.js"],
  backend: ["node.js", "express", "fastapi"],
  resume: ["resume"],
  cv: ["resume"],
};

const words = (s) => s.toLowerCase().replace(/[^a-z0-9.+#-]+/g, " ").split(" ").filter((w) => w && !IGNORE.has(w));
const hasWord = (hay, w) => new RegExp(`(^|[^a-z0-9])${w.replace(/[.+#]/g, "\\$&")}([^a-z0-9]|$)`).test(hay);

export function search(question, limit = 3) {
  const asked = words(question);
  const scored = facts().map((f) => {
    const hay = `${f.section} ${f.text}`.toLowerCase();
    let score = 0;
    for (const w of asked) {
      if (hasWord(hay, w)) score += 2;
      for (const r of RELATED[w] || []) if (hasWord(hay, r)) score += 1;
    }
    return { ...f, score };
  });
  const top = Math.max(0, ...scored.map((f) => f.score));
  if (top < 2) return [];
  return scored
    .filter((f) => f.score >= Math.max(2, top * 0.6) && f.section !== "About")
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function searchAnswer(question) {
  const hits = search(question);
  if (!hits.length) {
    return `I couldn't find that on this site. Try asking about his work at Oracle, his AI projects, hackathons, skills or availability — or email ${me.email}.`;
  }
  return hits.map((h) => `• ${h.text}`).join("\n");
}
