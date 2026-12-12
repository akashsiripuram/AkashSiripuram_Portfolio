// Everything the site says lives here. The page renders it, and the
// "Ask my portfolio" assistant answers only from it — so keep it factual.
// Some fields (job bullets, clubs, skills, a case study's `more`) are kept for
// the assistant but not shown on the page, so the page stays short.

export const me = {
  name: "Akash Siripuram",
  short: "Akash",
  title: "Associate Consultant Developer",
  org: "Oracle",
  city: "Hyderabad, India",
  pitch: ["I build AI agents that turn", "days", "of enterprise work into an hour."],
  about:
    "Associate Consultant Developer at Oracle. I build agentic automation on enterprise billing systems with Codex and LangGraph, and ship full-stack products with React, Node.js and FastAPI.",
  status: "Open to SDE-1 and AI engineering roles · Hyderabad, Bengaluru or remote",
  email: "siripuramakash2005@gmail.com",
  resume: "https://drive.google.com/file/d/1HQtgjVaGF-j7RmHRoow5oWVXwp9M8smB/view?usp=drive_link",
  github: "https://github.com/akashsiripuram",
  linkedin: "https://www.linkedin.com/in/siripuramakash",
  leetcode: "https://leetcode.com/u/Akash_siripuram/",
  site: "https://akashsiripuram19.vercel.app",
};

export const numbers = [
  { n: "400+", text: "Oracle C2M components configured end to end by an AI agent I built" },
  { n: "80%", text: "cut in process execution time from my LangGraph automation" },
  { n: "5", text: "hackathon wins out of 10+ entered" },
  { n: "9.18", text: "CGPA, B.Tech CSE at CVR College of Engineering" },
];

