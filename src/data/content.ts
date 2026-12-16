export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Toolkit", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const HERO_MARQUEE = [
  "Full-Stack Engineering",
  "Applied AI & RAG",
  "Machine & Deep Learning",
  "Next.js / React",
  "Type-Safe Code",
  "Product Thinking",
  "Performance First",
];

export const STATS = [
  { value: 8.66, decimals: 2, suffix: "", label: "CGPA — Distinction", sub: "GH Raisoni University · CE" },
  { value: 5, decimals: 0, suffix: "+", label: "Products Shipped Live", sub: "Full-Stack & Client Work" },
  { value: 6, decimals: 0, suffix: "mo", label: "Industry Internship", sub: "Bizleap Inc, Nagpur" },
  { value: 25, decimals: 0, suffix: "+", label: "Technologies Mastered", sub: "Frontend · Backend · ML/AI" },
];

export const SKILL_GROUPS = [
  {
    id: "01",
    title: "Frontend Engineering",
    blurb: "Interfaces that feel instant and alive.",
    skills: [
      { name: "Next.js" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Tailwind CSS" },
      { name: "HTML5 & CSS3" },
      { name: "Motion" },
    ],
  },
  {
    id: "02",
    title: "Backend & Data",
    blurb: "APIs and schemas built to scale cleanly.",
    skills: [
      { name: "Node.js" },
      { name: "Express" },
      { name: "PostgreSQL (Neon)" },
      { name: "Supabase" },
      { name: "Prisma" },
      { name: "MongoDB" },
      { name: "REST APIs" },
      { name: "Better Auth / JWT" },
    ],
  },
  {
    id: "03",
    title: "AI, ML & Deep Learning",
    blurb: "Predictive modeling, neural architectures & RAG.",
    skills: [
      { name: "TensorFlow" },
      { name: "PyTorch" },
      { name: "Keras" },
      { name: "scikit-learn" },
      { name: "Neural Networks" },
      { name: "Transfer Learning" },
      { name: "Random Forest" },
      { name: "Gradient Boosting" },
      { name: "Classification" },
      { name: "Gemini Flash" },
      { name: "RAG Pipelines" },
      { name: "LangChain" },
      { name: "Vector Search" },
      { name: "Python" },
      { name: "Pandas / NumPy" },
      { name: "Matplotlib" },
    ],
  },
  {
    id: "04",
    title: "Tools & Workflow",
    blurb: "Shipping discipline, every single day.",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Vercel" },
      { name: "Postman" },
      { name: "Linux / Bash" },
      { name: "Figma" },
    ],
  },
];

