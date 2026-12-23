import cloudCampus from "../assets/Projects/Cloud_Campus.png";
import ghorBazar from "../assets/Projects/GhorBazar.webp";
import jontro from "../assets/Projects/Jontro.webp";
import ladder from "../assets/Projects/Ladder.webp";
import mtAcademy from "../assets/Projects/MTAcademy.webp";
import ticketPipeline from "../assets/Projects/Ticket_Pipeline.webp";

// The project cards, in page order. `keyDecision` and `facts` fill the case study.
export const projects = [
  {
    title: "MTAcademy",
    image: mtAcademy,
    category: "Full stack",
    kind: "Client",
    summary: "A production SaaS platform for corporate training sales, memberships, and quote requests.",
    keyDecision: "Browser tests protect the main user flows.",
    facts: [
      ["Product", "Sells corporate training and memberships"],
      ["My work", "Certificate PDFs, admin search, access control"],
      ["Code", "Private (client contract)"],
    ],
    tech: ["Next.js", "React", "TypeScript", "FastAPI", "PostgreSQL", "Stripe", "Playwright"],
    live: "https://mtacademy.au/",
  },
  {
    title: "GhorBazar",
    image: ghorBazar,
    category: "Full stack",
    kind: "Team",
    summary: "A building-materials marketplace for Bangladesh, linking buyers with verified vendors.",
    keyDecision: "One type-safe path from database to screen.",
    facts: [
      ["Buyers", "Shop, check out, track orders, review"],
      ["Vendors", "Add products and handle orders"],
      ["Admins", "Manage vendors, deals and payouts"],
    ],
    tech: ["TanStack Start", "Hono", "Bun", "Drizzle ORM", "PostgreSQL", "Docker"],
    live: "https://ghorbazar-web.onrender.com",
    source: "https://github.com/azad12614/GhorBazar",
  },
  {
    title: "Cloud Campus",
    image: cloudCampus,
    category: "Full stack",
    kind: "Team",
    summary: "An academic portal for the IIUC CSE department with dynamic course data.",
    keyDecision: "Agile process in a 3-member team.",
    facts: [
      ["Students", "Schedules, syllabus, GPA calculator"],
      ["Department", "Faculty directory, calendar, gallery"],
      ["Timeline", "5 to 6 months"],
    ],
    tech: ["MongoDB", "Express", "React", "Node.js", "REST"],
    live: "https://cloud-campus.onrender.com/",
    source: "https://github.com/azad12614/Cloud_Campus",
  },
  {
    title: "Ticket Pipeline",
    image: ticketPipeline,
    category: "Backend",
    kind: "Solo",
    summary: "An async, AI-powered support ticket pipeline with two AI phases: triage, then a draft reply.",
    keyDecision: "A queue does the AI work, so the API never waits.",
    facts: [
      ["AI steps", "Sort the ticket, then draft a reply"],
      ["Failures", "Retry, then move to a dead-letter queue"],
      ["Live", "Progress updates over Socket.io"],
    ],
    tech: ["Node.js", "TypeScript", "Express 5", "PostgreSQL", "SQS", "Socket.io", "Zod"],
    source: "https://github.com/azad12614/Ticket_Pipeline",
  },
  {
    title: "CF Ladder",
    image: ladder,
    category: "Full stack",
    kind: "Personal",
    summary: "A Codeforces training platform used by 100+ bootcamp students.",
    keyDecision: "Tracks progress in real time for 100+ students.",
    facts: [
      ["Students", "Problem ladder rated 800 to 1400, progress, and an IIUC leaderboard"],
      ["Admins", "Manage problems and approve requests"],
      ["Users", "100+ bootcamp students"],
    ],
    tech: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    live: "https://cf-ladder.onrender.com/",
    source: "https://github.com/azad12614/Ladder",
  },
  {
    title: "Jontro",
    image: jontro,
    category: "Frontend",
    kind: "Personal",
    summary: "Free PDF and image tools that run in your browser. Your files never leave your device.",
    keyDecision: "All work happens on the device, so there is no upload.",
    facts: [
      ["Tools", "27: 14 for PDF, 13 for images"],
      ["Privacy", "A strict Content Security Policy blocks other sites"],
      ["Offline", "Works without a network after the first visit"],
    ],
    tech: ["TypeScript", "Astro", "React", "Tailwind CSS", "Web Workers", "Cloudflare"],
    live: "https://jontro.azad-jishan2003.workers.dev/",
    source: "https://github.com/azad12614/jontro",
  },
];

// Smaller builds, one row each
export const archive = [
  {
    title: "Ayah RTC",
    summary: "Website of AYAH Research & Training Center. Volunteer, in progress.",
    live: "https://ayahrtc.org/",
  },
  {
    title: "Learn4Climate",
    summary: "Climate education platform for NASA Space Apps. Team project.",
    live: "https://learn4climate.onrender.com/",
    source: "https://github.com/azad12614/NASA",
  },
  {
    title: "Task Tracker",
    summary: "A MERN task manager with a JWT-secured REST API.",
    live: "https://tasktracker12614.onrender.com/",
    source: "https://github.com/azad12614/TaskTracker",
  },
  {
    title: "CF Rating",
    summary: "A Codeforces rating leaderboard for IIUC CSE students. Now a page inside CF Ladder.",
    live: "https://cf-ladder.onrender.com/leaderboard",
    source: "https://github.com/azad12614/CF_Rating_IIUC",
  },
  {
    title: "Portfolio",
    summary: "This site, before the redesign. React, Vite.",
    live: "https://azad12614.me/",
    source: "https://github.com/azad12614/Portfolio_2.0/",
  },
  {
    title: "Hacker News",
    summary: "A clone in vanilla TypeScript with paginated feeds.",
    live: "https://azad12614.github.io/HackerNews/",
    source: "https://github.com/azad12614/HackerNews",
  },
  {
    title: "7GUIs",
    summary: "The 7GUIs benchmark in three React styles, including Jotai.",
    source: "https://github.com/azad12614/7GUIS",
  },
  {
    title: "VibeCast",
    summary: "A single-page app to discover trending movies and games.",
    live: "https://vibecast-entertainment.onrender.com/",
    source: "https://github.com/azad12614/Vibecast",
  },
  {
    title: "FlyHigh",
    summary: "A water-themed travel agency site.",
    live: "https://azad12614.github.io/FlyHigh/",
    source: "https://github.com/azad12614/FlyHigh",
  },
  {
    title: "Sleepy Heads",
    summary: "Sleep health prediction with machine learning. Team project.",
    source: "https://github.com/azad12614/SleepyHeads",
  },
  {
    title: "Color Picker",
    summary: "A Chrome extension to pick any color from the screen.",
    source: "https://github.com/azad12614/Color_Picker",
  },
];
