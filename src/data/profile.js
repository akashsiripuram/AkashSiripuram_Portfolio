// Single source of truth for the portfolio.
// The page renders from this file, and the "Ask my portfolio" assistant
// (api/ask.js + src/lib/retrieve.js) answers only from it.
// Keep every line factual: anything written here can be quoted to a recruiter.

export const person = {
  name: "Akash Siripuram",
  firstName: "Akash",
  role: "Associate Consultant Developer",
  company: "Oracle",
  location: "Hyderabad, India",
  headline: "I build AI agents that turn days of enterprise work into an hour.",
  intro:
    "Associate Consultant Developer at Oracle, working on Oracle Utilities Customer to Meter (C2M). I build agentic automation with Codex, LangGraph and LangChain on top of enterprise billing systems, and full-stack products with React, Node.js and FastAPI.",
  openTo: "Open to SDE-1 and AI engineering roles · Hyderabad, Bengaluru or remote",
  email: "siripuramakash2005@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1HQtgjVaGF-j7RmHRoow5oWVXwp9M8smB/view?usp=drive_link",
  links: {
    github: "https://github.com/akashsiripuram",
    linkedin: "https://www.linkedin.com/in/siripuramakash",
    leetcode: "https://leetcode.com/u/Akash_siripuram/",
  },
  photo: null, // e.g. "/img/akash.webp" once a photo of Akash is added to public/img/
};

export const proof = [
  { value: "400+", label: "C2M components configured end to end by an AI agent I built" },
  { value: "80%", label: "less process execution time from my LangGraph automation" },
  { value: "5", label: "hackathon wins out of 10+ entered" },
  { value: "9.18", label: "B.Tech CSE CGPA, CVR College of Engineering" },
];

