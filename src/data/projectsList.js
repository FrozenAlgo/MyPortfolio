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
      tag: "FINTECH · CLIENT",
      displayStyle: "editorial",
    },
    docs: ["/images/img1.jpg", "/images/img1.jpg", "/images/img1.jpg"],
    summary:
      "Multi-page corporate website built for a UK accounting firm, focused on clear service breakdowns, regulatory trust, and frictionless client inquiries.",
    description:
      "Designed and shipped end-to-end with Next.js App Router and Tailwind CSS through OFFSCRIPT. Structured around fast-loading service pages, mobile-first responsiveness, and clear lead-capture flows tailored for UK small-business clients.",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    highlight: "First paid international client project delivered via OFFSCRIPT",
    bullets: [
      "Architecture: Server-rendered Next.js App Router routes for fast load times and clean SEO metadata.",
      "Design & UX: Custom responsive layouts balancing financial credibility with modern visual hierarchy.",
      "Deployment: Continuous production deployment and domain configuration on Vercel.",
    ],
    links: {
      live: "https://finsparkaccounting.co.uk",
      source: null,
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
      tag: "INTERNAL ERP · SQL",
      displayStyle: "mono",
    },
    docs: ["/images/img1.jpg", "/images/img1.jpg", "/images/img1.jpg"],
    summary:
      "Production internal business management web application built during my internship to handle daily operational records, inventory tracking, and staff workflows.",
    description:
      "Engineered from scratch using core PHP and relational MySQL schemas in a live business environment. Replaced manual spreadsheet tracking with structured CRUD operations, role-based access views, and instant record filtering.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML / CSS"],
    highlight: "Deployed in a live business environment with real daily users",
    bullets: [
      "Database Design: Normalized MySQL tables with indexed queries for fast record lookups and reporting.",
      "Workflow Automation: Streamlined repetitive data entry and validation across internal staff accounts.",
      "Reliability: Built defensive server-side validation and clean error handling for non-technical operators.",
    ],
    links: {
      live: null,
      source: null,
    },
  },
  {
    slug: "offscript",
    featured: true,
    title: "OFFSCRIPT",
    subtitle: "Agency site & client delivery",
    ctaLabel: "View study",
    cardTheme: {
      gradient: "from-amber-700 via-orange-800 to-stone-950",
      accent: "text-amber-200",
      tag: "AGENCY · CO-FOUNDER",
      displayStyle: "display",
    },
    docs: ["/images/img1.jpg", "/images/img1.jpg", "/images/img1.jpg"],
    summary:
      "Co-founded digital marketing and web development agency platform — combining our public agency presence with repeatable client delivery workflows.",
    description:
      "Built as the digital home for OFFSCRIPT Marketing Agency in Islamabad, alongside reusable starter templates and component systems used to ship client websites quickly without sacrificing custom motion or polish.",
    stack: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    highlight: "Co-founder · Shipping real client websites end-to-end",
    bullets: [
      "Client Delivery: Reusable Next.js + Tailwind architecture that cuts new client site turnaround time.",
      "Brand & Motion: Custom micro-interactions and responsive typography built for high conversion.",
      "End-to-End Ownership: Handled everything from discovery and UI implementation to hosting handoff.",
    ],
    links: {
      live: null,
      source: null,
    },
  },
  {
    slug: "more-cooking",
    featured: true,
    title: "More Cooking",
    subtitle: "AI & full-stack experiments in the oven",
    ctaLabel: "Coming soon",
    cardTheme: {
      gradient: "from-rose-900 via-fuchsia-950 to-zinc-950",
      accent: "text-rose-300",
      tag: "R&D · AI LAB",
      displayStyle: "mono",
    },
    docs: ["/images/img1.jpg", "/images/img1.jpg", "/images/img1.jpg"],
    summary:
      "Ongoing sandbox of AI tooling prototypes, interactive UI experiments, and full-stack side builds currently in active development.",
    description:
      "A rotating lab where I test new tools before putting them into client work — including RAG document pipelines, interactive CLI components, and physics-driven web experiments.",
    stack: ["Next.js", "Python", "AI Tooling", "REST APIs"],
    highlight: "Active R&D · New builds added as soon as they ship",
    bullets: [
      "AI Exploration: Prototyping lightweight retrieval workflows and tool-calling assistants.",
      "Interactive UI: Experimenting with scroll-linked 3D transforms and spring-physics micro-interactions.",
    ],
    links: {
      live: null,
      source: "https://github.com/FrozenAlgo",
    },
  },
  {
    slug: "rag-doc-pilot",
    featured: false,
    title: "DocPilot RAG",
    subtitle: "Semantic knowledge retrieval · AI build",
    ctaLabel: "View project",
    cardTheme: {
      gradient: "from-violet-950 via-purple-900 to-neutral-950",
      accent: "text-violet-300",
      tag: "AI · VECTOR SEARCH",
      displayStyle: "editorial",
    },
    docs: ["/images/img1.jpg", "/images/img1.jpg", "/images/img1.jpg"],
    summary:
      "Context-aware document Q&A engine that chunks technical PDFs and markdown specs into vector embeddings with cited inline answers.",
    description:
      "Built to eliminate hallucinated answers over private technical documentation by pairing semantic chunk retrieval with strict source citations and streaming responses.",
    stack: ["Python", "Next.js", "Embeddings", "Tailwind CSS"],
    highlight: "Sub-second semantic retrieval across multi-file workspaces",
    bullets: [
      "Retrieval Pipeline: Recursive semantic text splitting with overlap preservation for accurate context windows.",
      "Grounded Output: Every generated response links back to exact source paragraphs.",
    ],
    links: {
      live: null,
      source: "https://github.com/FrozenAlgo",
    },
  },
  {
    slug: "pulse-commerce-ui",
    featured: false,
    title: "Pulse Storefront",
    subtitle: "High-speed headless storefront · Client concept",
    ctaLabel: "View project",
    cardTheme: {
      gradient: "from-cyan-900 via-slate-900 to-zinc-950",
      accent: "text-cyan-300",
      tag: "E-COMMERCE · MOTION",
      displayStyle: "display",
    },
    docs: ["/images/img1.jpg", "/images/img1.jpg", "/images/img1.jpg"],
    summary:
      "Conversion-focused headless storefront prototype engineered with optimistic cart state, instant filtering, and tactile micro-interactions.",
    description:
      "Designed for direct-to-consumer brands needing sub-100ms page transitions, fluid product galleries, and frictionless mobile checkout flows.",
    stack: ["Next.js", "React", "Framer Motion", "Tailwind CSS"],
    highlight: "99+ Lighthouse performance with fluid layout transitions",
    bullets: [
      "Zero-Latency UX: Optimistic drawer cart updates and instant client-side facet filtering.",
      "Responsive Motion: Hardware-accelerated Framer Motion transitions tuned for mobile touch.",
    ],
    links: {
      live: null,
      source: null,
    },
  },
];