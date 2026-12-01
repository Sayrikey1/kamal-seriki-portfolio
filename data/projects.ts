import type { Project } from "@/types/content";

const GH = "https://github.com/Sayrikey1";

/**
 * Entries with `links.github` map to a real public repository. Client work has
 * no repo link and never names the client. `image` stays null until a real
 * screenshot exists at /public/images/projects/{slug}.png — the card component
 * falls back to the category visual automatically.
 */
export const projects: Project[] = [
  {
    slug: "ai-travel-booking-agent",
    title: "AI Travel-Booking Agent",
    oneLiner:
      "An agentic-RAG travel agent that books flights and buses over WhatsApp and Telegram, live in Nigeria and Kenya.",
    description:
      "Customers search, book, pay for and manage flight and bus trips inside a chat, with no account or login. The agent reaches booking and payment systems through MCP servers, keeps answers grounded in source data with retrieval and caching, and hands any conversation it cannot resolve to a human consultant. Client work, so no public repository.",
    category: "ai-ml",
    stack: [
      "Python",
      "MCP",
      "Agentic RAG",
      "WhatsApp Cloud API",
      "Telegram Bot API",
      "Paystack",
    ],
    links: {},
    highlight: true,
    metrics: [
      "Live in Nigeria and Kenya",
      "WhatsApp, Telegram and web channels",
    ],
    image: null,
    order: 1,
    caseStudy: {
      problem:
        "Travel customers want to book over chat, but a scripted bot breaks the moment a trip involves passenger rules, a payment step or a change of plan. Ticket issuance is money, so the agent cannot guess.",
      approach: [
        "Architected a channel-agnostic agent: one conversation API with WhatsApp Cloud API, Telegram and web adapters, so adding a channel means writing an adapter, not rebuilding the agent.",
        "Connected the agent to booking and payment systems through MCP servers, so it calls the real APIs for search, payment and ticketing instead of describing them.",
        "Kept answers grounded with retrieval and caching over source data, and routed conversations the agent cannot resolve to a human consultant.",
        "Delivered the multi-language, region-aware booking flow: confirmations, payments, check-in and boarding reminders, and ticket issuance.",
      ],
      outcome:
        "A booking agent live on WhatsApp in Nigeria and Kenya that takes a customer from search to issued ticket inside one conversation.",
    },
  },
  {
    slug: "social-lead-hunter",
    title: "Social Lead Hunter",
    oneLiner:
      "An n8n agent that finds buyers on X, LinkedIn and Facebook and runs approval-gated email outreach.",
    description:
      "Every four hours it pulls posts from X, LinkedIn and Facebook, drops ones it has already seen, and has an LLM score buying intent against a structured schema. Qualified leads get a tailored email draft, an Apollo email lookup when needed, a Google Sheets row and a Telegram alert. Only approved emails go out, and follow-ups stop when the lead replies.",
    category: "ai-ml",
    stack: [
      "n8n",
      "Claude",
      "Apify",
      "Apollo",
      "Google Sheets",
      "Telegram Bot API",
    ],
    links: {},
    highlight: true,
    metrics: ["Approval-gated sending", "Follow-ups stop on reply"],
    image: null,
    order: 2,
    caseStudy: {
      problem:
        "Buying signals on social media (\"looking for someone to build…\") go cold within hours, and manual prospecting cannot keep up. Fully automatic outreach has the opposite problem: it spams people and burns the sending domain.",
      approach: [
        "Scheduled n8n triggers pull recent posts from X search and from LinkedIn and Facebook via Apify, normalise them into one shape and skip anything already seen.",
        "Claude Haiku scores buying intent through a structured output parser, so only qualified leads move on and every score is machine-readable.",
        "Claude Sonnet drafts personalised outreach, Apollo fills in missing email addresses, and each lead lands in Google Sheets with a Telegram alert.",
        "Sending is gated: only rows marked approved go out, in paced batches, and an inbox watcher marks a lead as replied so its follow-ups stop.",
      ],
      outcome:
        "A lead pipeline that runs around the clock on its own, while sending stays under human approval.",
    },
  },
  {
    slug: "fleet-copilot",
    title: "Fleet Copilot",
    oneLiner:
      "A LangGraph agent for IT admins that answers fleet-health questions and only acts after human approval.",
    description:
      "An agentic copilot over device-fleet telemetry. It answers fleet-health and compliance questions with device-level citations, surfaces trends such as battery end-of-life and compliance drift, and proposes actions that run only after explicit human approval. Tenant isolation, evidence-gated actions and an append-only audit trail are enforced in code, not in the prompt.",
    category: "ai-ml",
    stack: ["LangGraph", "Claude", "Python", "SQLite", "Evals"],
    links: { github: `${GH}/fleet-copilot` },
    highlight: true,
    metrics: [
      "Every action held for human approval",
      "Deterministic eval suite, no API key needed",
    ],
    image: null,
    order: 3,
    caseStudy: {
      problem:
        "An assistant with access to a company's device fleet can do real damage: cite devices that do not exist, leak data across tenants, or act without sign-off.",
      approach: [
        "Built an explicit LangGraph agent (plan, act, verify, approve, audit) instead of a free-running loop.",
        "Read tools run deterministic SQL, and a grounding verifier rejects any device ID the evidence does not support, so every claim is cited to a device and timestamp.",
        "Four action tools (upgrade order, remediation ticket, replacement flag, employee notice) are held for approval with LangGraph interrupt(), and every step is written to an append-only audit log.",
        "Enforced tenant isolation and evidence gating at the data layer, and wrote a deterministic evaluation suite that runs offline without an API key.",
      ],
      outcome:
        "A copilot whose safety rules hold even when the model misbehaves, with an offline test suite that checks them.",
    },
  },
  {
    slug: "agentic-personal-assistant",
    title: "Agentic Personal Assistant",
    oneLiner:
      "An AI assistant that carries out everyday tasks through MCP servers, not just answers questions.",
    description:
      "Built for users in Africa and the diaspora. The assistant acts through MCP servers for payments, bookings, messaging and scheduling, and uses live web search to find vendors and places, treating search results as untrusted input. Client work, so no public repository.",
    category: "ai-ml",
    stack: ["Python", "MCP", "Tool Calling", "Web Search"],
    links: {},
    highlight: false,
    image: null,
    order: 10,
  },
  {
    slug: "code-and-clause",
    title: "Code & Clause",
    oneLiner:
      "A retrieval-augmented assistant that answers Nigerian tech-law and NITDA policy questions.",
    description:
      "Regulatory text is long, dense and rarely searchable in a useful way. Code & Clause ingests Nigerian technology policy and NITDA documents, embeds them, and answers natural-language questions with grounded citations instead of guesswork. It accepts PDF uploads and voice input, so a founder can interrogate a policy document conversationally.",
    category: "nlp",
    stack: [
      "FastAPI",
      "Streamlit",
      "RAG",
      "sentence-transformers",
      "Google Gemini",
      "Python",
    ],
    links: { github: `${GH}/Code-and-Clause` },
    highlight: true,
    metrics: [
      "PDF ingestion + voice input",
      "Grounded retrieval with citations",
    ],
    image: null,
    order: 4,
    caseStudy: {
      problem:
        "Nigerian technology regulation is spread across long PDF policy documents that founders and engineers rarely read end to end. Keyword search over them is close to useless, and a general-purpose chatbot will confidently invent provisions that do not exist.",
      approach: [
        "Built an ingestion pipeline that chunks uploaded policy PDFs and embeds them with sentence-transformers, so retrieval works over semantic meaning rather than exact wording.",
        "Grounded every answer in retrieved passages via a RAG pipeline over Google Gemini, keeping responses tied to source text rather than model recall.",
        "Exposed the system through a FastAPI service with a Streamlit interface, adding voice input so questions can be asked conversationally.",
      ],
      outcome:
        "A working assistant that turns static regulatory PDFs into something you can question directly, with answers traceable back to the passage they came from.",
    },
  },
  {
    slug: "chat-with-docs",
    title: "Chat With Docs",
    oneLiner:
      "A credit-assessment chatbot grounded in API documentation, with real auth and a vector store.",
    description:
      "A production-shaped RAG service rather than a notebook demo: JWT-authenticated, backed by PostgreSQL with Alembic migrations for relational state, and Pinecone for vector retrieval. It answers credit-assessment questions grounded in API documentation, served by Groq-hosted Llama 3.3 70B for low-latency inference.",
    category: "nlp",
    stack: [
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "Pinecone",
      "Groq Llama-3.3-70B",
      "JWT Auth",
    ],
    links: { github: `${GH}/chat-with-docs-credit-chek` },
    highlight: true,
    metrics: ["Managed migrations via Alembic", "JWT-authenticated endpoints"],
    image: null,
    order: 5,
    caseStudy: {
      problem:
        "Most retrieval demos stop at a notebook: no authentication, no schema management, no separation between relational and vector state. That is not deployable against real credit data.",
      approach: [
        "Split persistence deliberately — PostgreSQL with SQLAlchemy and Alembic for relational records and migration history, Pinecone for embedding retrieval.",
        "Put JWT authentication in front of the endpoints so document access is scoped rather than open.",
        "Served inference through Groq-hosted Llama 3.3 70B, trading self-hosting for materially lower response latency.",
      ],
      outcome:
        "A RAG backend with the operational parts intact — migrations, auth and separated stores — that answers credit-assessment questions grounded in the documentation it was given.",
    },
  },
  {
    slug: "edutrack",
    title: "EduTrack",
    oneLiner:
      "A Django education-management platform carrying 90%+ test coverage and full CI/CD.",
    description:
      "Course management, assignments, OTP-based authentication and CRM features in one Django platform, containerised with Docker and deployed through GitHub Actions. The interesting part is not the feature list but the discipline around it: test coverage above 90% and a pipeline that enforces it on every push.",
    category: "backend",
    stack: [
      "Django",
      "Python",
      "PostgreSQL",
      "Docker",
      "GitHub Actions",
      "OTP Auth",
    ],
    links: { github: `${GH}/EduTrack` },
    highlight: true,
    metrics: ["90%+ test coverage", "CI/CD via GitHub Actions", "Dockerised"],
    image: null,
    order: 6,
  },
  {
    slug: "drm-video-server",
    title: "DRM Video Server",
    oneLiner:
      "Adaptive-bitrate video streaming with DRM protection on AWS, end to end.",
    description:
      "A full streaming stack: MediaConvert transcodes uploads into adaptive-bitrate renditions, S3 stores them, and CloudFront serves them behind signed cookies so content cannot be hotlinked or scraped. A NestJS backend issues the signed credentials; a React and Vite frontend handles playback.",
    category: "fullstack",
    stack: [
      "NestJS",
      "React",
      "Vite",
      "AWS CloudFront",
      "AWS S3",
      "AWS MediaConvert",
      "TypeScript",
    ],
    links: { github: `${GH}/drm-video-server` },
    highlight: true,
    metrics: ["Signed-cookie content protection", "Adaptive bitrate delivery"],
    image: null,
    order: 7,
  },
  {
    slug: "video-subtitle-generator",
    title: "Video Subtitle Generator",
    oneLiner:
      "Generates and translates video subtitles across 20+ languages from raw audio.",
    description:
      "Extracts an audio track with ffmpeg, transcribes and translates it through Gemini, and emits subtitle files in over twenty languages. Built as a FastAPI service with a Streamlit interface so it can be used directly rather than through an API client.",
    category: "ai-ml",
    stack: ["FastAPI", "Streamlit", "Google Gemini", "ffmpeg", "Python"],
    links: { github: `${GH}/Video-Subtitle-Generator` },
    highlight: true,
    metrics: ["20+ output languages"],
    image: null,
    order: 8,
  },
  {
    slug: "ocr-app",
    title: "Multimodal OCR",
    oneLiner:
      "CPU-optimised document OCR running a multimodal model locally via llama.cpp.",
    description:
      "Runs MiniCPM-o 2.6 through llama.cpp to read documents without a GPU or a third-party OCR API, which matters when documents cannot leave the machine. Wrapped in FastAPI with a Streamlit interface for direct use.",
    category: "computer-vision",
    stack: ["MiniCPM-o 2.6", "llama.cpp", "FastAPI", "Streamlit", "Python"],
    links: { github: `${GH}/OCR-app` },
    highlight: true,
    metrics: [
      "Runs CPU-only — no GPU required",
      "Local inference, no data egress",
    ],
    image: null,
    order: 9,
  },

  // ── Secondary grid ────────────────────────────────────────────────
  {
    slug: "ride-hailing-app",
    title: "Ride-Hailing Backend",
    oneLiner:
      "Uber-style ride booking and dispatch backend built on Django REST Framework.",
    description:
      "Driver and rider models, trip lifecycle state, and booking endpoints built with Django REST Framework.",
    category: "backend",
    stack: ["Django", "DRF", "PostgreSQL", "Python"],
    links: { github: `${GH}/Ride-Hailing-App` },
    highlight: false,
    image: null,
    order: 11,
  },
  {
    slug: "movie-recommender",
    title: "Movie Recommender",
    oneLiner:
      "Collaborative-filtering recommender served through a Django REST API.",
    description:
      "A collaborative-filtering recommender wrapped in Django REST Framework, with custom management commands for training and data loading.",
    category: "ai-ml",
    stack: ["Django", "DRF", "Collaborative Filtering", "Python"],
    links: { github: `${GH}/movie-recommender` },
    highlight: false,
    image: null,
    order: 12,
  },
  {
    slug: "recommendation-engine",
    title: "Recommendation Engine",
    oneLiner:
      "Cosine-similarity collaborative filtering built from scratch on MovieLens.",
    description:
      "A from-scratch user-item collaborative filtering implementation over the MovieLens ml-100k dataset using cosine similarity, written up as notebooks.",
    category: "ai-ml",
    stack: ["Python", "NumPy", "pandas", "Jupyter", "MovieLens"],
    links: { github: `${GH}/recommendation-engine` },
    highlight: false,
    image: null,
    order: 13,
  },
  {
    slug: "motion-detector",
    title: "Motion Detector",
    oneLiner: "Frame-differencing motion detection with audible alarm alerts.",
    description:
      "Detects movement in a video stream through frame differencing and raises an audio alarm on detection.",
    category: "computer-vision",
    stack: ["Python", "OpenCV", "Computer Vision"],
    links: { github: `${GH}/MotionDetector` },
    highlight: false,
    image: null,
    order: 14,
  },
  {
    slug: "storefront2",
    title: "Storefront API",
    oneLiner: "Django e-commerce backend covering catalogue, carts and orders.",
    description:
      "An e-commerce backend in Django covering product catalogue, cart and order flows.",
    category: "backend",
    stack: ["Django", "DRF", "PostgreSQL", "Python"],
    links: { github: `${GH}/storefront2` },
    highlight: false,
    image: null,
    order: 15,
  },
  {
    slug: "c-shirts-store",
    title: "C-Shirts Store API",
    oneLiner: "ASP.NET Core commerce API on .NET 9.",
    description:
      "A C# commerce API built on ASP.NET Core and .NET 9, mirroring the storefront domain in a typed, compiled stack.",
    category: "backend",
    stack: ["C#", "ASP.NET Core", ".NET 9"],
    links: { github: `${GH}/c-shirts-store` },
    highlight: false,
    image: null,
    order: 16,
  },
];

export const flagshipProjects = projects
  .filter((project) => project.highlight)
  .sort((a, b) => a.order - b.order);

export const secondaryProjects = projects
  .filter((project) => !project.highlight)
  .sort((a, b) => a.order - b.order);

/** Projects with a written case study get their own /projects/[slug] route. */
export const caseStudyProjects = projects.filter(
  (project) => project.caseStudy,
);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
