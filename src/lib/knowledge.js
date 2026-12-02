// Turns the profile data into small, quotable facts. Used by:
//  - api/ask.js: the full text becomes the assistant's only source of truth
//  - the browser: a keyword search answers when the API isn't available
import {
  person,
  proof,
  caseStudies,
  nowBuilding,
  moreProjects,
  experience,
  community,
  recognition,
  skills,
  education,
} from "../data/profile.js";

export function buildDocs() {
  const docs = [];
  // Facts are stored in the third person so they read well when quoted.
  const thirdPerson = (t) =>
    t.replace(/\bI've\b/g, "he has").replace(/\bI'm\b/g, "he is").replace(/\bI\b/g, "he").replace(/\bmy\b/gi, "his");
  const add = (topic, text, anchor) => docs.push({ topic, text: thirdPerson(text), anchor });

  const intro = person.intro.replace(/^[^.]*\.\s*/, "").replace(/\bI build\b/g, "He builds");
  add("About", `${person.name} is an ${person.role} at ${person.company} in ${person.location}, working on Oracle Utilities Customer to Meter (C2M). ${intro}`, "top");
  add("Availability", `${person.openTo}. Contact: ${person.email}. LinkedIn: ${person.links.linkedin}. GitHub: ${person.links.github}. Resume: ${person.resumeUrl}`, "contact");
  proof.forEach((p) => add("Highlights", `${p.value}: ${p.label}.`, "top"));

  caseStudies.forEach((c) => {
    add(c.title, `${c.title} (${c.kicker}). ${c.summary}`, c.id);
    add(c.title, `Problem: ${c.context}`, c.id);
    c.built.forEach((b) => add(c.title, b, c.id));
    add(c.title, `Results: ${c.outcomes.map((o) => `${o.value} ${o.label}`).join("; ")}. Stack: ${c.stack.join(", ")}.`, c.id);
    c.links.forEach((l) => add(c.title, `${l.label}: ${l.href}`, c.id));
  });
  add("Current work", nowBuilding, "oracle-agents");

  moreProjects.forEach((p) =>
    add(p.title, `${p.title}: ${p.what} Stack: ${p.stack}. Code: ${p.code}${p.live ? `. Live: ${p.live}` : ""}`, "more")
  );

  experience.forEach((e) => {
    add(`${e.role}, ${e.company}`, `${e.role} at ${e.company}, ${e.place}, ${e.period}.`, "experience");
    e.points.forEach((pt) => add(`${e.role}, ${e.company}`, pt, "experience"));
  });
  community.forEach((c) => add(c.org, `${c.role} at ${c.org} (${c.period}). ${c.what}`, "experience"));

  add("Hackathons", recognition.hackathons.summary, "recognition");
  recognition.hackathons.items.forEach((h) =>
    add("Hackathons", `${h.place} place at ${h.event}, ${h.detail}, ${h.date}.`, "recognition")
  );
  const cert = recognition.certification;
  add("Certification", `${cert.name} certification from ${cert.issuer}, ${cert.date}.`, "recognition");
  add("Competitive programming", recognition.competitive, "recognition");

  skills.forEach((s) => add("Skills", `${s.group}: ${s.items.join(", ")}.`, "skills"));
  add("Education", `${education.degree}, ${education.school}, ${education.period}, ${education.grade}.`, "recognition");

  return docs;
}

export function knowledgeText() {
  const byTopic = new Map();
  for (const d of buildDocs()) {
    if (!byTopic.has(d.topic)) byTopic.set(d.topic, []);
    byTopic.get(d.topic).push(d.text);
  }
  return [...byTopic].map(([t, lines]) => `## ${t}\n- ${lines.join("\n- ")}`).join("\n\n");
}

// ---------- offline fallback: keyword retrieval ----------
const STOP = new Set(
  "a an the is are was were be been of to in on for with and or does do did has have had what which who whom how why when where can could would should his he him akash siripuram about tell me you your it its this that any there their they i my know knows use used please".split(" ")
);
const SYNONYMS = {
  ai: ["agent", "agents", "llm", "langgraph", "langchain", "rag", "codex", "gemini"],
  agent: ["agents", "langgraph", "codex", "agentic"],
  job: ["role", "roles", "open", "hiring"],
  hire: ["open", "roles", "contact"],
  hiring: ["open", "roles", "contact"],
  available: ["open", "roles"],
  contact: ["email", "linkedin"],
  oracle: ["c2m", "codex", "langgraph"],
  win: ["won", "place", "hackathon", "hackathons"],
  won: ["win", "place", "hackathon", "hackathons"],
  award: ["hackathon", "place", "certification"],
  study: ["education", "cgpa", "college"],
  college: ["education", "cgpa"],
  frontend: ["react", "next.js"],
  backend: ["node.js", "express", "fastapi"],
  resume: ["resume", "cv"],
  cv: ["resume"],
  experience: ["intern", "oracle", "developer"],
};

const tokenize = (s) =>
  s.toLowerCase().replace(/[^a-z0-9.+#\s-]/g, " ").split(/\s+/).filter((w) => w && !STOP.has(w));

export function search(query, k = 4) {
  const docs = buildDocs();
  const terms = tokenize(query);
  const expanded = new Set(terms);
  terms.forEach((t) => (SYNONYMS[t] || []).forEach((s) => expanded.add(s)));
  const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const scored = docs.map((d) => {
    const hay = `${d.topic} ${d.text}`.toLowerCase();
    let score = 0;
    let direct = false;
    expanded.forEach((t) => {
      if (new RegExp(`(^|[^a-z0-9])${esc(t)}`).test(hay)) {
        const isDirect = terms.includes(t);
        score += isDirect ? 2 : 1;
        direct ||= isDirect;
      }
    });
    return { ...d, score: direct ? score : score / 2 };
  });
  const best = Math.max(0, ...scored.map((d) => d.score));
  return scored
    .filter((d) => d.score >= 1 && d.score >= best * 0.5)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}

export function offlineAnswer(query) {
  let hits = search(query, 6);
  const specific = hits.filter((h) => h.topic !== "About");
  hits = (specific.length ? specific : hits).slice(0, 3);
  if (!hits.length) {
    return {
      text: `I couldn't find that in Akash's portfolio. You can ask about his work at Oracle, his AI projects, hackathons, skills or availability, or email him at ${person.email}.`,
      sources: [],
    };
  }
  return {
    text: hits.map((h) => `• ${h.text}`).join("\n"),
    sources: [...new Map(hits.map((h) => [h.anchor, { topic: h.topic, anchor: h.anchor }])).values()],
  };
}