// Flagship work, written as case studies.
export const caseStudies = [
  {
    id: "oracle-agents",
    kicker: "Oracle · Production",
    title: "Agentic automation for Oracle Utilities C2M",
    summary:
      "An AI-powered Codex plugin with custom skills that configures 400+ components of Oracle's utility billing platform end to end, plus a LangGraph extension that cut process execution time by 80%.",
    context:
      "Setting up a utility on Oracle Utilities Customer to Meter (C2M) means configuring hundreds of interdependent components: rate schedules, tariffs, business rules and batch jobs. Done by hand, a full configuration took days of repetitive, error-prone work.",
    built: [
      "An internal Codex plugin with custom skills that configures 400+ C2M components end to end through the platform's web services.",
      "A LangGraph-based automation extension for C2M / MTM that reduced process execution time by 80% in a high-volume enterprise environment.",
      "Restructured batch processing pipelines for billing cycles and customer-data integrations in 4GL and Groovy, reducing manual intervention in CRM workflows.",
    ],
    outcomes: [
      { value: "Days → ~1 hr", label: "full configuration time" },
      { value: "400+", label: "components configured" },
      { value: "−80%", label: "process execution time" },
    ],
    stack: ["OpenAI Codex", "Custom skills", "LangGraph", "Oracle C2M / MTM", "Web services", "Groovy", "4GL"],
    diagram: {
      title: "How the configuration agent works",
      steps: [
        { name: "Engineer", detail: "Describes the configuration to set up" },
        { name: "Codex plugin", detail: "Custom skills plan the components" },
        { name: "C2M web services", detail: "Agent creates and updates each component" },
        { name: "Configured utility", detail: "400+ components, end to end" },
      ],
    },
    note: "Internal Oracle work: described at a high level, no proprietary details.",
    links: [],
  },
  {
    id: "tubegpt",
    kicker: "AI · Chrome extension",
    title: "TubeGPT: ask questions about any YouTube video",
    summary:
      "A Chrome extension and AI backend that answers questions about the video you're watching, grounded in the video's own transcript, with streamed responses.",
    context:
      "Long videos hide the one answer you need. Generic chatbots don't know what's in a specific video, so their answers drift away from it.",
    built: [
      "A Chrome extension that lets users ask questions about the YouTube video they're watching.",
      "A retrieval pipeline: transcript ingestion, semantic chunking, vector retrieval with similarity ranking, and a LangGraph agent that grounds the answer in the retrieved context.",
      "Low-latency streaming responses over server-sent events (SSE).",
    ],
    outcomes: [
      { value: "5-stage", label: "RAG pipeline" },
      { value: "SSE", label: "streamed answers" },
    ],
    stack: ["FastAPI", "LangChain", "LangGraph", "Gemini", "Chrome Extension", "SSE"],
    diagram: {
      title: "Retrieval pipeline",
      steps: [
        { name: "Transcript ingestion", detail: "Video context extraction" },
        { name: "Semantic chunking", detail: "Context windowing" },
        { name: "Vector retrieval", detail: "Cosine similarity, top-k" },
        { name: "LangGraph agent", detail: "Decision logic" },
        { name: "Streaming synthesis", detail: "Grounded answer over SSE" },
      ],
    },
    links: [],
  },
  {
    id: "eduwave",
    kicker: "Hackathon · 1st of 30+ teams",
    title: "EduWave: a smart education platform",
    summary:
      "Live video classes, automated quizzes, personalised learning paths and a Gemini-powered study assistant. Won 1st place among 30+ teams at the EPITOME'24 hackathon.",
    context:
      "Built in a hackathon sprint for teachers and students who juggle separate tools for classes, quizzes and help outside class.",
    built: [
      "A full-stack platform with live interactive video classes, quizzes and personalised learning paths.",
      "An integrated Gemini AI chat assistant for students.",
      "Frontend and backend on React.js, Node.js and MongoDB.",
    ],
    outcomes: [
      { value: "1st", label: "of 30+ teams, EPITOME'24" },
      { value: "Live", label: "deployed on Vercel" },
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Gemini API"],
    image: "/img/eduwave.webp",
    links: [
      { label: "Live site", href: "https://edu-wave.vercel.app/" },
      { label: "Code", href: "https://github.com/akashsiripuram/eduWave" },
    ],
  },
  {
    id: "bob",
    kicker: "Hackathon · 3rd of 60+ teams",
    title: "Bob: a decentralised data marketplace on Solana",
    summary:
      "A peer-to-peer marketplace with instant micro-transactions at about 0.000005 SOL each, built in a 36-hour sprint. 3rd place among 60+ teams at Innovathon 2.0 (VNR VJIET).",
    context:
      "Selling small pieces of data doesn't work when each payment costs more than the data itself.",
    built: [
      "A marketplace on Next.js, Node.js and MongoDB with Solana payments.",
      "Transaction workflows optimised to roughly 0.000005 SOL per transaction.",
    ],
    outcomes: [
      { value: "~0.000005", label: "SOL per transaction" },
      { value: "36 hrs", label: "from idea to demo" },
    ],
    stack: ["Next.js", "Node.js", "MongoDB", "Solana"],
    image: "/img/bob.webp",
    links: [
      { label: "Live site", href: "https://bob-v1.vercel.app/" },
      { label: "Code", href: "https://github.com/akashsiripuram/bob" },
    ],
  },
];

export const nowBuilding =
  "At Oracle I'm currently building a React Flow visual rate builder and more agentic automation tools.";

export const moreProjects = [
  {
    title: "Spur Chat",
    what: "Customer-support chat widget with an Express/TypeScript backend, PostgreSQL history and a Groq-hosted LLM grounded in store FAQs.",
    stack: "TypeScript · Express · PostgreSQL · Groq",
    code: "https://github.com/akashsiripuram/spur-chat",
  },
  {
    title: "Yokai",
    what: "Telegram bot that tracks multiple Solana wallets, token balances and NFTs, with cron-driven price alerts.",
    stack: "Node.js · Solana · Telegram",
    code: "https://github.com/akashsiripuram/yokai",
  },
  {
    title: "Nexus",
    what: "Team collaboration and task platform with role-based assignment and automated email notifications.",
    stack: "React · Node.js · MongoDB",
    code: "https://github.com/akashsiripuram/Nexus",
    live: "https://nexus-v1-phi.vercel.app/",
  },
  {
    title: "CivicSphere",
    what: "Civic issue reporting with real-time WebSocket chat between citizens and administrators, built in 24 hours.",
    stack: "React · Node.js · WebSockets",
    code: "https://github.com/akashsiripuram/CivicSphere",
    live: "https://civic-sphere.vercel.app/",
  },
  {
    title: "HerCycleDiary",
    what: "Menstrual health tracker with cycle prediction, analytics and a Gemini guidance assistant.",
    stack: "React · Node.js · Gemini",
    code: "https://github.com/akashsiripuram/HerCycleDiary",
  },
  {
    title: "Flip for SOL",
    what: "On-chain coin-flip game on Solana devnet with Phantom and Backpack wallet integration.",
    stack: "React · Solana",
    code: "https://github.com/akashsiripuram/flip-for-sol",
  },
  {
    title: "Orbity",
    what: "Real-time multi-room chat with low-latency WebSocket broadcast.",
    stack: "React · Node.js · WebSockets",
    code: "https://github.com/akashsiripuram/Orbity",
    live: "https://orbity-teal.vercel.app/",
  },
];

export const experience = [
  {
    company: "Oracle",
    role: "Associate Consultant Developer",
    period: "Jul 2026 – Present",
    place: "Hyderabad",
    points: [
      "Built an AI-powered Codex plugin with custom skills that configures 400+ components of Oracle Utilities C2M end to end through web services, cutting days of work to about an hour.",
      "Configure rate schedules, tariffs and business rules in C2M for the eThekwini utility billing project.",
      "Automate billing workflows with Groovy and 4GL business logic, and build batch jobs for large-scale billing and customer-data operations.",
      "Building a React Flow visual rate builder.",
    ],
  },
  {
    company: "Oracle",
    role: "Project Intern",
    period: "Jan 2026 – Jul 2026",
    place: "Hyderabad",
    points: [
      "Built a LangGraph-based automation extension for C2M / MTM that reduced process execution time by 80%.",
      "Restructured batch pipelines for billing cycles and customer-data integrations in 4GL and Groovy.",
    ],
  },
  {
    company: "Digital Guruji",
    role: "Full Stack Developer Intern",
    period: "Sep 2024 – Feb 2025",
    place: "Remote",
    points: [
      "Delivered 3+ production full-stack apps with React, Node.js and MongoDB, from architecture to deployment.",
      "Built REST APIs in Express, optimised MongoDB queries and integrated the Gemini API into app workflows.",
    ],
  },
];

export const community = [
  {
    org: "GDG On Campus CVR",
    role: "Web Core Team Member",
    period: "Sep 2024 – Dec 2025",
    what: "Organised developer sessions and hackathon initiatives; mentored peers on modern web development.",
  },
  {
    org: "LDC CVR",
    role: "Tech Team Member",
    period: "Feb 2025 – Dec 2025",
    what: "Built and maintained the club website for event publishing and galleries.",
  },
];

export const recognition = {
  hackathons: {
    summary: "Won 5 of the 10+ hackathons I've entered.",
    items: [
      { place: "1st", event: "EPITOME'24", detail: "of 30+ teams · EduWave", date: "Mar 2024" },
      { place: "2nd", event: "HackSphere, BITS Pilani", detail: "of 50+ teams · real-time collaboration platform", date: "Oct 2023" },
      { place: "3rd", event: "Innovathon 2.0, VNR VJIET", detail: "of 60+ teams · Bob", date: "Jan 2025" },
    ],
  },
  certification: {
    name: "OCI AI Foundations Associate",
    issuer: "Oracle University",
    date: "2025",
  },
  competitive: "1,100+ problems solved · LeetCode contest rating 1700",
};

export const skills = [
  { group: "AI & agents", items: ["LangGraph", "LangChain", "RAG", "LLM APIs (Gemini, Claude, Groq)", "OpenAI Codex plugins & skills", "PyTorch"] },
  { group: "Backend", items: ["Node.js", "Express", "FastAPI", "REST & WebSocket APIs", "Groovy", "4GL"] },
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Redux", "Tailwind CSS", "React Flow"] },
  { group: "Data & platforms", items: ["MongoDB", "PostgreSQL", "MySQL", "Oracle Utilities C2M / MTM", "Solana", "Vercel"] },
  { group: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript"] },
];

export const education = {
  school: "CVR College of Engineering",
  degree: "B.Tech, Computer Science and Engineering",
  period: "2022 – 2026",
  grade: "CGPA 9.18 / 10",
};

export const suggestedQuestions = [
  "What did Akash build at Oracle?",
  "Does he have experience with AI agents?",
  "Which hackathons has he won?",
  "Is he open to new roles?",
];
