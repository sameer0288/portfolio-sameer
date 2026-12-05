export interface Project {
  id: string;
  index: string;
  title: string;
  kind: string;
  summary: string;
  built: string[];
  impact: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  /** Ongoing work, shown with a live badge. */
  current?: boolean;
}

export interface MoreProject {
  title: string;
  what: string;
  stack: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  id: string;
  chapter: string;
  company: string;
  companyUrl?: string;
  role: string;
  period: string;
  location: string;
  headline: string;
  bullets: string[];
  stack: string[];
  certificateUrl?: string;
  certificateId?: string;
  certificateBadge?: string;
  current?: boolean;
  freelance?: boolean;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  url?: string;
  certificateId?: string;
}

const RESUME_DRIVE_ID = "1Bj-riZSYqMKnxaRKNktDy7L4Fc8shkgX";

export const PORTFOLIO_DATA = {
  personal: {
    name: "Sameer Ali",
    title: "Full-Stack & GenAI Engineer",
    years: "3.5+",
    email: "sameersheikh0288@gmail.com",
    phone: "+91 8306690288",
    github: "https://github.com/sameer0288",
    linkedin: "https://www.linkedin.com/in/sameer0288/",
    x: "https://x.com/sameerxdev",
    portfolio: "https://sameerxdev.netlify.app/",
    // Google Drive is the single source of truth for the résumé: update the Drive file and the site follows.
    resumeUrl: `https://drive.google.com/uc?export=download&id=${RESUME_DRIVE_ID}`,
    resumeDriveView: `https://drive.google.com/file/d/${RESUME_DRIVE_ID}/view?usp=sharing`,
    resumeDrivePreview: `https://drive.google.com/file/d/${RESUME_DRIVE_ID}/preview`,
    avatarUrl: "/images/sameer.jpg",
    freelance: {
      client: "MPRAR",
      clientUrl: "https://mprar.com/",
      since: "Feb 2026",
      what: "Workforce SaaS for UK companies: Central admin portal and Pulse employee app",
    },
    status: {
      now: "SDE-1 at Techdome + freelance for MPRAR, a UK workforce SaaS",
      last: "Kuanta, AI deal scouting over 10M+ startup records",
      base: "India · open to relocate",
      looking: "Full-time product and startup teams: full-stack, backend, GenAI",
    },
  },

  record: [
    { value: "10M+", label: "startup records scraped and vectorized into Milvus at Kuanta" },
    { value: "2M+", label: "daily active users on SBI YONO 2.0, supported at TCS" },
    { value: "~30%", label: "PostgreSQL query latency cut on banking workflows" },
    { value: "~60%", label: "API response time cut with Redis caching" },
    { value: "1,000+", label: "local business users on GrowZa, my live SaaS CRM" },
    { value: "28", label: "companies on MPRAR, the workforce SaaS I'm building for a UK client" },
  ],

  projects: [
    {
      id: "mprar-crm",
      index: "01",
      title: "MPRAR — Central & Pulse",
      kind: "Workforce SaaS · UK client · freelance since Feb 2026",
      current: true,
      summary:
        "A workforce management platform for UK companies. Central is the admin portal; Pulse is the employee app for shifts, HR and leave.",
      built: [
        "Clock-in/out with shift verification, timesheets, HR records, training and leave approvals",
        "Role-based access across companies, multi-company subscription billing",
        "PostgreSQL schema and transactions for audited attendance data",
      ],
      impact: "1,000+ users across 28 companies (17 paying), helping the client scale and grow revenue",
      stack: ["React", "Node.js", "PostgreSQL", "REST APIs", "RBAC"],
      liveUrl: "https://mprar.com/",
      imageUrl: "/images/projects/mprar-home.png",
    },
    {
      id: "kuanta-ai",
      index: "02",
      title: "Kuanta AI",
      kind: "AI deal scouting · professional work",
      summary:
        "Kuanta helps investors, corporates and public institutions discover and evaluate startups against one consistent standard. I worked on the data and search layer behind it.",
      built: [
        "Python/FastAPI service that scrapes, cleans and vectorizes 10M+ startup records into Milvus",
        "RAG-based deal scouting: similarity search for comparable startups and competitor finding",
        "AI pitch deck evaluation, benchmarked against millions of startups",
        "REST APIs wired to the React/TypeScript front end and multi-LLM workflows (Claude, Gemini, Perplexity Sonar)",
      ],
      impact: "10M+ startup records searchable by meaning, not keywords",
      stack: ["Python", "FastAPI", "Milvus", "Embeddings", "RAG", "React", "TypeScript"],
      liveUrl: "https://kuanta.ai/",
      imageUrl: "/images/projects/kuanta.png",
    },
    {
      id: "growza",
      index: "03",
      title: "GrowZa",
      kind: "SaaS CRM · my own product",
      summary:
        "Every bill a salon, gym, café or clinic writes is a customer they can bring back. GrowZa turns daily billing into a customer list and handles the follow-up.",
      built: [
        "QR table and counter ordering with no app download",
        "Customer lists built automatically from billing",
        "Automated WhatsApp re-engagement flows",
      ],
      impact: "1,000+ local business users",
      stack: ["Next.js", "React", "Node.js", "Tailwind CSS", "WhatsApp"],
      liveUrl: "https://www.growza.me/",
      imageUrl: "/images/projects/growza.png",
    },
    {
      id: "rfp-automation",
      index: "04",
      title: "RFP → Proposal Automation",
      kind: "GenAI workflow · Techdome",
      summary:
        "Writing project proposals from client RFPs was slow, manual work. I built an AI flow that reads the RFP and drafts a structured proposal.",
      built: [
        "AI automation flow that takes a client RFP as input",
        "Generates a structured project proposal ready for review",
      ],
      impact: "Manual proposal drafting replaced with a repeatable flow that supports business growth",
      stack: ["LLMs", "Prompt engineering", "AI workflow automation"],
    },
    {
      id: "slotsync",
      index: "05",
      title: "SlotSync",
      kind: "Marketplace + inventory platform · C# / .NET",
      summary:
        "Book a meeting room, desk or event space by the hour across 6 cities, with a warehouse and inventory system on the same platform. Built end to end on .NET with a React front end.",
      built: [
        "Smart slot finder that respects opening hours in each city's time zone, existing bookings and per-space buffers",
        "No double booking: server-side overlap checks with optimistic concurrency; 10 simultaneous requests, exactly 1 succeeds",
        "Holds, simulated payments with idempotency keys, refunds, and an admin analytics dashboard: revenue, utilization, cancellations, peak hours",
        "Inventory core: stock ledger, FEFO reservations, purchase orders with GST, and 12 roles / 45 permissions enforced per endpoint",
      ],
      impact: "124 automated tests, including concurrency tests against a real SQL Server",
      stack: ["C#", "ASP.NET Core", ".NET 10", "EF Core", "SQL Server", "JWT", "React 19", "TypeScript", "Docker"],
      githubUrl: "https://github.com/sameer0288/SlotSync",
      imageUrl: "/images/projects/slotsync-admin.png",
    },
    {
      id: "leadpilot",
      index: "06",
      title: "LeadPilot",
      kind: "Agentic AI · hackathon build",
      summary:
        "An autonomous B2B lead discovery platform, built for the TinyFish hackathon. Describe your ideal customer in plain language and agents go find them.",
      built: ["Agentic AI pipeline that turns a natural-language brief into qualified leads", "TypeScript full-stack app"],
      impact: "GenAI product designed and shipped end to end",
      stack: ["TypeScript", "Agentic AI", "LLMs"],
      githubUrl: "https://github.com/sameer0288/leadpilot",
    },
    {
      id: "journeywise-ai",
      index: "07",
      title: "JourneyWise AI",
      kind: "AI career co-pilot · my own product",
      summary: "An LLM platform that scores résumés, runs mock interviews and shows the gap between a résumé and a job description.",
      built: ["Résumé scoring against a structured rubric", "Mock interview practice with instant feedback", "Résumé vs JD gap analysis"],
      impact: "GenAI product built end to end",
      stack: ["Next.js", "TypeScript", "LLM APIs"],
      imageUrl: "/images/projects/journeywise.png",
    },
  ] as Project[],

  moreProjects: [
    { title: "SmartOps", what: "Internal operations and task accountability system", stack: "MERN", githubUrl: "https://github.com/sameer0288/smart-ops" },
    { title: "Form Builder", what: "Dynamic form builder", stack: "MERN, TypeScript", liveUrl: "https://easyformbuilder.netlify.app/", githubUrl: "https://github.com/sameer0288/form-builder" },
    { title: "Bus Ticket Booking", what: "Search and book bus tickets", stack: "React, Node.js", liveUrl: "https://mybus-app.netlify.app/", githubUrl: "https://github.com/sameer0288/ticket-booking-app-frontend" },
    { title: "Weather Monitoring", what: "Real-time data processing with rollups and aggregates", stack: "Node.js", githubUrl: "https://github.com/sameer0288/weather-monitoring-system" },
    { title: "Rule Engine", what: "Build, combine and evaluate rules against user data", stack: "JavaScript", githubUrl: "https://github.com/sameer0288/rule-engine" },
    { title: "Spam Email Detection", what: "ML classifier for spam email", stack: "Python, ML", githubUrl: "https://github.com/sameer0288/AI-Based-Spam-Email-Detection-System" },
    { title: "Microsoft FRT Project", what: "Final project of the Microsoft Future Ready Talent internship", stack: "Web", liveUrl: "https://sameer0288.github.io/Future-ready-talent-final-project/", githubUrl: "https://github.com/sameer0288/Future-ready-talent-final-project" },
    { title: "Movie Library", what: "Movie discovery on the TMDB API", stack: "React, Node.js", githubUrl: "https://github.com/sameer0288/movie-library" },
  ] as MoreProject[],

  experience: [
    {
      id: "techdome",
      chapter: "05",
      current: true,
      company: "Techdome",
      role: "Software Development Engineer 1 (SDE-1)",
      period: "Jun 2026 — Present",
      location: "Indore, India",
      headline: "Healthcare EMR backend, performance, and an AI proposal flow.",
      bullets: [
        "Build and maintain backend features for a healthcare EMR platform in Node.js, Python and PostgreSQL, including the subscription and billing module and usage-based access control.",
        "Built an AI-based proposal generation flow that turns client RFPs into structured project proposals, replacing manual drafting and supporting business growth.",
        "Improved EMR performance by rewriting heavy SQL queries, adding targeted indexes and introducing Redis caching, cutting API and page-load latency.",
      ],
      stack: ["Node.js", "Python", "PostgreSQL", "Redis", "LLMs"],
    },
    {
      id: "mprar",
      chapter: "04",
      company: "MPRAR (UK client)",
      companyUrl: "https://mprar.com/",
      role: "Freelance Full-Stack Engineer",
      period: "Feb 2026 — Present",
      location: "Remote · UK",
      headline: "Building Central and Pulse, a workforce SaaS used by 28 companies.",
      bullets: [
        "Build the Central admin portal and Pulse employee app: clock-in/out with shift verification, timesheets, HR records, training and leave approvals.",
        "Role-based access across companies, multi-company subscription billing, and PostgreSQL transactions for audited attendance data.",
        "The platform serves 1,000+ users across 28 companies (17 paying), and the work is helping the client scale and grow revenue.",
      ],
      stack: ["React", "Node.js", "PostgreSQL", "REST APIs", "RBAC"],
      current: true,
      freelance: true,
    },
    {
      id: "kuanta",
      chapter: "03",
      company: "Kuanta",
      companyUrl: "https://kuanta.ai/",
      role: "Software Engineer, Full Stack & AI Systems",
      period: "Dec 2025 — Jun 2026",
      location: "Remote",
      headline: "AI deal scouting over 10M+ startup records.",
      bullets: [
        "Scraped, cleaned and vectorized 10M+ startup and investor records into Milvus through a Python/FastAPI service with Pydantic schemas and normalization pipelines.",
        "Helped build RAG-based deal scouting: similarity search for comparable startups, competitor finding and AI pitch deck evaluation, benchmarked against millions of startups.",
        "Designed REST APIs and connected AI search to the React/TypeScript front end and multi-LLM workflows across Claude, Gemini and Perplexity Sonar.",
      ],
      stack: ["Python", "FastAPI", "Milvus", "RAG", "React", "TypeScript"],
    },
    {
      id: "tcs",
      chapter: "02",
      company: "Tata Consultancy Services (TCS)",
      role: "Assistant System Engineer, Full Stack & Production Support",
      period: "Oct 2024 — Dec 2025",
      location: "Mumbai, India",
      headline: "SBI YONO 2.0, a banking platform with 2M+ daily active users.",
      bullets: [
        "Supported backend services and React modules on SBI YONO 2.0 and debugged UI-to-microservice integration issues.",
        "Cut PostgreSQL query latency by ~30% through query tuning; resolved production incidents using root-cause analysis and Grafana monitoring.",
      ],
      stack: ["React", "Microservices", "PostgreSQL", "Grafana"],
    },
    {
      id: "markoknow",
      chapter: "01",
      company: "Markoknow",
      role: "MERN Stack Intern",
      period: "Jan 2023 — May 2023",
      location: "Remote",
      headline: "Where it started: Node.js APIs and Redis caching.",
      bullets: [
        "Built Node.js/Express APIs with Redis caching for a SaaS platform, cutting response times by ~60%.",
        "Earned the Silver Belt badge and a letter of recommendation (certificate ID 110080).",
      ],
      stack: ["Node.js", "Express", "Redis", "MongoDB"],
      certificateUrl: "https://drive.google.com/file/d/1XbJS6dSRiW62hg5Lz29BGc-0ojNn38PR/view?usp=sharing",
      certificateId: "110080",
      certificateBadge: "Silver Belt Badge",
    },
  ] as ExperienceItem[],

  skills: [
    { title: "Frontend", skills: ["React.js", "Next.js (App Router)", "TypeScript", "JavaScript", "Redux", "Zustand", "Tailwind CSS"] },
    { title: "Backend", skills: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs", "Microservices", "WebSockets"] },
    { title: "C# & .NET", skills: ["C#", "ASP.NET Core", ".NET", "EF Core", "SQL Server"] },
    { title: "Data", skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Milvus", "Web scraping", "ETL pipelines"] },
    { title: "GenAI", skills: ["LLM integration", "RAG", "Embeddings", "Vector & similarity search", "Prompt engineering", "AI workflow automation"] },
    { title: "Cloud & Delivery", skills: ["AWS", "Azure", "Docker", "GitHub Actions", "Linux", "Grafana"] },
  ] as SkillGroup[],

  education: [
    {
      institution: "Anand International College of Engineering (RTU), Jaipur",
      degree: "B.Tech, Computer Science (Artificial Intelligence)",
      period: "2020 — 2024",
      grade: "CGPA 8.95 / 10",
    },
    {
      institution: "Senior Secondary (Class XII), RBSE",
      degree: "PCM",
      period: "2019",
      grade: "93% · Physics 99/100, Mathematics 96/100",
    },
  ],

  certifications: [
    { title: "MERN Stack Internship, Silver Belt Badge", issuer: "Markoknow", certificateId: "110080", url: "https://drive.google.com/file/d/1XbJS6dSRiW62hg5Lz29BGc-0ojNn38PR/view?usp=sharing" },
    { title: "Programming for Everybody (Python)", issuer: "University of Michigan", url: "https://www.coursera.org/account/accomplishments/records/RKQVPMKFNVTW" },
    { title: "Google Cloud Essentials", issuer: "Google Cloud Skills Boost", url: "https://www.cloudskillsboost.google/public_profiles/89c80102-34a8-43b2-9c60-7ffddc8f1767" },
    { title: "Azure Fundamentals Cloud Skills Challenge", issuer: "Microsoft", url: "https://drive.google.com/file/d/1BOiN2u_RFH-Yn_edHeGRcKmD7mU037c3/view" },
    { title: "Java Training", issuer: "Spoken Tutorial, IIT Bombay", url: "https://drive.google.com/file/d/1Q7ZyAx_5c5q5MvMIQGyy1CoqAnA1nU6f/view" },
    { title: "Node.js Summer Internship", issuer: "Celebal Technologies", url: "https://drive.google.com/file/d/1K0YKH6giywvr4-U3jANCbX6Z39f2LlQ9/view" },
  ] as CertificationItem[],

  achievements: [
    "Runner-up, iNeuron Hackathon, for a GenAI app that turns images into blog posts",
    "Microsoft Future Ready Talent intern",
    "Flipkart GRiD 5.0, Software Development track",
    "Recommended for Officer Entry by SSB, Indian Army (TES-44, 2021)",
    "250+ DSA problems solved · 95+ public GitHub repositories",
  ],
};
