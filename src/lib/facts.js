// Third-person facts about Akash, built from src/content/site.js.
// The API sends them to Claude as its only source; the browser searches them
// when the API isn't reachable.
import { me, numbers, work, building, projects, jobs, clubs, awards, wins, credentials, stack } from "../content/site.js";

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
    "about",
    `${me.name} is an ${me.title} at ${me.org}, based in ${me.city}, working on Oracle Utilities Customer to Meter (C2M). He builds agentic automation with Codex, LangGraph and LangChain on top of enterprise billing systems, and ships full-stack products with React, Node.js and FastAPI.`
  );
  add("Availability", "contact", `${me.status}. Email: ${me.email}. LinkedIn: ${me.linkedin}. GitHub: ${me.github}. Resume: ${me.resume}.`);
  numbers.forEach((x) => add("Highlights", "about", `${x.n}: ${x.text}.`));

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

  awards.forEach((a) => add("Awards", "achievements", `${a.name} at ${a.org}.${a.detail ? " " + a.detail : ""}`));
  add("Hackathons", "achievements", `${wins.headline} entered.`);
  wins.list.forEach((w) => add("Hackathons", "achievements", `${w.place} place at ${w.event} (${w.detail}), ${w.when}.`));
  add("Education", "achievements", `${credentials.degree}, ${credentials.school}, ${credentials.years}, CGPA ${credentials.cgpa}.`);
  add("Certification", "achievements", credentials.cert);
  add("Competitive programming", "achievements", credentials.dsa);
  stack.forEach(([group, items]) => add("Skills", "achievements", `${group}: ${items}.`));

  return out;
}

export function factSheet() {
  const groups = new Map();
  for (const f of facts()) groups.set(f.section, [...(groups.get(f.section) || []), f.text]);
  return [...groups].map(([section, lines]) => `## ${section}\n${lines.map((l) => `- ${l}`).join("\n")}`).join("\n\n");
}

// ---------- offline search (used when /api/ask is unavailable) ----------
// A small keyword search with typo tolerance. It's the fallback when the AI
// isn't configured, so it handles the common recruiter questions well:
// "tell me about him", skills, projects, hackathons, availability.

const IGNORE = new Set(
  "a an and are about any as at be been by can could did do does for from get give had has have he her him his how i in is it its know list me my of on or please share show tell than that the their them there they this to used was were what when where which who whom why will with would you your akash siripuram".split(" ")
);
const RELATED = {
  ai: ["agent", "agents", "agentic", "langgraph", "langchain", "rag", "codex", "llm", "gemini"],
  agent: ["agents", "agentic", "langgraph", "codex"],
  agents: ["agent", "agentic", "langgraph", "codex"],
  oracle: ["c2m", "codex", "langgraph"],
  work: ["oracle", "developer", "intern"],
  experience: ["oracle", "intern", "developer"],
  hire: ["roles", "open", "email"],
  hiring: ["roles", "open", "email"],
  job: ["roles", "open"],
  available: ["roles", "open"],
  availability: ["roles", "open"],
  contact: ["email", "linkedin"],
  won: ["hackathon", "hackathons", "place"],
  win: ["hackathon", "hackathons", "place"],
  wins: ["hackathon", "hackathons", "place"],
  awards: ["award", "blaze", "recognition", "hackathon", "place"],
  award: ["blaze", "recognition", "awards"],
  recognition: ["award", "blaze", "awards"],
  achievements: ["award", "blaze", "hackathon", "hackathons", "place", "400+", "80%"],
  college: ["cgpa", "education"],
  education: ["cgpa", "college"],
  study: ["cgpa", "college"],
  frontend: ["react", "next.js"],
  backend: ["node.js", "express", "fastapi"],
  projects: ["tubegpt", "eduwave", "bob", "code"],
  resume: ["resume"],
  cv: ["resume"],
};

// Questions asking for a general introduction rather than a specific topic.
const OVERVIEW = /\b(about|who|introduce|introduction|summary|summari[sz]e|overview|background|profile|himself|bio)\b/i;