export interface Project {
  id: string;
  title: string;
  category: string;
  /** broad bucket used for filtering — keeps `category` free to stay specific */
  type: "AI Products" | "Web & Commerce" | "SaaS & Tools";
  year: string;
  role?: string;
  client?: string;
  description: string;
  long: string;
  highlights?: string[];
  architecture?: string;
  stack: string[];
  image: string;
  /** public live deployment */
  live?: string;
  /** github repository url */
  github?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "jewel-bot",
    title: "Jewel Bot — AI Chatbot & Admin Panel",
    category: "AI Chatbot & Discovery",
    type: "AI Products",
    year: "2026",
    role: "AI & Full-Stack Developer",
    client: "Fine Jewellery Client Project",
    description:
      "Conversational AI sales and discovery assistant powered by Gemini 2.5 Flash, featuring WhatsApp integration, customer enquiry chat, and a Neon Postgres admin panel.",
    long: "A production-grade AI conversational platform engineered for a jewellery business to handle customer enquiries. Designed to replicate an in-store consultant, the bot interprets complex natural language inquiries regarding carat, metal purity, certification, pricing, and occasions, providing intelligent real-time recommendations. Integrated directly with WhatsApp alongside a synchronized customer-facing chat interface and an administrative management panel connected to Neon Postgres.",
    highlights: [
      "Gemini 2.5 Flash AI Engine: Hand-tuned prompt engineering ensuring grounded, on-brand jewellery consultation and zero hallucinations.",
      "Chatbot & WhatsApp Integration: Built the chatbot interface, integrated it with WhatsApp, and designed the customer interaction workflow.",
      "Admin Panel & Neon Postgres: Developed the admin management UI connected to Neon PostgreSQL for inventory data, leads, and chatbot responses.",
      "Next.js App Router Architecture: Fast streaming responses, server components, and responsive mobile-optimized UI.",
    ],
    architecture:
      "Built with Next.js App Router and TypeScript. Chat completions are powered by Google's Gemini 2.5 Flash API with WhatsApp workflow integration. Customer inquiries, product catalog data, and consultation histories are persisted in a serverless Neon PostgreSQL database.",
    stack: ["Next.js", "Gemini 2.5 Flash", "WhatsApp API", "TypeScript", "Neon Postgres", "Tailwind CSS"],
    image: "/images/project-jewelbot.webp",
    live: "https://jewel-bota.vercel.app",
    github: "https://github.com/paradkar267/jewel-bot",
  },
  {
    id: "rag-video-assistant",
    title: "AI RAG Video Teaching Assistant",
    category: "GenAI & Vector Search",
    type: "AI Products",
    year: "2025–2026",
    role: "Lead AI Developer",
    client: "Academic Project · GH Raisoni University",
    description:
      "Retrieval-Augmented Generation (RAG) assistant transforming video lecture series into searchable knowledge with semantic vector retrieval and timestamp citations.",
    long: "An intelligent course assistant that solves student comprehension bottlenecks in long-form technical video courses. The system ingests lecture videos, performs audio extraction, automated transcription, and semantic chunking with contextual overlap. High-dimensional vector embeddings are stored in a vector database for semantic similarity matching. When students ask conceptual or troubleshooting questions, the pipeline retrieves the most relevant lecture chunks and generates explainable, factual answers accompanied by exact lesson and timestamp citations.",
    highlights: [
      "End-to-End RAG Pipeline: Implemented audio transcription, semantic chunking, and embedding generation for full-length technical courses.",
      "Semantic Vector Retrieval: High-accuracy similarity search matching student questions with precise lecture segments.",
      "Explainable Timestamp Citations: Every generated answer provides exact video lesson references and clickable timestamp bookmarks.",
      "Hallucination Guardrails: Context-bounded prompting ensuring answers rely strictly on course lecture material.",
    ],
    architecture:
      "Python and LangChain backend orchestrating transcription pipelines and text embedding. Vector chunks are indexed in a vector store for fast cosine-similarity retrieval. Grounded context is synthesized via LLMs with custom prompt templates that enforce source attribution with lesson IDs and minute:second timestamps.",
    stack: ["Python", "LangChain", "Vector Database", "FastAPI", "React", "TypeScript", "Tailwind CSS"],
    image: "/images/project-courselens.webp",
    github: "https://github.com/paradkar267/LLM-project",
  },
  {
    id: "bt-templates",
    title: "BT Templates",
    category: "Design System & SaaS",
    type: "SaaS & Tools",
    year: "2026",
    role: "Full-Stack Developer Intern",
    client: "Bizleap Inc",
    description:
      "Production-ready digital template marketplace featuring React & Supabase cart/checkout flows, Razorpay payments, coupon validation, and live preview sandboxes.",
    long: "A curated marketplace and library of modern website templates engineered at Bizleap Inc for founders, agencies, and creators. Built the cart and multi-step checkout flow with coupon validation, cross-sell recommendations, interactive live sandbox previews, and Razorpay payment processing.",
    highlights: [
      "Cart & Multi-Step Checkout: Built end-to-end cart state and multi-step checkout flow with coupon validation and cross-sell recommendations.",
      "Supabase & Razorpay Integration: Managed template catalog, order persistence, and payment verification seamlessly.",
      "Interactive Live Sandboxes: Embedded device previewers allowing users to test templates across mobile, tablet, and desktop breakpoints.",
      "Sub-Second Performance: Optimized React components and Tailwind CSS design tokens for instant template evaluation.",
    ],
    architecture:
      "Architected with React, Next.js, and Supabase for authentication, cart/order persistence, and coupon validation, paired with Razorpay for transactional checkout.",
    stack: ["React", "Next.js", "Supabase", "Razorpay", "Tailwind CSS", "Framer Motion"],
    image: "/images/bttemplate.webp",
    live: "https://bt-templates.vercel.app",
  },
  {
    id: "rajwadi",
    title: "Rajwadi Rajputi Poshak",
    category: "Luxury E-Commerce",
    type: "Web & Commerce",
    year: "2025",
    role: "Full-Stack Web Developer",
    client: "Rajwadi Rajputi Poshak",
    description:
      "Luxury ethnic-wear D2C e-commerce platform with Next.js, Prisma, Neon PostgreSQL, Razorpay checkout, order analytics admin dashboard, and Meta WhatsApp notifications.",
    long: "A full-stack D2C e-commerce platform and admin suite built for Rajwadi Rajputi Poshak, a traditional Rajasthani clothing and jewellery label. Engineered the backend, Better Auth authentication, Cloudinary media pipelines, Razorpay payments, an admin dashboard with order analytics, automated WhatsApp Business API notifications via Meta Cloud API, and complete site redesigns.",
    highlights: [
      "Full-Stack D2C Architecture: Built backend APIs and admin panel with Next.js, TypeScript, Prisma, Neon PostgreSQL, Cloudinary, and Better Auth.",
      "Order Analytics & Admin Suite: Built a comprehensive admin dashboard for tracking orders, inventory, and sales analytics.",
      "WhatsApp Business API Notifications: Configured real-time automated order notifications via Meta Cloud API.",
      "Razorpay Payment Gateway & Redesigns: Implemented secure transactional checkout and executed full storefront redesigns.",
    ],
    architecture:
      "Next.js and TypeScript full-stack storefront backed by Prisma ORM and Neon PostgreSQL, with Better Auth session management, Cloudinary media optimization, Razorpay payments, and Meta Cloud API WhatsApp webhooks.",
    stack: ["Next.js", "TypeScript", "Prisma", "Neon Postgres", "Razorpay", "Better Auth", "Cloudinary"],
    image: "/images/rajwadi.webp",
    live: "https://www.rajwadirajputiposhak.com",
  },
  {
    id: "hey-investor",
    title: "Hey Investor",
    category: "Real Estate Portal",
    type: "Web & Commerce",
    year: "2026",
    role: "Full-Stack Developer",
    client: "Hey Investor Nagpur",
    description:
      "Real estate CRM and discovery platform built on Next.js and Supabase, featuring a property recommendation chatbot, editorial blog section, and interactive locality filters.",
    long: "A property intelligence and real estate CRM platform tailored for the Nagpur real estate ecosystem. Built on Next.js and Supabase, featuring an AI-assisted property recommendation chatbot, a dedicated real estate insights blog section, localized price analytics, interactive maps, and automated buyer enquiry routing.",
    highlights: [
      "Property Recommendation Chatbot: Developed an interactive chatbot guiding buyers to matching listings based on budget and preferences.",
      "CRM & Blog Section: Built a content-rich blog section and lead management workflow on Next.js and Supabase.",
      "Multi-Facet Search & Maps: Detailed filtering across Nagpur micro-markets paired with Google Maps boundary views.",
      "SEO-First Architecture: Programmatic metadata and semantic HTML driving top search ranks for regional real estate queries.",
    ],
    architecture:
      "Built on Next.js and Supabase for real-time listings, CRM lead workflows, blog publishing, and conversational property recommendations alongside Google Maps API.",
    stack: ["Next.js", "Supabase", "TypeScript", "Google Maps API", "Tailwind CSS"],
    image: "/images/heyinvester.webp",
    live: "https://www.heyinvestor.in",
  },
  {
    id: "pankaj-overseas",
    title: "Pankaj Overseas Exports",
    category: "Corporate Trade Portal",
    type: "Web & Commerce",
    year: "2025",
    role: "Frontend & Web Developer",
    client: "Pankaj Overseas Exports",
    description:
      "Global import-export corporate presence featuring comprehensive product catalogs, international trade routes, and B2B inquiry flows.",
    long: "A global corporate digital presence designed for Pankaj Overseas Exports, an international merchant trading firm. Showcases industrial export catalogs, quality certifications, international shipping corridors, and supply chain capabilities. Features a structured B2B Request For Quote (RFQ) pipeline that captures international buyer specifications, cargo volumes, and incoterms to generate high-value qualified trade leads.",
    highlights: [
      "B2B Product & Export Catalog: Structured technical specifications, minimum order quantities (MOQ), and packaging details.",
      "Global Trade Route Mapping: Interactive visualization of export shipping corridors and destination ports across continents.",
      "High-Converting RFQ Pipeline: Streamlined quote request workflows that capture buyer parameters and trade terms.",
      "Global Edge Delivery: Static site generation hosted on Vercel Edge Network for rapid loading across international regions.",
    ],
    architecture:
      "Static site generation with Next.js and TypeScript, styled with Tailwind CSS. Optimized for strict web vitals and fast delivery across continents via CDN edge caching with comprehensive schema.org metadata for international search engines.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "SEO Best Practices"],
    image: "/images/pankaj.webp",
    live: "https://www.pankajoverseasexports.com",
  },
  {
    id: "united-logistics",
    title: "United Logistics (New India 3D)",
    category: "3D Web Experience",
    type: "SaaS & Tools",
    year: "2026",
    role: "Creative Frontend Developer",
    client: "New India Logistics",
    description:
      "Immersive 3D logistics storytelling experience with WebGL fleet rendering, scroll-driven camera choreography, and live shipment visualization.",
    long: "An interactive 3D brand experience built for a logistics enterprise to visualize intermodal cargo journeys. Utilizing Three.js and WebGL, the application renders 3D transport vehicles traversing geographic terrains with smooth camera transitions tied to page scroll via GSAP ScrollTrigger. Engineered with performance budgets to maintain 60fps on mid-tier mobile hardware.",
    highlights: [
      "Interactive 3D WebGL Scene: Custom 3D delivery fleet and cargo models rendered with realistic lighting and physical materials.",
      "Scroll-Choreographed Camera: Cinematic camera flight paths synchronized to scroll depth using GSAP ScrollTrigger.",
      "Cross-Device Optimization: Dynamic level-of-detail (LOD) and shader fallbacks for reliable 60fps across mobile and desktop.",
      "Real-Time Route Storytelling: Interactive waypoints mapping supply chain checkpoints from origin to last-mile.",
    ],
    architecture:
      "Built with React and Three.js / React Three Fiber using custom shaders and lightweight glTF 3D assets. Camera motions and page narrative sections are driven by GSAP ScrollTrigger for 60fps smooth hardware-accelerated animations.",
    stack: ["Three.js", "React", "GSAP ScrollTrigger", "WebGL", "Vite", "Tailwind CSS"],
    image: "/images/newindia.webp",
    live: "https://newindia-3d.vercel.app",
  },
];

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/paradkar267" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yash-paradkar001" },
  { label: "Instagram", href: "https://www.instagram.com/yash_paradkar68/" },
  { label: "Email", href: "mailto:yashparadkar63@gmail.com" },
];

export const SOCIAL_HANDLE = "@paradkar267";

/* compact discipline rows shown on the right of the hero */
export const HERO_SKILLS = [
  { label: "Frontend Engineering", stack: "React · Next.js · TypeScript" },
  { label: "Backend & Databases", stack: "Node.js · PostgreSQL · Prisma · Supabase" },
  { label: "AI & Machine Learning", stack: "Gemini Flash · PyTorch · TensorFlow" },
];

export const EMAIL = "yashparadkar63@gmail.com";
