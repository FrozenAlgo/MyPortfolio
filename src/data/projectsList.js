// src/data/projectsList.js

export const FOLDER_PROJECTS = [
  {
    slug: "finspark",
    featured: true,
    title: "Finspark",
    subtitle: "UK accounting firm website · Client work",
    ctaLabel: "View project",
    cardTheme: {
      gradient: "from-emerald-900 via-teal-800 to-zinc-950",
      accent: "text-emerald-300",
      tag: "CLIENT · NEXT.JS",
      displayStyle: "editorial",
    },
    docs: ["/images/img1.jpg", "/images/img1.jpg", "/images/img1.jpg"],
    summary:
      "Multi-page website for a UK accounting firm — services, trust signals, and a clear path for new client inquiries.",
    description:
      "Shipped end-to-end with Next.js App Router and Tailwind through OFFSCRIPT. Mobile-first layouts, structured service pages, and a working contact form for a real UK client on a custom domain.",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    highlight: "First paid international client site — live in production",
    bullets: [
      "App Router pages: Home, About, Services, Contact, Testimonials.",
      "Contact form wired to client email; deployed on Vercel with custom domain.",
      "Built for credibility: clear hierarchy, fast load, mobile-first layout.",
    ],
    links: {
      live: "https://finsparkaccounting.co.uk",
      source: null, // private repo — fine to leave null
    },
  },
  {
    slug: "accident-alert-iot",
    featured: true,
    title: "Accident Alert IoT System",
    subtitle: "Final year project · Hardware + Flutter app",
    ctaLabel: "View project",
    cardTheme: {
      gradient: "from-rose-950 via-red-900 to-zinc-950",
      accent: "text-rose-300",
      tag: "FYP · IOT",
      displayStyle: "editorial",
    },
    docs: ["/images/img1.jpg", "/images/img1.jpg", "/images/img1.jpg"],
    summary:
      "Vehicle collision detection that alerts emergency contacts with live GPS — ESP32 hardware, Flutter app, and Firebase.",
    description:
      "Team final-year project at SZABIST. Hardware detects impact (IMU / vibration), captures GPS, and notifies contacts over GSM (SMS / call). Flutter app handles contacts, dashboard, map pin, alert history, and manual SOS. Firebase syncs sensor and user data.",
    stack: ["Flutter", "Firebase", "ESP32", "GPS", "GSM", "Arduino"],
    highlight: "End-to-end IoT: detect → locate → alert",
    bullets: [
      "Hardware: ESP32 + IMU/vibration sensing, GPS fix, GSM alert path.",
      "App: Flutter — auth, emergency contacts, live map, alert history, SOS.",
      "Cloud: Firebase for sync and notifications.",
    ],
    links: {
      live: null,
      source: "https://github.com/FrozenAlgo/alerts",
    },
  },
  {
    slug: "sps-business-system",
    featured: true,
    title: "SPS Business System",
    subtitle: "PHP + MySQL internal tool · Internship",
    ctaLabel: "View project",
    cardTheme: {
      gradient: "from-indigo-950 via-blue-900 to-slate-900",
      accent: "text-sky-300",
      tag: "INTERNSHIP · PHP",
      displayStyle: "mono",
    },
    docs: ["/images/img1.jpg", "/images/img1.jpg", "/images/img1.jpg"],
    summary:
      "Internal business web app built during internship for operational records and day-to-day workflows.",
    description:
      "Core PHP + MySQL system used in a live business environment at Software Productivity Strategist. Replaced spreadsheet-style tracking with structured CRUD, filtering, and practical staff workflows.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML / CSS"],
    highlight: "Used by real people in a live business environment",
    bullets: [
      "Relational MySQL schema and CRUD for operational data.",
      "Built for real internal use, not a classroom-only demo.",
      "Internship delivery at SPS.",
    ],
    links: {
      live: null,
      source: "https://github.com/FrozenAlgo/sps-demo",
    },
  },
  {
    slug: "country-insights",
    featured: false,
    title: "CountryInsights",
    subtitle: "Country search & details · Personal build",
    ctaLabel: "View project",
    cardTheme: {
      gradient: "from-sky-950 via-blue-900 to-zinc-950",
      accent: "text-sky-300",
      tag: "WEB · API",
      displayStyle: "editorial",
    },
    docs: ["/images/img1.jpg", "/images/img1.jpg", "/images/img1.jpg"],
    summary:
      "Search any country and get structured details in a clean, readable UI.",
    description:
      "JavaScript app that fetches and displays country information on search — flags, region, and key facts in a simple interface. Built to practice API consumption and clean front-end presentation.",
    stack: ["JavaScript", "HTML / CSS", "REST APIs"],
    highlight: "Fast country lookup with clean detail cards",
    bullets: [
      "Search-driven UI that loads country details on demand.",
      "Focus on readable layout and practical API integration.",
    ],
    links: {
      live: null,
      source: "https://github.com/FrozenAlgo/CountryInsights",
    },
  },
  {
    slug: "flip-card-game",
    featured: false,
    title: "Flip Card Game",
    subtitle: "Memory game with timer · Interactive UI",
    ctaLabel: "View project",
    cardTheme: {
      gradient: "from-violet-950 via-purple-900 to-zinc-950",
      accent: "text-violet-300",
      tag: "GAME · UI",
      displayStyle: "display",
    },
    docs: ["/images/img1.jpg", "/images/img1.jpg", "/images/img1.jpg"],
    summary:
      "Interactive memory card game with flip animations and a timer — small but polished UI practice.",
    description:
      "Match pairs under time pressure. Built as a front-end exercise in state, animation, and game feel. Fits the playground tone of this portfolio.",
    stack: ["JavaScript", "HTML / CSS"],
    highlight: "Timer + flip animations in a tight interactive loop",
    bullets: [
      "Card flip interactions and match logic.",
      "Timer-driven rounds for replay value.",
    ],
    links: {
      live: null,
      source: "https://github.com/FrozenAlgo/Flip-Card-Game",
    },
  },
  {
    slug: "movie-recommendation",
    featured: false,
    title: "Movie Recommendation",
    subtitle: "Popular & latest movies browser · Personal build",
    ctaLabel: "View project",
    cardTheme: {
      gradient: "from-orange-950 via-amber-900 to-zinc-950",
      accent: "text-amber-300",
      tag: "WEB · API",
      displayStyle: "editorial",
    },
    docs: ["/images/img1.jpg", "/images/img1.jpg", "/images/img1.jpg"],
    summary:
      "Browse latest and popular movies in a simple recommendation-style interface.",
    description:
      "JavaScript front end that surfaces popular and recent titles. Practice project for API-driven lists, cards, and browsing UX.",
    stack: ["JavaScript", "HTML / CSS", "REST APIs"],
    highlight: "API-driven movie browsing UI",
    bullets: [
      "Lists for popular and latest titles.",
      "Card-based layout focused on quick scanning.",
    ],
    links: {
      live: null,
      source: "https://github.com/FrozenAlgo/MovieRecomendation",
    },
  },
  {
    slug: "lab",
    featured: false,
    title: "Lab",
    subtitle: "Bootcamp builds & experiments · In progress",
    ctaLabel: "In progress",
    cardTheme: {
      gradient: "from-zinc-800 via-neutral-900 to-black",
      accent: "text-zinc-300",
      tag: "LEARNING · PUBLIC",
      displayStyle: "mono",
    },
    docs: ["/images/img1.jpg", "/images/img1.jpg", "/images/img1.jpg"],
    summary:
      "Public learning log for PSEB × atomcamp work and small experiments — only real pieces get listed.",
    description:
      "Not a finished product page. Holds bootcamp notebooks, scraping/ML practice, and small web experiments as they exist. Deeper GenAI / RAG work gets added when the course and repos actually have something to show.",
    stack: ["Python", "Jupyter", "ML", "Next.js"],
    highlight: "Learning in public — no vaporware case studies",
    bullets: [
      "Current focus: Python, web scraping, classical ML algorithms.",
      "Repos: AI_Bootcamp and related task repos on GitHub.",
      "Next in course: deep learning, then GenAI / applied AI modules.",
    ],
    links: {
      live: null,
      source: "https://github.com/FrozenAlgo/AI_Bootcamp",
    },
  },
];