const tokenize = (s) => s.toLowerCase().replace(/[^a-z0-9.+#%-]+/g, " ").split(" ").filter(Boolean);
const hasWord = (hay, w) => new RegExp(`(^|[^a-z0-9])${w.replace(/[.+#%]/g, "\\$&")}([^a-z0-9]|$)`).test(hay);

// Levenshtein distance, stopping early once it exceeds `max`.
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      best = Math.min(best, cur[j]);
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

let vocabulary;
function vocab() {
  if (!vocabulary) {
    vocabulary = new Set(Object.keys(RELATED));
    for (const f of facts()) for (const t of tokenize(`${f.section} ${f.text}`)) if (t.length >= 3) vocabulary.add(t);
  }
  return vocabulary;
}

// Fix small typos ("hackathns", "langgrph") by snapping to the closest known word.
function correct(word) {
  const known = vocab();
  if (word.length < 4 || known.has(word)) return word;
  const max = word.length >= 7 ? 2 : 1;
  let best = word;
  let bestD = max + 1;
  for (const k of known) {
    const d = distance(word, k, max);
    if (d < bestD) [best, bestD] = [k, d];
  }
  return best;
}

const askedWords = (q) => tokenize(q).filter((w) => !IGNORE.has(w)).map(correct);

export function search(question, limit = 4) {
  const asked = askedWords(question);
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
  const hits = scored.filter((f) => f.score >= Math.max(2, top * 0.6) && f.section !== "About").sort((a, b) => b.score - a.score);
  // When the best answers all come from one section (e.g. every hackathon), show that whole section.
  const sameSection = hits.length && hits.slice(0, limit).every((h) => h.section === hits[0].section);
  return hits.slice(0, sameSection ? Math.max(limit, 5) : limit);
}

function overview() {
  return [
    `${me.name} is an ${me.title} at ${me.org}, based in ${me.city}. He builds AI agents and automation on enterprise billing systems, and full-stack products with React, Node.js and FastAPI.`,
    "",
    "Highlights:",
    ...numbers.map((x) => `• ${x.n}: ${x.text.replace(/\bI\b/g, "he").replace(/\bmy\b/g, "his")}`),
    "",
    `${me.status}. Email: ${me.email}`,
  ].join("\n");
}

// Ready-made answers for the broad topics recruiters ask about most.
const TOPICS = [
  {
    words: ["awards", "award", "recognition", "recognised", "recognized", "achievements", "achievement", "honours", "honors", "accolades"],
    answer: () =>
      [
        "Recognition at Oracle:",
        ...awards.map((a) => `• ${a.name}${a.detail ? `: ${a.detail.replace(/\bI built\b/, "he built")}` : ""}`),
        "",
        `${wins.headline}:`,
        ...wins.list.map((w) => `• ${w.place} at ${w.event} (${w.when})`),
      ].join("\n"),
  },
  {
    words: ["ai", "agent", "agents", "agentic", "llm", "llms", "genai", "rag"],
    answer: () =>
      [
        "Yes. AI agents are his main focus:",
        ...work.filter((w) => /agent|rag|langgraph/i.test(w.oneLiner + w.did.join(" "))).map((w) => `• ${w.name}: ${w.oneLiner}`),
        `• Tools: ${stack[0][1]}`,
      ].join("\n"),
  },
  {
    words: ["skills", "skill", "stack", "tech", "technologies", "tools", "languages"],
    answer: () => ["His skills:", ...stack.map(([group, items]) => `• ${group}: ${items}`)].join("\n"),
  },
  {
    words: ["projects", "project", "built", "build", "portfolio", "products"],
    answer: () =>
      [
        "Main projects:",
        ...work.map((w) => `• ${w.name}: ${w.results.map(([a, b]) => `${a} ${b}`).join(", ")} (${w.tag})`),
        `Also: ${projects.map((p) => p.name).join(", ")}.`,
      ].join("\n"),
  },
  {
    words: ["experience", "worked", "jobs", "job", "career", "internship", "internships", "roles"],
    exclude: ["open", "new", "hiring", "hire", "available", "looking"],
    answer: () => ["Experience:", ...jobs.map((j) => `• ${j.role}, ${j.org} (${j.when}): ${j.summary}`)].join("\n"),
  },
  {
    words: ["contact", "email", "reach", "phone", "linkedin"],
    answer: () => `Email ${me.email}, or find him on LinkedIn (${me.linkedin}) and GitHub (${me.github}).`,
  },
];

function topicAnswer(question) {
  const raw = tokenize(question);
  const asked = new Set([...raw, ...raw.map(correct)]);
  // Award questions get the full list, unless they name one award or tool specifically.
  const awardTopic = TOPICS[0];
  const namesOne = ["blaze", "configengine", "ratestudio"].some((w) => asked.has(w));
  if (!namesOne && awardTopic.words.some((w) => asked.has(w))) return awardTopic.answer();
  // A specific term (e.g. "LangGraph") means the visitor wants detail, not the overview list.
  const specific = askedWords(question).filter((w) => !TOPICS.some((t) => t.words.includes(w)));
  if (specific.some((w) => vocab().has(w))) return null;
  const topic = TOPICS.find((t) => t.words.some((w) => asked.has(w)) && !(t.exclude || []).some((w) => asked.has(w)));
  return topic ? topic.answer() : null;
}

// Drop hits that mostly repeat an earlier one (the Oracle work is described in several places).
function dedupe(hits) {
  const kept = [];
  for (const h of hits) {
    const w = new Set(tokenize(h.text).filter((t) => t.length > 3));
    const repeat = kept.some((k) => {
      const kw = new Set(tokenize(k.text).filter((t) => t.length > 3));
      const shared = [...w].filter((t) => kw.has(t)).length;
      return shared / Math.min(w.size, kw.size) > 0.6;
    });
    if (!repeat) kept.push(h);
  }
  return kept;
}

// Words in the question the site never mentions, e.g. "kubernetes".
const unknownTerms = (question) =>
  askedWords(question).filter((w) => w.length >= 3 && !vocab().has(w) && !TOPICS.some((t) => t.words.includes(w)) && !/^\d+$/.test(w));

export function searchAnswer(question) {
  if (/^\s*(hi|hii+|hello|hey|hola|namaste|good (morning|afternoon|evening))\b/i.test(question) && askedWords(question).length <= 1) {
    return `Hi! I can tell you about ${me.short}'s work at Oracle, his AI projects, hackathon wins, skills or availability. What would you like to know?`;
  }
  // General "about him" questions get the introduction, unless they name something on the site.
  const namesSomething = askedWords(question).some((w) => vocab().has(w));
  if (!namesSomething && (OVERVIEW.test(question) || askedWords(question).length === 0)) return overview();
  const missing = unknownTerms(question);
  if (missing.length && !search(question).length) {
    return [`I don't see “${missing.join(" ")}” mentioned on this site. Here's what he works with:`, ...stack.map(([g, items]) => `• ${g}: ${items}`), "", `For anything else, email ${me.email}.`].join("\n");
  }
  const topic = topicAnswer(question);
  if (topic) return topic;
  const hits = dedupe(search(question, 6)).slice(0, 4);
  if (!hits.length) {
    return `I couldn't find that on this site. Try asking about his work at Oracle, his AI projects, hackathons, skills or availability, or email ${me.email}.`;
  }
  return hits.map((h) => `• ${h.text}`).join("\n");
}