export const work = [
  {
    slug: "oracle",
    tag: "Oracle · in production",
    name: "Agentic automation for Oracle Utilities C2M",
    oneLiner:
      "A Codex plugin with custom skills that configures 400+ components of Oracle's utility billing platform end to end, and a LangGraph extension that cut process execution time by 80%.",
    problem:
      "Standing up a utility on Oracle Utilities Customer to Meter (C2M) means configuring hundreds of interdependent components — rate schedules, tariffs, business rules, batch jobs. By hand, a full configuration took days of repetitive, error-prone work.",
    did: [
      "Built an internal Codex plugin with custom skills that configures 400+ C2M components end to end through the platform's web services.",
      "Built a LangGraph-based automation extension for C2M / MTM that reduced process execution time by 80% in a high-volume enterprise environment.",
      "Built ConfigEngine and RateStudio, continuous-innovation tools that cut manual effort and turnaround time; they earned Oracle's Blaze Award for Zero Limits in Innovation.",
    ],
    more: ["Restructured batch pipelines for billing cycles and customer-data integrations in 4GL and Groovy, reducing manual work in CRM workflows."],
    results: [
      ["Days → ~1 hr", "full configuration"],
      ["400+", "components configured"],
      ["−80%", "process execution time"],
      ["Blaze Award", "Zero Limits in Innovation"],
    ],
    tech: ["OpenAI Codex", "Custom skills", "LangGraph", "Oracle C2M / MTM", "Web services", "Groovy", "4GL"],
    flow: {
      label: "How the configuration agent works",
      steps: [
        ["Engineer", "describes the configuration"],
        ["Codex plugin", "custom skills plan the components"],
        ["C2M web services", "agent creates and updates each one"],
        ["Configured utility", "400+ components, end to end"],
      ],
    },
    footnote: "Internal Oracle work, described at a high level. Now building: a React Flow visual rate builder.",
    links: [],
  },
  {
    slug: "tubegpt",
    tag: "AI · Chrome extension",
    name: "TubeGPT",
    oneLiner:
      "A Chrome extension and AI backend that answers questions about the YouTube video you're watching, grounded in the video's own transcript and streamed back live.",
    problem:
      "The answer you need is buried somewhere in a long video, and general chatbots don't know what that specific video says — so their answers drift.",
    did: [
      "Built a Chrome extension for asking questions about the video on screen.",
      "Designed a retrieval pipeline: transcript ingestion, semantic chunking, vector retrieval with similarity ranking, and a LangGraph agent that grounds the answer in what was retrieved.",
      "Streamed answers over server-sent events for low latency.",
    ],
    results: [
      ["5-stage", "RAG pipeline"],
      ["SSE", "streamed answers"],
    ],
    tech: ["FastAPI", "LangChain", "LangGraph", "Gemini", "Chrome Extension", "SSE"],
    flow: {
      label: "Retrieval pipeline",
      steps: [
        ["Transcript", "ingest video context"],
        ["Chunking", "semantic windows"],
        ["Retrieval", "cosine similarity, top-k"],
        ["LangGraph agent", "decides and grounds"],
        ["Streaming", "answer over SSE"],
      ],
    },
    links: [],
  },
  {
    slug: "eduwave",
    tag: "Hackathon · 1st of 30+ teams",
    compact: true,
    name: "EduWave",
    oneLiner:
      "An education platform with live video classes, automated quizzes, personalised learning paths and a Gemini study assistant. 1st place among 30+ teams at EPITOME'24.",
    problem: "Teachers and students juggle separate tools for classes, quizzes and help between classes.",
    did: [
      "Built live interactive video classes, quizzes and personalised learning paths.",
      "Integrated a Gemini-powered chat assistant for students.",
      "Delivered the full stack on React, Node.js and MongoDB within the hackathon.",
    ],
    results: [
      ["1st", "of 30+ teams"],
      ["Live", "on Vercel"],
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Gemini API"],
    links: [
      ["Live site", "https://edu-wave.vercel.app/"],
      ["Code", "https://github.com/akashsiripuram/eduWave"],
    ],
  },
  {
    slug: "bob",
    tag: "Hackathon · 3rd of 60+ teams",
    compact: true,
    name: "Bob",
    oneLiner:
      "A decentralised data marketplace on Solana with micro-transactions at about 0.000005 SOL each, built in 36 hours. 3rd place among 60+ teams at Innovathon 2.0 (VNR VJIET).",
    problem: "Selling small pieces of data doesn't work when each payment costs more than the data.",
    did: [
      "Built a peer-to-peer marketplace on Next.js, Node.js and MongoDB with Solana payments.",
      "Optimised transaction workflows to roughly 0.000005 SOL per transaction.",
    ],
    results: [
      ["~0.000005", "SOL per transaction"],
      ["36 hrs", "idea to demo"],
    ],
    tech: ["Next.js", "Node.js", "MongoDB", "Solana"],
    links: [
      ["Live site", "https://bob-v1.vercel.app/"],
      ["Code", "https://github.com/akashsiripuram/bob"],
    ],
  },
];

export const building = "a React Flow visual rate builder and more agentic automation tools at Oracle";

export const projects = [
  ["Spur Chat", "Support chat widget: Express + TypeScript backend, PostgreSQL history, Groq-hosted LLM grounded in store FAQs.", "TypeScript · PostgreSQL · Groq", "https://github.com/akashsiripuram/spur-chat"],
  ["Yokai", "Telegram bot that tracks several Solana wallets, token balances and NFTs, with cron-driven price alerts.", "Node.js · Solana · Telegram", "https://github.com/akashsiripuram/yokai"],
  ["Nexus", "Team and task management with role-based assignment and automated email notifications.", "React · Node.js · MongoDB", "https://github.com/akashsiripuram/Nexus", "https://nexus-v1-phi.vercel.app/"],
  ["CivicSphere", "Civic issue reporting with real-time WebSocket chat between citizens and admins, built in 24 hours.", "React · Node.js · WebSockets", "https://github.com/akashsiripuram/CivicSphere", "https://civic-sphere.vercel.app/"],
  ["HerCycleDiary", "Menstrual health tracker with cycle prediction, analytics and a Gemini guidance assistant.", "React · Node.js · Gemini", "https://github.com/akashsiripuram/HerCycleDiary"],
  ["Flip for SOL", "On-chain coin-flip game on Solana devnet with Phantom and Backpack wallets.", "React · Solana", "https://github.com/akashsiripuram/flip-for-sol"],
  ["Orbity", "Real-time multi-room chat with low-latency WebSocket broadcast.", "React · Node.js · WebSockets", "https://github.com/akashsiripuram/Orbity", "https://orbity-teal.vercel.app/"],
].map(([name, what, tech, code, live]) => ({ name, what, tech, code, live, featured: ["Spur Chat", "Nexus", "CivicSphere"].includes(name) }));

export const jobs = [
  {
    org: "Oracle",
    role: "Associate Consultant Developer",
    summary: "Built the Codex agent that configures 400+ C2M components; configure tariffs and billing rules for the eThekwini utility project.",
    when: "Jul 2026 – now",
    where: "Hyderabad",
    did: [
      "Built an AI-powered Codex plugin with custom skills that configures 400+ Oracle Utilities C2M components end to end through web services — days of work down to about an hour.",
      "Won Oracle's Blaze Award for Zero Limits in Innovation for ConfigEngine and RateStudio, tools I built that reduce manual effort and turnaround time. Also recognised in Oracle's New Grad Challenge.",
      "Configure rate schedules, tariffs and business rules in C2M for the eThekwini utility billing project.",
      "Automate billing workflows with Groovy and 4GL, and build batch jobs for large-scale billing and customer-data operations.",
      "Building a React Flow visual rate builder.",
    ],
  },
  {
    org: "Oracle",
    role: "Project Intern",
    summary: "Built the LangGraph automation that cut C2M / MTM process time by 80%.",
    when: "Jan – Jul 2026",
    where: "Hyderabad",
    did: [
      "Built a LangGraph-based automation extension for C2M / MTM that cut process execution time by 80%.",
      "Restructured batch pipelines for billing cycles and customer-data integrations in 4GL and Groovy.",
    ],
  },
  {
    org: "Digital Guruji",
    role: "Full Stack Developer Intern",
    summary: "Shipped 3+ production MERN apps with REST APIs and Gemini integrations.",
    when: "Sep 2024 – Feb 2025",
    where: "Remote",
    did: [
      "Shipped 3+ production full-stack apps with React, Node.js and MongoDB, from architecture to deployment.",
      "Built Express REST APIs, optimised MongoDB queries and integrated the Gemini API.",
    ],
  },
];

export const clubs = [
  ["GDG On Campus CVR", "Web Core Team Member", "Sep 2024 – Dec 2025", "Organised developer sessions and hackathon initiatives; mentored peers on web development."],
  ["LDC CVR", "Tech Team Member", "Feb 2025 – Dec 2025", "Built and maintained the club website for events and galleries."],
].map(([org, role, when, what]) => ({ org, role, when, what }));

// Recognition at Oracle, shown first in achievements and in recruiter.json.
export const awards = [
  {
    name: "Blaze Award, Zero Limits in Innovation",
    org: "Oracle",
    detail: "For a continuous-innovation solution that reduced manual effort and turnaround time. Tools I built: ConfigEngine and RateStudio.",
  },
  {
    name: "New Grad Challenge recognition",
    org: "Oracle",
    detail: "",
  },
];

export const wins = {
  headline: "5 hackathon wins out of 10+",
  list: [
    ["1st", "EPITOME'24", "30+ teams · EduWave", "Mar 2024"],
    ["2nd", "HackSphere, BITS Pilani", "50+ teams · real-time collaboration platform", "Oct 2023"],
    ["3rd", "Innovathon 2.0, VNR VJIET", "60+ teams · Bob", "Jan 2025"],
  ].map(([place, event, detail, when]) => ({ place, event, detail, when })),
};

export const credentials = {
  school: "CVR College of Engineering",
  degree: "B.Tech, Computer Science and Engineering",
  years: "2022 – 2026",
  cgpa: "9.18 / 10",
  cert: "OCI AI Foundations Associate · Oracle University, 2025",
  dsa: "1,100+ problems solved · LeetCode contest rating 1700",
};

export const stack = [
  ["AI & agents", "LangGraph, LangChain, RAG, Codex plugins & skills, Gemini / Claude / Groq APIs, PyTorch"],
  ["Backend", "Node.js, Express, FastAPI, REST & WebSocket APIs, Groovy, 4GL"],
  ["Frontend", "React, Next.js, TypeScript, Redux, Tailwind CSS, React Flow"],
  ["Data & platforms", "MongoDB, PostgreSQL, MySQL, Oracle Utilities C2M / MTM, Solana, Vercel"],
  ["Languages", "Java, Python, JavaScript, TypeScript"],
];

export const starterQuestions = [
  "What did Akash build at Oracle?",
  "Has he worked with AI agents?",
  "Which hackathons has he won?",
  "Is he open to new roles?",
];

// The quick-scan summary shown as recruiter.json in the hero. Facts only.
export const recruiter = [
  ["role", "Associate Consultant Developer, Oracle"],
  ["location", "Hyderabad, India"],
  ["open_to", ["SDE-1", "AI engineering"]],
  ["work_from", ["Hyderabad", "Bengaluru", "Remote"]],
  ["experience", ["Oracle, developer (Jul 2026 – now)", "Oracle, project intern (Jan – Jul 2026)", "Digital Guruji, full-stack intern (2024–25)"]],
  ["education", "B.Tech CSE, CVR College of Engineering, 2026, CGPA 9.18"],
  ["highlights", ["Oracle Blaze Award, Zero Limits in Innovation", "Oracle New Grad Challenge recognition", "400+ C2M components configured by my agent", "80% less process time with LangGraph", "5 hackathon wins out of 10+"]],
  ["core_stack", ["LangGraph", "LangChain", "Codex", "Python", "Java", "React", "Node.js", "FastAPI"]],
];
