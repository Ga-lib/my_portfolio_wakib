// ============================================================
//  PORTFOLIO DATA — edit this file to add/update anything
//  Add projects, skills, certs, experience here.
// ============================================================

export type Category = "All" | "ML / AI" | "Java" | "Web" | "Data" | "Mobile" | "Systems";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: Exclude<Category, "All">;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;          // deploy / demo link — add when you have one
  liveLabel?: string;        // button text for liveUrl (default "Live Demo"), e.g. "Download"
  imageUrl?: string;         // put image in /public/projects/filename.jpg
  featured: boolean;
  year: number;
  metrics?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company: string;
  type: string;
  period: string;
  bullets: string[];
  logo?: string;             // put logo in /public/experience/ (square works best)
}

export interface Education {
  degree: string;
  school: string;
  details: string;
  date: string;
  logo?: string;
}

export interface AchievementImage {
  src: string;               // put image in /public/achievements/
  alt: string;
  caption: string;
}

export interface Achievement {
  id: string;
  title: string;             // the result, e.g. "2nd Runner-up"
  award: string;             // the award as printed on the certificate
  event: string;
  date: string;
  location: string;
  organisers: string;
  team: string;
  project: string;
  summary: string;
  role: string;
  highlights: string[];
  links: { label: string; url: string }[];
  images: AchievementImage[];  // the first image is the main photo
}

export interface Activity {
  title: string;
  org: string;
  year: string;              // leave "" if not shown
  description: string;
  logo?: string;             // square image in /public/experience/
  icon?: "code" | "idea" | "users" | "heart";  // shown when there is no logo
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;              // leave "" if unknown
  url?: string;              // verification link
  image?: string;            // put image in /public/certifications/
}

// ─────────────────────────────────────────────────────────────
//  PROJECTS
// ─────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: "fleetpulse",
    title: "FleetPulse: Device Health & Incident Platform",
    description: "Multi-tenant SaaS where companies monitor their field devices. Missed heartbeats and fault codes open incidents that escalate on a timer.",
    longDescription:
      "Companies register devices such as vending machines, ticket kiosks and cash recyclers; each device sends heartbeats with its own one-time token. A watchdog marks silent devices offline, fault codes open incidents with a severity from a fault catalogue, and unacknowledged incidents escalate from the on-call engineer to the supervisor and the operations manager (P1 in 2 minutes, P2 in 5). A device that recovers closes its own incident, and every step is kept on a timeline. Each company sees only its own fleet: another tenant's data answers 404. Bcrypt operator logins, RFC 9457 errors, Flyway, Prometheus metrics and a live operations console. Tests move a fake clock, so outages and escalations are tested exactly.",
    category: "Java",
    tags: ["Java 17", "Quarkus", "Multi-tenant SaaS", "PostgreSQL", "Hibernate", "Flyway", "Docker", "JUnit 5"],
    githubUrl: "https://github.com/Ga-lib/fleetpulse",
    liveUrl: "https://fleetpulse-vqne.onrender.com",
    imageUrl: "/projects/fleetpulse.jpg",
    featured: true,
    year: 2026,
    metrics: "17 tests · L1 → L3 escalation · Tenant isolation",
  },
  {
    id: "risklens",
    title: "RiskLens: Real-Time Payment Risk Scoring",
    description: "Scores each payment in about a millisecond with business rules plus a machine-learning model, and explains every decision.",
    longDescription:
      "Each payment or transfer gets APPROVE, REVIEW or BLOCK, a 0–100 score and plain-language reasons: rules catch known patterns (velocity bursts, a large transfer by an elderly customer to a new payee, a new device abroad) and a logistic-regression model trained in Python and run in pure Java weighs nine behaviour signals. Held payments go to an analyst review queue with optimistic locking, and every decision is written to an append-only audit log. Idempotency keys make retries safe. Model on synthetic data: ROC AUC 0.90; at the default thresholds about 81% of fraud is held while about 6% of normal traffic needs review.",
    category: "Java",
    tags: ["Java 17", "Quarkus", "Machine Learning", "PostgreSQL", "REST API", "Idempotency", "Docker", "JUnit 5"],
    githubUrl: "https://github.com/Ga-lib/risklens",
    liveUrl: "https://risklens-67cu.onrender.com",
    imageUrl: "/projects/risklens.jpg",
    featured: true,
    year: 2026,
    metrics: "ROC AUC 0.90 · 21 tests · Explainable scores",
  },
  {
    id: "bd-labour-law-rag",
    title: "Labour Law RAG with Hybrid Search",
    description: "Cited answers from the 144-page Bangladesh Labour Act: hybrid BM25 + dense retrieval, reranking, and citations checked in code.",
    longDescription:
      "Structure-aware parser and chunker for the Act (355 sections, 21 chapters, 5 schedules), hybrid retrieval with BM25 written from scratch plus bge-small embeddings in Qdrant, fused with Reciprocal Rank Fusion and reranked by a cross-encoder. Answers from Groq cite the exact section and page; invented citations are removed in code, and out-of-scope questions get an exact refusal. Evaluated on 50 labelled questions: 0.977 answer correctness, 1.000 faithfulness, and no answerable question refused. Chunking by legal structure raised retrieval MRR from 0.76 to 0.92. An MCP server lets other AI tools search the Act.",
    category: "ML / AI",
    tags: ["RAG", "Hybrid Search", "Qdrant", "Python", "FastAPI", "LLM Evaluation"],
    githubUrl: "https://github.com/Ga-lib/bd-labour-law-rag",
    liveUrl: "https://bd-labour-law-rag.onrender.com",
    imageUrl: "/projects/bd-labour-law-rag.jpg",
    featured: true,
    year: 2026,
    metrics: "0.977 Correctness · 1.000 Faithfulness",
  },
  {
    id: "invoice-check",
    title: "Invoice Check: Supplier Bill Checker",
    description: "Compares a supplier bill with the purchase order and the delivery note, and sends doubtful bills to a person with the reason.",
    longDescription:
      "The AI only copies text from the papers. Code turns it into numbers, drops anything that is not printed in the PDF, and makes every decision: wrong price or VAT, more billed than ordered or delivered, wrong totals, repeated bills. A review screen marks what is wrong, and a person can correct a value, approve or reject. It has three login roles, an edit-proof history and a job queue that survives restarts. On 100 fresh made-up test bills it caught all 55 planted mistakes and stopped no clean bill. Real bills are harder, and the known limits are written down in the repo.",
    category: "ML / AI",
    tags: ["Document AI", "Gemini", "FastAPI", "PostgreSQL", "React", "Docker", "LLM Evaluation"],
    githubUrl: "https://github.com/Ga-lib/invoice-checker",
    liveUrl: "https://invoice-check-kutc.onrender.com",
    imageUrl: "/projects/invoice-check.jpg",
    featured: true,
    year: 2026,
    metrics: "55/55 planted mistakes caught · 0 false stops",
  },
  {
    id: "wakatta",
    title: "Wakatta?: Shop-Floor Messenger (Hackathon, 2nd Runner-up)",
    description: "Hackathon app that translates a foreman's Japanese instructions for foreign factory workers and checks that each worker truly understood.",
    longDescription:
      "Built by team TechTsunagu in three days for the Nagasaki × Bangladesh Hackathon 2026, where it won Third Prize (2nd runner-up). The foreman speaks Japanese; each worker reads the message in their own language and answers up to three private Check Questions, so the foreman sees who really understood. A missed word opens a simpler re-explanation for that worker only, and a shop glossary keeps key factory terms from being paraphrased away. My part was the AI: Groq Whisper speech-to-text, Gemini prompts for translation, Check Questions and task extraction, deterministic fallbacks when a model is busy, and the evaluation (30 of 30 cases passed for machine notes, notices and worker questions). Android app in Kotlin, web app in React, FastAPI backend on Azure.",
    category: "ML / AI",
    tags: ["LLM Prompting", "Speech-to-Text", "Gemini", "Groq Whisper", "FastAPI", "Kotlin", "React", "AI Evaluation"],
    githubUrl: "https://github.com/minuwu/TechTsunagu",
    liveUrl: "https://wakatta.web.app",
    imageUrl: "/projects/wakatta.jpg",
    featured: true,
    year: 2026,
    metrics: "2nd Runner-up · 30/30 AI eval cases",
  },
  {
    id: "codepilot",
    title: "CodePilot: Coding Agent with Human Approval",
    description: "Reads a GitHub repository, proposes edits as a diff, and saves nothing until a person approves.",
    longDescription:
      "A hand-written Gemini tool loop with five tools: list, find and read files, and two that only create proposals. The model has no shell, no network access and no way to write to GitHub. Approved files are saved as one commit, in a new pull request by default. A save is refused if the file changed in the meantime, and files that usually hold credentials are never opened. It can also fix a GitHub issue from its link and open a pull request that closes it: 5 of 5 small test issues were fixed correctly. Visitors can try a public demo with daily limits. 90 tests run against fake Gemini and GitHub servers in CI.",
    category: "ML / AI",
    tags: ["AI Agents", "Function Calling", "Gemini", "FastAPI", "GitHub API", "Docker", "pytest"],
    githubUrl: "https://github.com/Ga-lib/mini-code-agent",
    liveUrl: "https://codepilot-se23.onrender.com",
    imageUrl: "/projects/codepilot.jpg",
    featured: true,
    year: 2026,
    metrics: "Human-approved diffs · 90 tests",
  },
  {
    id: "adda",
    title: "Adda: Bangla and English AI Assistant",
    description: "Personal assistant that chats in Bangla and English, answers from your own files with page citations, and takes voice input.",
    longDescription:
      "Works on a computer or as an installed phone app. It reads PDF and text files and shows the page each answer came from, does sums with a real calculator, remembers facts you ask it to keep, and runs Python safely in the browser. The model provider can be swapped in the settings. Speech was measured on FLEURS clips: English is accurate, while Bangla speech is still experimental, and the app says so.",
    category: "ML / AI",
    tags: ["LLM", "Bangla NLP", "FastAPI", "React", "TypeScript", "Speech-to-Text", "Pyodide"],
    githubUrl: "https://github.com/Ga-lib/adda-ai",
    liveUrl: "https://adda-7tgv.onrender.com",
    imageUrl: "/projects/adda-chat.jpg",
    featured: false,
    year: 2026,
    metrics: "Bangla + English · Page citations",
  },
  {
    id: "ai-software-engineer",
    title: "Multi-Agent AI Software Engineer",
    description: "Six LangGraph agents plan, research, code, review, test and document a feature from one plain-English request.",
    longDescription:
      "A pipeline of six collaborating agents (planner, researcher, coder, reviewer, tester, documenter) orchestrated with LangGraph over a shared state, so each agent sees everything before it. The researcher pulls related Stack Overflow questions as context, and the tester can run the generated code and tests with pytest in a separate, resource-limited process. FastAPI backend with a live web UI, async SQLAlchemy with Alembic migrations on PostgreSQL (SQLite locally), an offline demo mode that needs no API key, Docker and GitHub Actions CI.",
    category: "ML / AI",
    tags: ["LLM Agents", "LangGraph", "FastAPI", "Groq", "PostgreSQL", "SQLAlchemy", "Docker", "pytest"],
    githubUrl: "https://github.com/Ga-lib/ai-software-engineer",
    liveUrl: "https://ai-software-engineer-le4i.onrender.com",
    imageUrl: "/projects/ai-software-engineer.jpg",
    featured: true,
    year: 2026,
    metrics: "6 agents · Runs its own tests",
  },
  {
    id: "shardkv",
    title: "ShardKV: Distributed Key-Value Store in C++",
    description: "A C++20 key-value store built to learn storage engines and distributed systems: write-ahead log, replication, sharding and Raft consensus.",
    longDescription:
      "A learning project that grows from a WAL-backed local store into a replicated, sharded cluster. Durable follower logs with CRC-32 checksums and restart replay, a retry-safe leader outbox, consistent-hash routing with virtual nodes, and a Raft runtime with elections, quorum commit, membership changes and snapshot-based log compaction. Peer traffic supports mutual TLS, and an offline backup tool encrypts each file with AES-256-GCM under a signed manifest. Automated tests cover crash recovery, elections, quorum writes and membership changes, plus a benchmark with p50/p95/p99 latency.",
    category: "Systems",
    tags: ["C++20", "Raft", "Distributed Systems", "Write-Ahead Log", "TCP", "mTLS", "CMake"],
    githubUrl: "https://github.com/Ga-lib/ShardKV-CPP",
    imageUrl: "/projects/shardkv.jpg",
    featured: true,
    year: 2026,
    metrics: "Raft · WAL · Sharding · mTLS",
  },
  {
    id: "labour-compliance-auditor",
    title: "Multi-Agent HR Compliance Auditor",
    description: "Long-horizon agent that audits HR policies against the Labour Act with a planner, parallel sub-agents, guardrails and tracing.",
    longDescription:
      "Hand-written agent loop: a planner splits the policy into clauses and parallel sub-agents research each one, using the RAG system above as their search tool, under a shared token budget and rate limiter. Guardrails redact personal data and flag prompt injection; a sub-agent may only cite sections it actually retrieved. SQLite checkpoints let a crashed run resume, and every audit produces an OpenTelemetry trace. On 27 labelled clauses: 27/27 correct verdicts, 14/14 violations found with no false alarms, and zero personal data sent to the LLM.",
    category: "ML / AI",
    tags: ["LLM Agents", "Guardrails", "OpenTelemetry", "Python", "Pydantic", "SQLite"],
    githubUrl: "https://github.com/Ga-lib/labour-compliance-auditor",
    imageUrl: "/projects/labour-compliance-auditor.jpg",
    featured: true,
    year: 2026,
    metrics: "27/27 Verdicts · 0 False Alarms",
  },
  {
    id: "open-llm-serving",
    title: "Self-Hosted LLM Serving & Benchmarks",
    description: "Serving an open-weight LLM with vLLM and load-testing it for time to first token, inter-token latency, throughput and goodput.",
    longDescription:
      "Load-testing harness for any OpenAI-compatible server that timestamps every streamed token and reports p50/p99 latency, throughput and goodput, while sampling vLLM's Prometheus metrics. Benchmarked vLLM (Qwen3-0.6B on a 4-vCPU CPU runner in CI): from 1 to 8 users throughput rose 2.9× but only 13% of requests met the latency target, revealing a capacity of about 4 users. Prefix caching on an agent-style prompt made time to first token 2.7× faster and cut p99 inter-token latency from 2.1 s to 0.16 s. On Kaggle's 2x T4 GPUs with Qwen3-4B, 4-bit AWQ made single-user decoding 2.2x faster and tensor parallelism across both GPUs gave 1.9x the peak throughput. Ships a Docker Compose stack with Prometheus and a Grafana dashboard generated from code.",
    category: "ML / AI",
    tags: ["vLLM", "LLM Serving", "Prometheus", "Grafana", "Docker", "Benchmarking"],
    githubUrl: "https://github.com/Ga-lib/open-llm-serving",
    imageUrl: "/projects/open-llm-serving.jpg",
    featured: true,
    year: 2026,
    metrics: "2× T4 GPUs: 1.9× peak throughput",
  },
  {
    id: "enrollhub",
    title: "EnrollHub: Course Enrollment Platform",
    description: "Spring Boot REST API with a web app for course enrollment: seat limits, waitlists, prerequisites, timetable clashes and transcripts.",
    longDescription:
      "Students browse the catalogue and enroll; the API enforces seat limits, credit limits, prerequisites and timetable clashes, and moves waitlisted students in automatically when a seat frees up. Instructors grade their students and students get a GPA transcript. JWT authentication with Student, Instructor and Admin roles, RFC 9457 errors, Flyway migrations and OpenAPI docs. A personal portfolio project.",
    category: "Java",
    tags: ["Java 17", "Spring Boot 3", "Spring Security", "JWT", "JPA", "PostgreSQL", "Flyway", "OpenAPI"],
    githubUrl: "https://github.com/Ga-lib/enrollhub",
    liveUrl: "https://enrollhub.onrender.com",
    imageUrl: "/projects/enrollhub.jpg",
    featured: false,
    year: 2026,
    metrics: "23 tests · JWT roles · Live web app",
  },
  {
    id: "voiceforge",
    title: "VoiceForge: Real-Time Voice Assistant",
    description: "Voice assistant in the browser that answers in real time and lets you interrupt it.",
    longDescription:
      "The browser streams microphone audio over a WebSocket to a Pipecat pipeline, which talks to Gemini Live speech to speech. When you interrupt, the audio still waiting to play is dropped. Sessions end on silence, a time limit or a used-up quota, and the page says why. Tests start the real server and pipeline and replace only Gemini, covering audio in both directions, interruptions, a rejected key, silence and the time limit.",
    category: "ML / AI",
    tags: ["Voice AI", "Pipecat", "Gemini Live", "WebSocket", "FastAPI", "Docker"],
    githubUrl: "https://github.com/Ga-lib/pipecat-voice-agent",
    liveUrl: "https://voiceforge-qdk5.onrender.com",
    imageUrl: "/projects/voiceforge.jpg",
    featured: true,
    year: 2026,
    metrics: "Interruptible · 41 tests",
  },
  {
    id: "photomind",
    title: "PhotoMind: Search Photos by Describing Them",
    description: "Private photo library you search with a sentence. No tags or file names needed.",
    longDescription:
      "A multimodal embedding model on Cloudflare Workers AI puts pictures and sentences in the same vector space, and Vectorize finds the closest photos. The browser redraws each photo before upload, which removes location and camera data. The library is password protected, and the public demo has its own read-only storage and index with 24 sample photos. It runs entirely on free Cloudflare services.",
    category: "ML / AI",
    tags: ["Semantic Search", "Embeddings", "Cloudflare Workers", "Vectorize", "JavaScript"],
    githubUrl: "https://github.com/Ga-lib/photo-semantic-search",
    liveUrl: "https://photomind-api.xahangalib19.workers.dev",
    imageUrl: "/projects/photomind.jpg",
    featured: true,
    year: 2026,
    metrics: "99% statement coverage · Free hosting",
  },
  {
    id: "switchyard",
    title: "Switchyard: LLM Gateway with Automatic Fallback",
    description: "One address for every LLM call. Break an AI provider in the demo and watch the question move to the next one.",
    longDescription:
      "Apps that use the OpenAI library switch to it by changing the base URL and key. Timeouts, used-up quotas and server errors move a request to the next provider, and circuit breakers skip one that keeps failing. Each team has a rate limit in Redis and a monthly budget that parallel requests cannot overspend together. OpenTelemetry sends metrics and traces to Grafana, without prompts or answers. In a benchmark with fake providers, where 30% of the first provider's calls fail, success was 68% when called directly and 100% through the gateway. The gateway itself added 2.3 ms per request.",
    category: "ML / AI",
    tags: ["Python", "FastAPI", "Redis", "OpenTelemetry", "Grafana", "Docker", "GitHub Actions"],
    githubUrl: "https://github.com/Ga-lib/switchyard-llm-gateway",
    liveUrl: "https://switchyard-gq71.onrender.com",
    imageUrl: "/projects/switchyard.jpg",
    featured: true,
    year: 2026,
    metrics: "68% → 100% success with a failing provider · 69 tests",
  },
  {
    id: "seatlock",
    title: "SeatLock: Event Booking without Double Booking",
    description: "Pick seats, hold them for 5 minutes and pay in a demo checkout. Everyone watching the event sees seats change live.",
    longDescription:
      "Each seat is one MongoDB document, and a hold is a transaction that only takes seats that are free or expired. The server clock decides when a hold ends, and an idempotency key makes sure that paying twice books once. Socket.io shows every change to other visitors. In the tests, 100 users ask for one seat at the same moment and exactly 1 gets it. CI also opens two browsers and checks that each sees the other's holds and sales. Payment is a demo and no money moves.",
    category: "Web",
    tags: ["React", "Express", "MongoDB", "Socket.io", "Transactions", "GitHub Actions"],
    githubUrl: "https://github.com/Ga-lib/seatlock",
    liveUrl: "https://seatlock-86rb.onrender.com",
    imageUrl: "/projects/seatlock.jpg",
    featured: true,
    year: 2026,
    metrics: "100 users, 1 seat: 1 winner, 99 refused",
  },
  {
    id: "footnote",
    title: "Footnote: RAG with Measured Reranking",
    description: "Ask questions about a set of documents or your own files. Every sentence in the answer shows its source.",
    longDescription:
      "Keyword search and embeddings each find 30 passages, reciprocal rank fusion joins the two lists, and a language model picks the passages that answer the question. If none do, it says so instead of guessing. Code removes source numbers that do not exist and flags figures the source does not contain. Five ways of searching were compared on 42 hand-written questions over 1,045 passages of the Kubernetes documentation. The usual cross-encoder reranker made results worse, so the site uses the method that measured best and shows the full comparison.",
    category: "ML / AI",
    tags: ["TypeScript", "RAG", "Embeddings", "Reranking", "Cloudflare Workers", "Workers AI", "Durable Objects"],
    githubUrl: "https://github.com/Ga-lib/rag-rerank-eval",
    liveUrl: "https://footnote.xahangalib19.workers.dev",
    imageUrl: "/projects/footnote.jpg",
    featured: true,
    year: 2026,
    metrics: "Right passage first: 45% → 71% with reranking · 42 test questions",
  },
  {
    id: "quorum",
    title: "Quorum: LangGraph Agent Team That Survives Failures",
    description: "One agent plans, three research in parallel and one judges. Break one on purpose and watch the team recover.",
    longDescription:
      "Visitors choose what goes wrong: a failed call, a model that is down, a lost agent, made-up work, a misread source, an unsure judge, a server crash, or two lost agents. The team retries, moves to a backup model, or keeps the other agents' work and says what is missing. The judge sends weak work back once with a reason. LangGraph saves a checkpoint in SQLite after each step, so a crashed run continues without repeating finished work. With fewer than two usable results, it stops instead of guessing. On 20 simple questions, the team and a single agent both got 20 right, and the single agent was four times faster. The README explains when a team is not worth it. A timeline shows every call, failure and recovery.",
    category: "ML / AI",
    tags: ["LangGraph", "TypeScript", "Multi-Agent", "Cloudflare Workers", "Durable Objects", "Workers AI"],
    githubUrl: "https://github.com/Ga-lib/langgraph-agent-team",
    liveUrl: "https://quorum.xahangalib19.workers.dev",
    imageUrl: "/projects/quorum.jpg",
    featured: true,
    year: 2026,
    metrics: "8 ways to break it · Asks a person when unsure",
  },
  {
    id: "wayfinder",
    title: "Wayfinder: Browser Agent That Works Until the Goal Is Met",
    description: "Give it a goal and it clicks, types and reads real web pages until it finds the answer.",
    longDescription:
      "The agent sees the page as text and a numbered list of links, buttons and fields, then picks one action for a real Chrome browser. If an action fails, it hears why and tries another way. To finish, it must quote the page: code checks that the quote is there, and a second model decides if the goal is really met. Limits on steps, time and repeated actions stop it from going in circles. The public demo stays on six sites and never signs in or buys anything.",
    category: "ML / AI",
    tags: ["TypeScript", "Browser Agent", "Puppeteer", "Cloudflare Workers", "Browser Run", "Workers AI"],
    githubUrl: "https://github.com/Ga-lib/goal-browser-agent",
    liveUrl: "https://wayfinder.xahangalib19.workers.dev",
    imageUrl: "/projects/wayfinder.jpg",
    featured: true,
    year: 2026,
    metrics: "4 of 4 test goals met on real websites, in 2 to 4 steps",
  },
  {
    id: "afterword",
    title: "Afterword: AI Meeting Workspace with Line-Level Sources",
    description: "Add a meeting recording or transcript and get the decisions, tasks and owners, each linked to the line where it was said. Try it without signing up.",
    longDescription:
      "One model reads the meeting and another answers questions across every meeting in the workspace. Code checks the output: an item with no supporting line is dropped, owners and deadlines must appear in the transcript, and an answer without a source is refused. Recordings are cut into pieces in the browser, written down by Whisper, and refused when the model is not sure which language is spoken. Teams have owners, editors and viewers, one-time invite links, and a task board that refuses to overwrite someone else's change. Passwords are hashed with scrypt in a Durable Object, and AI use is limited per person and for the whole site. Scored on 8 hand-labelled meetings, including one in Bangla and one that tries to give the AI orders.",
    category: "ML / AI",
    tags: ["TypeScript", "React", "Hono", "Cloudflare Workers", "D1", "Workers AI", "Playwright"],
    githubUrl: "https://github.com/Ga-lib/ai-meeting-workspace",
    liveUrl: "https://afterword.xahangalib19.workers.dev",
    imageUrl: "/projects/afterword.jpg",
    featured: true,
    year: 2026,
    metrics: "14/15 tasks found, none invented · 9/9 answers with the right source · 68 tests + browser tests",
  },
  {
    id: "dakbox",
    title: "Dakbox: Form Inbox SaaS with Billing & Admin Dashboard",
    description: "A complete SaaS product: point a website form at a link and read the messages in one inbox. Try it without signing up.",
    longDescription:
      "Workspaces have teams, one-time invites, API keys and three plans. Every message is counted in a single SQL statement that also checks the limit, so messages arriving together cannot slip past it. Messages over the limit are held and open after an upgrade. All payment events go through one function that ignores repeats and late arrivals, with a built-in test provider and a Stripe adapter; payments run in test mode. The admin dashboard shows revenue, growth and customers close to their limit. New messages reach your phone through Web Push, with no email service. There is a REST API with an OpenAPI file, and signed webhooks that cannot reach private networks.",
    category: "Web",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Tailwind CSS", "Playwright", "OpenAPI"],
    githubUrl: "https://github.com/Ga-lib/dakbox",
    liveUrl: "https://dakbox.onrender.com",
    imageUrl: "/projects/dakbox.jpg",
    featured: true,
    year: 2026,
    metrics: "76 tests + browser and accessibility checks",
  },
  {
    id: "boithok",
    title: "Boithok: Real-Time Documents & Task Boards",
    description: "A small Notion and Trello in one: several people edit pages and move cards together, live. Try it without signing up.",
    longDescription:
      "Document text is a Yjs CRDT, so people can type in the same sentence, even offline, and their edits merge. Boards, comments and pages go through one Durable Object per workspace, which puts every change in order and sends it to everyone over WebSocket. The screen shows your own change at once and corrects itself if the server refuses it. Four roles are enforced on the server, and a changed role applies at once to pages that are already open. Comments stay attached to their words while others edit, and every page keeps a version history. Tests drive two real browsers in one workspace, on a local copy and on the live site.",
    category: "Web",
    tags: ["TypeScript", "React", "Yjs", "WebSocket", "Cloudflare Workers", "Durable Objects", "Playwright"],
    githubUrl: "https://github.com/Ga-lib/realtime-collab-workspace",
    liveUrl: "https://boithok.xahangalib19.workers.dev",
    imageUrl: "/projects/boithok.jpg",
    featured: true,
    year: 2026,
    metrics: "40 integration tests + 19 browser tests",
  },
  {
    id: "tapwire",
    title: "Tapwire: Webhook Inbox, API Tester & Uptime Monitor",
    description: "Developer tool that shows webhooks live, checks their signatures, tests APIs and watches uptime. No sign-up needed.",
    longDescription:
      "Each webhook URL has its own Durable Object, which stores the requests, streams them to the browser over WebSocket and retries failed deliveries up to five times. Signature checks cover GitHub, Stripe, Shopify, Slack, Standard Webhooks and plain HMAC, and say why a check failed. Events that were sent twice are marked, two requests can be compared line by line, and one can be shared through a link that hides secrets. The API tester and the scheduled monitors share one set of assertions, with p50 and p95 speed, incidents, alerts and a cached public status page. The REST API has a generated OpenAPI document, and a command-line tool brings live webhooks to localhost. A real Chrome test runs against the live site every day and after every push.",
    category: "Web",
    tags: ["TypeScript", "Hono", "React", "Cloudflare Workers", "Durable Objects", "WebSocket", "OpenAPI"],
    githubUrl: "https://github.com/Ga-lib/tapwire",
    liveUrl: "https://tapwire.pages.dev",
    imageUrl: "/projects/tapwire.jpg",
    featured: true,
    year: 2026,
    metrics: "80+ tests · Checked live every day",
  },
  {
    id: "sql-mcp-server",
    title: "SQL MCP Server: Read-Only Database Access for AI",
    description: "Lets an AI assistant answer questions from a SQLite or Postgres database without being able to change it.",
    longDescription:
      "An MCP server with four tools: list tables, describe a table, show sample rows and run one SELECT. Every query passes two separate gates. The SQL is parsed and anything but a single SELECT is refused, then the database itself is opened read-only. Tests switch the first gate off and check that the second still holds. Slow queries are stopped after 5 seconds and large results are cut. The same rules protect the SQL mode in my AI Data Analyst project.",
    category: "ML / AI",
    tags: ["Python", "MCP", "PostgreSQL", "SQLite", "sqlglot", "pytest"],
    githubUrl: "https://github.com/Ga-lib/sql-mcp-server",
    imageUrl: "/projects/sql-mcp-server.jpg",
    featured: false,
    year: 2026,
    metrics: "2 safety gates, tested on SQLite and Postgres",
  },
  {
    id: "ai-seo-assistant",
    title: "AI SEO Assistant",
    description: "Paste a page link and get an audit, keyword ideas and better titles in one report.",
    longDescription:
      "Code does the audit: title, description, headings, alt text, broken links, robots.txt, sitemap and more. Workers AI then suggests keywords and rewrites, and code drops numbers or links that are not on the page. The app blocks private addresses, checks every redirect again and removes page text that tries to give the AI orders. The README lists the cases where it failed and what changed.",
    category: "ML / AI",
    tags: ["TypeScript", "Cloudflare Workers", "Workers AI", "Durable Objects", "SEO", "Vitest"],
    githubUrl: "https://github.com/Ga-lib/ai-seo-assistant",
    liveUrl: "https://ai-seo-assistant.xahangalib19.workers.dev",
    imageUrl: "/projects/ai-seo-assistant.jpg",
    featured: false,
    year: 2026,
    metrics: "87 tests · Prompt injection filter",
  },
  {
    id: "nearnest",
    title: "NearNest: Rental Search on a Map",
    description: "Find rooms and flats in Dhaka on a map: near you, around a pin, or in the area on screen. All listings are made up.",
    longDescription:
      "React and Leaflet in front, with Express and MongoDB geo queries behind. The exact address goes only to the owner and the admin. Visitors see a pin that was moved 80 to 200 m once, so repeated searches cannot find the real home. Uploaded photos are re-encoded, which removes GPS data. On 10,000 sample listings, a 1 km search took a median of 1.5 ms with the geo index and 11.7 ms without it.",
    category: "Web",
    tags: ["React", "Leaflet", "Express", "MongoDB", "Geospatial", "OpenStreetMap"],
    githubUrl: "https://github.com/Ga-lib/nearnest",
    liveUrl: "https://nearnest-eczc.onrender.com",
    imageUrl: "/projects/nearnest.jpg",
    featured: false,
    year: 2026,
    metrics: "47 tests · 1.5 ms median geo search",
  },
  {
    id: "mini-gpt",
    title: "mini-gpt: Bengali GPT from Scratch",
    description: "A small GPT written in PyTorch. It learned from five old Bengali books and writes Bengali in your browser.",
    longDescription:
      "Tokenizer, attention and training loop are built from basic PyTorch parts, following Andrej Karpathy's 'Let's build GPT'. The full model has 10.8 million parameters and reached a validation loss of 1.43 after 39 minutes on a free Kaggle GPU, against 2.53 for a bigram baseline. The demo runs the full model after an 11 MB download. It stores the weights as int8 and runs in plain JavaScript on the visitor's device, and a check compares it with PyTorch. It learned spelling and style, not facts.",
    category: "ML / AI",
    tags: ["PyTorch", "Transformers", "Bengali NLP", "JavaScript", "GitHub Pages"],
    githubUrl: "https://github.com/Ga-lib/mini-gpt",
    liveUrl: "https://ga-lib.github.io/mini-gpt/",
    imageUrl: "/projects/mini-gpt.jpg",
    featured: false,
    year: 2026,
    metrics: "Validation loss 1.43 vs 2.53 baseline",
  },
  {
    id: "supportpilot",
    title: "SupportPilot: Customer Support Agent",
    description: "Answers support questions from company documents, checks orders and refunds step by step, and hands hard cases to a person.",
    longDescription:
      "Retrieval combines BM25, TF-IDF and synonyms, and every answer cites its sources. Refunds wait until a reviewer approves them, and signed-in customers cannot approve their own. Rules choose the steps, such as order lookup, refund check or address change, so policy limits always hold: a shipped order cannot be redirected automatically. Security, billing and frustrated customers go to a human queue with a prepared brief, and replies return to the chat live over WebSocket. Every visitor works in a private copy of the sample data. A language model is optional and only words the final answer.",
    category: "ML / AI",
    tags: ["RAG", "React", "TypeScript", "Node.js", "WebSocket", "Firestore"],
    githubUrl: "https://github.com/Ga-lib/ai-customer-support-agent",
    liveUrl: "https://supportpilot-agent.cloud.run",
    imageUrl: "/projects/supportpilot.jpg",
    featured: false,
    year: 2026,
    metrics: "Cited answers · Human handoff",
  },
  {
    id: "hybrid-search-rag",
    title: "Hybrid Search RAG for Internal Documents",
    description: "Document search workspace that answers with exact source citations and runs offline without any API key.",
    longDescription:
      "The offline demo uses BM25, TF-IDF vectors, reciprocal rank fusion and extractive answers. Live mode is built for Gemini embeddings, Pinecone, Cohere reranking and a separate check that the evidence supports each claim. It accepts PDF, DOCX, Markdown and text files, with a React dashboard, API keys, rate limits, Docker Compose and CI.",
    category: "ML / AI",
    tags: ["RAG", "Hybrid Search", "FastAPI", "LangChain", "Pinecone", "React", "Docker"],
    githubUrl: "https://github.com/Ga-lib/hybrid-search-rag-internal-docs",
    imageUrl: "/projects/hybrid-search-rag.jpg",
    featured: false,
    year: 2026,
    metrics: "Runs offline · Cited answers",
  },
  {
    id: "dooms-spell",
    title: "Dooms Spell (Open-Source Design Skill)",
    description: "Design skill for AI assistants: it asks for a style, designs with clear rules, then checks its own work.",
    longDescription:
      "One readable file that covers design principles, styles, colour, type, grids, interface states, logos, brand identity and social formats, including 12 font and colour sets with measured contrast. It installs as a plugin or with the skills CLI, and is MIT licensed.",
    category: "ML / AI",
    tags: ["Agent Skills", "Design Systems", "Typography", "Branding", "Open Source"],
    githubUrl: "https://github.com/Ga-lib/dooms-spell",
    imageUrl: "/projects/dooms-spell.jpg",
    featured: false,
    year: 2026,
    metrics: "12 font and colour sets",
  },
  {
    id: "ai-data-analyst",
    title: "AI Data Analyst Agent Platform",
    description: "Upload a CSV or Excel file and six agents clean, explore, chart and explain it, with a PDF report and a chat to ask your data.",
    longDescription:
      "A LangGraph pipeline runs data understanding, cleaning advice, exploratory statistics, anomaly detection, charts and business insights in order. The key rule: every number is computed with pandas, never by the model, which only explains results that were already calculated. 'Ask in SQL' runs one checked, read-only query on a temporary database (10 of 10 test questions correct), and 'Ask your data' lets the model write pandas code that first passes an AST validator and then runs in an isolated, time-limited process. React + TypeScript front-end, FastAPI back-end, Firestore storage, JWT auth with bcrypt, PDF reports and CI.",
    category: "ML / AI",
    tags: ["LLM Agents", "LangGraph", "FastAPI", "pandas", "React", "TypeScript", "Firestore", "Docker"],
    githubUrl: "https://github.com/Ga-lib/ai-data-analyst-platform",
    liveUrl: "https://ai-data-analyst-web-sof7.onrender.com",
    imageUrl: "/projects/ai-data-analyst.jpg",
    featured: true,
    year: 2026,
    metrics: "Numbers by pandas, never by the LLM",
  },
  {
    id: "kana-mind",
    title: "KanaMind: Learn Japanese by Picturing It",
    description: "Web app for learning hiragana, katakana and JLPT N5–N2 kanji with picture stories, native audio, stroke order, a handwriting checker and spaced repetition.",
    longDescription:
      "Covers all kana and 1,029 JLPT N5–N2 kanji, about 5,400 vocabulary words and N5–N2 grammar points, with JLPT-style practice and mock tests and listening practice. A handwriting checker grades each stroke's shape, position, direction and order as the pen lifts, and Leitner-box spaced repetition brings characters back before they are forgotten. Offline-first progress synced to Firestore through merge transactions, Firebase Auth, strict Content-Security-Policy headers, and account deletion. React 18 + TypeScript, deployed free on Vercel.",
    category: "Web",
    tags: ["React", "TypeScript", "Vite", "Firebase", "Web Speech API", "PWA-style offline"],
    githubUrl: "https://github.com/Ga-lib/kana-mind",
    liveUrl: "https://kana-mind.vercel.app",
    imageUrl: "/projects/kana-mind.jpg",
    featured: true,
    year: 2026,
    metrics: "1,029 kanji · 5,400 words · Stroke checker",
  },
  {
    id: "the-unremembered",
    title: "The Unremembered: Mystery Game in Pencil",
    description: "Browser game where you type what you want to do. You wake at 03:17 in a room you do not know, and the accounts of what happened do not agree.",
    longDescription:
      "A single-player mystery with five chapters and six endings. Players tap the drawing, pick an action or type a sentence, which a small parser matches to what is possible in the scene. No language model is involved, so the same choices always give the same story. The chapters are data that a separate engine runs. The game works offline after the first visit, can be installed, and keeps progress in the browser with save slots and backup files. GitHub Actions tests each change and publishes it to GitHub Pages.",
    category: "Web",
    tags: ["TypeScript", "React", "Vite", "PWA", "IndexedDB", "Vitest", "GitHub Actions"],
    githubUrl: "https://github.com/Ga-lib/the-unremembered",
    liveUrl: "https://ga-lib.github.io/the-unremembered/",
    liveLabel: "Play",
    imageUrl: "/projects/the-unremembered.jpg",
    featured: false,
    year: 2026,
    metrics: "5 chapters · 6 endings · 144 tests",
  },
  {
    id: "the-null-test",
    title: "The Null Test: Psychological Mystery Game",
    description: "Browser game about a sealed observation room that changes when you stop watching it. Five chapters where earlier choices alter the evidence and the ending.",
    longDescription:
      "A mobile-first mystery game with five playable chapters, two of them hidden finales. Decisions in the first three chapters combine into eight main outcomes, and the final room adds eight verdicts of its own. Players look, touch, wait and keep a log while objects change between intervals. Progress is saved in the browser and can be exported and imported as a backup, with no account or server. Built with Phaser 3 and vanilla JavaScript, with original SVG artwork. GitHub Actions runs the logic tests, deploys to GitHub Pages and then checks the live game with Playwright on desktop and mobile layouts.",
    category: "Web",
    tags: ["JavaScript", "Phaser 3", "SVG", "PWA", "Playwright", "GitHub Actions"],
    githubUrl: "https://github.com/Ga-lib/the-null-test",
    liveUrl: "https://ga-lib.github.io/the-null-test/",
    liveLabel: "Play",
    imageUrl: "/projects/the-null-test.jpg",
    featured: false,
    year: 2026,
    metrics: "5 chapters · 8 main outcomes · 37 logic tests",
  },
  {
    id: "arenadesk",
    title: "ArenaDesk: Sports Venue Booking Desktop App",
    description: "Java Swing desktop app for multi-sport venues: bookings, schedules, customers, staff and revenue reports, with light and dark themes.",
    longDescription:
      "Booking and management system for football turfs, courts, pools and studios: a day schedule, clash-free bookings with peak and membership pricing, customers, staff roles, and reports exported to CSV or PDF. The flat light/dark UI is hand-built in Swing with no UI libraries. Salted PBKDF2 password hashes and account lockout. Data is kept in memory for the demo or in MySQL / MariaDB over JDBC. Based on a booking system I built for a freelance client, rebuilt from scratch for my portfolio with new code and no client data.",
    category: "Java",
    tags: ["Java 17", "Swing", "JDBC", "MySQL", "PBKDF2", "JUnit 5"],
    githubUrl: "https://github.com/Ga-lib/arenadesk",
    liveUrl: "https://github.com/Ga-lib/arenadesk/releases/latest",
    liveLabel: "Download",
    imageUrl: "/projects/arenadesk.jpg",
    featured: false,
    year: 2026,
    metrics: "31 tests · Custom Swing UI",
  },
  {
    id: "hate-speech",
    title: "Bengali Hate Speech Detection",
    description: "Undergraduate thesis — XLM-RoBERTa fine-tuned on 30,000 Bengali samples for binary hate speech classification.",
    longDescription:
      "Fine-tuned XLM-RoBERTa (HuggingFace Trainer API) on a 30,000-sample Bengali corpus. Applied dynamic class-weight loss to handle label imbalance. Achieved 89.33% accuracy, 89.41% F1-score across a 3,000-sample test set. Model and tokeniser serialised for API deployment.",
    category: "ML / AI",
    tags: ["Python", "PyTorch", "XLM-RoBERTa", "HuggingFace", "NLP"],
    githubUrl: "https://github.com/Ga-lib/Hate-Speech-Detection",
    imageUrl: "/projects/hate-speech.jpg",
    featured: true,
    year: 2025,
    metrics: "89.33% Accuracy · 89.41% F1",
  },
  {
    id: "intrusion-detection",
    title: "Network Intrusion Detection System",
    description: "Multi-class ML classifier detecting 7 attack types across 1.52M labelled traffic samples at 99.28% accuracy.",
    longDescription:
      "Multi-output ML classifier on 1.52M network traffic samples detecting 7 attack categories. Random Forest: 99.28% accuracy. Decision Tree optimised via 5-fold CV grid search to 97.42%. Serialised to .pkl for microservice integration.",
    category: "ML / AI",
    tags: ["Python", "Random Forest", "XGBoost", "Cybersecurity", "MLOps"],
    githubUrl: "https://github.com/Ga-lib/web-attack-detection-ml",
    imageUrl: "/projects/intrusion-detection.jpg",
    featured: true,
    year: 2024,
    metrics: "99.28% Accuracy · 1.52M Samples",
  },
  {
    id: "respiratory-vit",
    title: "Respiratory Disease Detection via Audio",
    description: "Vision Transformer fine-tuned on Log-Mel Spectrograms for 5-class pulmonary disease classification.",
    longDescription:
      "Converted respiratory audio to Log-Mel Spectrograms and fine-tuned ViT-Base (google/vit-base-patch16-224) for 5-class pulmonary disease classification. 89.71% peak validation accuracy on 1,180+ clinical samples. Multi-class ROC/AUC evaluation implemented.",
    category: "ML / AI",
    tags: ["Python", "PyTorch", "HuggingFace", "ViT", "Healthcare AI", "Audio ML"],
    githubUrl: "https://github.com/Ga-lib/Asthma-Detection-System",
    imageUrl: "/projects/respiratory-vit.jpg",
    featured: true,
    year: 2024,
    metrics: "89.71% Val Accuracy",
  },
  {
    id: "job-application-copilot",
    title: "Job Application Copilot",
    description: "LLM agent that reads a CV and a job post, then gives a match score, CV tips and a tailored cover letter, on free tools only.",
    longDescription:
      "Built with LangGraph and Pydantic so every model answer is validated, with automatic retry on bad JSON. A rule-based skill matcher gives the score real evidence, and honesty guardrails refuse a cover letter for a weak fit and flag any number in the letter that is not in the CV. An evaluation suite with an LLM judge and full tracing of every model call; switch between Groq, Gemini and local Ollama with one setting. Streamlit UI, Docker and CI.",
    category: "ML / AI",
    tags: ["LLM Agents", "LangGraph", "Pydantic", "LLM Evaluation", "Streamlit", "Groq", "Gemini", "Docker"],
    githubUrl: "https://github.com/Ga-lib/job-application-copilot",
    liveUrl: "https://job-application-copilot-sf86ffmrusr7uusoctmbn2.streamlit.app/",
    imageUrl: "/projects/job-application-copilot.jpg",
    featured: false,
    year: 2026,
    metrics: "Judged honesty 5.0 / 5",
  },
  {
    id: "documind-rag",
    title: "DocuMind RAG: Chat with Your PDFs",
    description: "Sign in, upload PDFs and ask questions; answers come from retrieved passages with source citations, and each user sees only their own files.",
    longDescription:
      "FastAPI app with its own email and password accounts, and Postgres with pgvector. PDFs are validated, split into chunks and embedded with FastEmbed (ONNX, small memory footprint), and Groq writes answers grounded in the retrieved passages with citations. Every query and vector search is limited to the signed-in user, so documents stay private. Duplicate detection, per-document questions, Docker deployment and a health endpoint.",
    category: "ML / AI",
    tags: ["RAG", "pgvector", "PostgreSQL", "FastAPI", "FastEmbed", "Groq", "Docker"],
    githubUrl: "https://github.com/Ga-lib/Documind-RAG",
    liveUrl: "https://documind-rag-vled.onrender.com",
    imageUrl: "/projects/documind-rag.jpg",
    featured: false,
    year: 2026,
    metrics: "Private files for each user",
  },
  {
    id: "cv-genius",
    title: "CVGenius: AI CV Checker",
    description: "Upload a CV to get a score, missing skills and improvement tips for a target role, or rank up to 20 CVs at once.",
    longDescription:
      "React 19 + Vite client on Vercel and a Node.js + Express 5 API on Render. PDFs are parsed with pdf2json and analysed by an open model on Groq: a larger model for detailed single-CV feedback and a faster one for ranking many CVs against a role.",
    category: "ML / AI",
    tags: ["React", "Node.js", "Express", "Groq", "LLM", "PDF Parsing"],
    githubUrl: "https://github.com/Ga-lib/CV_Checking_Platform",
    liveUrl: "https://cv-checking-platform.vercel.app",
    imageUrl: "/projects/cv-genius.jpg",
    featured: false,
    year: 2026,
    metrics: "Ranks up to 20 CVs",
  },
  {
    id: "ux-qa-autopilot",
    title: "UX QA Autopilot (Open-Source Agent Skill)",
    description: "Agent skill that tests a web app like real users and a QA team would, then fixes what it finds and re-tests.",
    longDescription:
      "Crawls every page at desktop and phone sizes with Playwright, clicks every button, submits bad form data and replays key user journeys. It catches JavaScript errors, broken links, dead buttons, accessibility problems and mobile layout issues, reviews screenshots against usability heuristics, ranks every issue by severity with steps to reproduce, applies focused fixes and verifies them. On the included demo shop it went from 35 issues to 0, and CI re-checks this on every push.",
    category: "ML / AI",
    tags: ["AI Agents", "Playwright", "Python", "QA Automation", "Accessibility", "GitHub Actions"],
    githubUrl: "https://github.com/Ga-lib/ux-qa-autopilot",
    imageUrl: "/projects/ux-qa-autopilot.jpg",
    featured: false,
    year: 2026,
    metrics: "Demo app: 35 issues → 0",
  },
  {
    id: "earthquake-transformer",
    title: "Seismic Magnitude Forecasting",
    description: "Custom Transformer built from scratch in PyTorch for earthquake Richter magnitude prediction from seismic sequences.",
    longDescription:
      "Custom PyTorch Transformer — multi-head attention, positional encoding, geo-spatial embeddings — predicting earthquake Richter magnitude from 30-event seismic sequences. Trained on 27K steps. Validation MAE 0.3143 / RMSE 0.4122. Real-time inference CLI included.",
    category: "ML / AI",
    tags: ["Python", "PyTorch", "Transformer", "Time-Series", "Geoscience"],
    githubUrl: "https://github.com/Ga-lib/Earthquake-Forecasting-Transformer",
    imageUrl: "/projects/earthquake-transformer.jpg",
    featured: false,
    year: 2024,
    metrics: "MAE 0.3143 · RMSE 0.4122",
  },
  {
    id: "accent-classification",
    title: "Bengali Accent Classification",
    description: "Deep learning audio classifier for 39 Bangladeshi district accents, with a Flutter app front end (model not yet connected to the app).",
    longDescription:
      "Self-curated 9,000-sample dataset across 39 Bangladeshi district accents. Achieved 85% accuracy. Built a Flutter app front end with accounts, recording and audio history; connecting it to the trained model is the next step.",
    category: "ML / AI",
    tags: ["Python", "Deep Learning", "Librosa", "Dart", "Flutter"],
    githubUrl: "https://github.com/Ga-lib/CSE499-Senior-Design-Project",
    imageUrl: "/projects/accent-classification.jpg",
    featured: false,
    year: 2024,
    metrics: "85% Accuracy · 39 Accent Classes",
  },
  {
    id: "food-classifier",
    title: "Bangladeshi Food Classification",
    description: "ConvNeXt-Tiny fine-tuned end-to-end for multi-class traditional dish recognition at 97.95% accuracy.",
    longDescription:
      "ConvNeXt-Tiny fully unfrozen for end-to-end fine-tuning with tf.data pipelines and inline augmentation. AdamW optimiser with MLOps callbacks: early stopping, ReduceLROnPlateau, model checkpointing. 97.95% test accuracy, 0.0913 test loss.",
    category: "ML / AI",
    tags: ["Python", "TensorFlow", "ConvNeXt", "Computer Vision", "Transfer Learning"],
    githubUrl: "https://github.com/Ga-lib/Deshi-Food-Classification-CNN",
    imageUrl: "/projects/food-classifier.jpg",
    featured: false,
    year: 2024,
    metrics: "97.95% Test Accuracy",
  },
  {
    id: "bizpilot",
    title: "BizPilot AI: Business Intelligence Workspace",
    description: "Import company data from CSV and explore revenue, accounts and regions on a dashboard, with evidence-first answers and PDF reports.",
    longDescription:
      "Multi-tenant BI workspace: every metric is computed deterministically with pandas, and the Business Analyst answers show the source file, columns, row count and calculation, so nothing is invented. Every saved-data query checks workspace membership in Postgres, so each organisation's data stays separate. Next.js 16 dashboard, FastAPI API, executive PDF reports, deployed on Render with CI.",
    category: "Data",
    tags: ["Next.js", "FastAPI", "pandas", "PostgreSQL", "Multi-tenant", "Recharts"],
    githubUrl: "https://github.com/Ga-lib/BizPilot-AI",
    liveUrl: "https://bizpilot-web-mjyi.onrender.com",
    imageUrl: "/projects/bizpilot.jpg",
    featured: false,
    year: 2026,
    metrics: "Evidence-first answers · Tenant isolation",
  },
  {
    id: "stock-forecaster",
    title: "Tesla Stock Price Forecaster",
    description: "ARIMA vs LSTM benchmark on 2,410 trading days: the classical ARIMA baseline beat the LSTM (RMSE 7.14 vs 10.28).",
    longDescription:
      "Full time-series pipeline: ADF stationarity testing, first-order differencing, ACF/PACF profiling, MinMax scaling. Rolling one-step forecasts: ARIMA RMSE 7.14 / MAPE 2.16% vs LSTM RMSE 10.28 / MAPE 3.65%, so the statistical baseline won on this near-random-walk series. Model serialised with joblib and structured metric logging.",
    category: "Data",
    tags: ["Python", "LSTM", "ARIMA", "Time-Series", "Pandas", "Statsmodels"],
    githubUrl: "https://github.com/Ga-lib/tesla-stock-price-forecasting",
    imageUrl: "/projects/stock-forecaster.jpg",
    featured: false,
    year: 2023,
    metrics: "ARIMA RMSE 7.14 · MAPE 2.16%",
  },
  {
    id: "seismic-tcn",
    title: "BD Seismic TCN Forecaster",
    description: "Temporal Convolutional Network for earthquake magnitude prediction with dilated causal convolutions.",
    longDescription:
      "TCN with dilated causal Conv1D layers and residual blocks using TensorFlow/Keras. Bypasses vanishing gradient issues in deep temporal models. Reached RMSE 0.94 and MAE 0.85, measured on the training sequences (a held-out test split is the next step). Full actual-vs-predicted visualisation output.",
    category: "Data",
    tags: ["Python", "TensorFlow", "TCN", "Time-Series", "Seismology"],
    githubUrl: "https://github.com/Ga-lib/earthquake-magnitude-tcn-prediction",
    imageUrl: "/projects/seismic-tcn.jpg",
    featured: false,
    year: 2024,
    metrics: "Train RMSE 0.94 · MAE 0.85",
  },
  {
    id: "boston-housing",
    title: "Boston Housing Price Prediction",
    description: "Regression models with scikit-learn pipelines, feature engineering and hyperparameter tuning to predict median house prices.",
    longDescription:
      "Compares several regression models on the Boston Housing dataset using scikit-learn pipelines, exploratory plots, feature engineering and hyperparameter tuning, in one reproducible Jupyter notebook that downloads the data itself.",
    category: "Data",
    tags: ["Python", "scikit-learn", "Regression", "Jupyter"],
    githubUrl: "https://github.com/Ga-lib/Boston-Housing-Price-Prediction",
    imageUrl: "/projects/boston-housing.jpg",
    featured: false,
    year: 2026,
    metrics: "scikit-learn pipelines",
  },
  {
    id: "e-pharmacy",
    title: "E-Pharmacy Web Application",
    description: "Full-stack healthcare platform — pharmacy e-commerce + doctor scheduling with OAuth 2.0 and payment gateway.",
    longDescription:
      "Dual-service healthcare platform: pharmacy e-commerce with dynamic cart, inventory, timestamped records + doctor scheduling by specialty, gender, and live availability. Factory, Strategy & Singleton OOP patterns. Google OAuth 2.0, RBAC middleware, SSLCommerz payment. Full ER, Class, Use Case, Sequence diagrams.",
    category: "Web",
    tags: ["Python", "Flask", "MySQL", "Google OAuth 2.0", "SSLCommerz", "JavaScript"],
    githubUrl: "https://github.com/Ga-lib/E-Pharmacy-Web-Application",
    imageUrl: "/projects/e-pharmacy.jpg",
    featured: true,
    year: 2023,
    metrics: "Full-Stack · OOP Design Patterns",
  },
  {
    id: "restaurant-ordering",
    title: "Smart Restaurant Ordering System",
    description: "One platform for the whole restaurant: customer ordering, a live kitchen queue, waiter tables, rider deliveries and an owner dashboard.",
    longDescription:
      "Role-based app for customers, owners, kitchen staff, waiters and riders. Customers order dine-in, takeaway or delivery and track status live; the owner manages menu, tables, promotions and users, and can generate an AI business report written by Gemini from sales data. Weather from Open-Meteo drives menu suggestions. React 19 + Tailwind with a Three.js 3D burger, a Django REST Framework back-end split into domain apps, Firebase and Cloudinary.",
    category: "Web",
    tags: ["React", "Django", "Django REST Framework", "Firebase", "Three.js", "Gemini", "Tailwind CSS"],
    githubUrl: "https://github.com/Ga-lib/restaurant-ordering-system",
    liveUrl: "https://restaurant-ordering-system-sand.vercel.app",
    imageUrl: "/projects/restaurant-ordering.jpg",
    featured: false,
    year: 2026,
    metrics: "5 roles · AI business reports",
  },
  {
    id: "oporajito",
    title: "Oporajito: Neighbourhood Skill-Sharing App",
    description: "Bangladeshi neighbours list the skills they can teach and want to learn, then connect nearby to swap knowledge for free.",
    longDescription:
      "Started as a clickable React prototype to test the idea and UI, then built as a full app: React 19 front-end, FastAPI back-end with async MongoDB (Motor) and WebSocket chat, and Firebase phone-number login with OTP. Phone numbers stay private, with safety tips, blocking and reporting built in. Pytest suites cover authentication, privacy rules, skill requests, chat and ratings. Design uses a Bengali heritage palette.",
    category: "Web",
    tags: ["React", "FastAPI", "MongoDB", "WebSockets", "Firebase Auth", "pytest"],
    githubUrl: "https://github.com/Ga-lib/oporajito",
    imageUrl: "/projects/oporajito.jpg",
    featured: false,
    year: 2026,
    metrics: "Privacy-first · Real-time chat",
  },
  {
    id: "storage-bot",
    title: "Multi-Cloud Storage System",
    description: "Greedy-algorithm storage aggregator with Telegram Bot and CLI for unified Google Drive + Dropbox management.",
    longDescription:
      "Greedy-algorithm smart storage aggregator combining multiple Google Drive and Dropbox accounts. Auto-chunks large files across providers. Dual-interface: async Telegram Bot (python-telegram-bot) + CLI dashboard. OAuth 2.0 with token rotation and local DB session persistence.",
    category: "Web",
    tags: ["Python", "Google Drive API", "Dropbox API", "OAuth 2.0", "Telegram Bot", "Async"],
    githubUrl: "https://github.com/Ga-lib/Storage-System-Telegram-Bot",
    imageUrl: "/projects/storage-bot.jpg",
    featured: false,
    year: 2023,
    metrics: "Multi-Cloud · Async Python",
  },
  {
    id: "turkey-tourism",
    title: "Turkey Tourism Website",
    description: "Multi-page tourism site with attractions, history and culture, events, transport and a contact form, backed by MySQL.",
    longDescription:
      "PHP and MySQL website with pages for attractions, history and culture, events and transportation, and a contact form that saves messages to the database. Runs on a standard XAMPP/LAMP stack.",
    category: "Web",
    tags: ["PHP", "MySQL", "HTML", "CSS"],
    githubUrl: "https://github.com/Ga-lib/turkey-tourism-website",
    imageUrl: "/projects/turkey-tourism.jpg",
    featured: false,
    year: 2026,
    metrics: "PHP · MySQL",
  },
  {
    id: "travelnest",
    title: "TravelNest: Flutter Travel Planner",
    description: "Flutter app to discover places, view details, save favourites and manage a travel profile.",
    longDescription:
      "Mobile travel planner with login, a home feed of destinations, place details, a saved-places list and a profile page, built with Flutter and Material Design and a modular navigation structure.",
    category: "Mobile",
    tags: ["Flutter", "Dart", "Material Design"],
    githubUrl: "https://github.com/Ga-lib/TravelNest-flutter-app-travel-planner",
    imageUrl: "/projects/travelnest.jpg",
    featured: false,
    year: 2026,
    metrics: "Flutter · 5 screens",
  },
  {
    id: "side-navigation-app",
    title: "Flutter Side Navigation App",
    description: "Flutter app with a navigation drawer and home, profile, contact, about and settings screens.",
    longDescription:
      "A small Flutter project practising app structure and navigation: a side drawer that routes between home, profile, contact, about and settings pages.",
    category: "Mobile",
    tags: ["Flutter", "Dart"],
    githubUrl: "https://github.com/Ga-lib/Side-Navigation-App",
    imageUrl: "/projects/side-navigation-app.jpg",
    featured: false,
    year: 2026,
    metrics: "Flutter navigation",
  },
  {
    id: "windows-web-server",
    title: "HTTP Server in C (Winsock)",
    description: "A minimal web server written in C on the Windows Sockets API, to learn how HTTP works below any framework.",
    longDescription:
      "Creates, binds and listens on a TCP socket, accepts connections in a loop, logs each raw HTTP request and replies with a valid HTTP/1.1 response, with error handling and clean-up at every step.",
    category: "Systems",
    tags: ["C", "Winsock", "TCP", "HTTP"],
    githubUrl: "https://github.com/Ga-lib/Windows-Web-Server-Project",
    imageUrl: "/projects/windows-web-server.jpg",
    featured: false,
    year: 2024,
    metrics: "Raw sockets · No framework",
  },
];

// ─────────────────────────────────────────────────────────────
//  ACHIEVEMENTS
// ─────────────────────────────────────────────────────────────
export const achievements: Achievement[] = [
  {
    id: "nagasaki-bangladesh-hackathon-2026",
    title: "2nd Runner-up",
    award: "Third Prize",
    event: "Nagasaki × Bangladesh Hackathon 2026",
    date: "26 November 2026",
    location: "BJIT Head Office, Dhaka",
    organisers: "Organised by BJIT with Nagasaki Prefecture · Sponsored by SocioFuture and DAISHIN",
    team: "Team TechTsunagu (5 members)",
    project: "Wakatta?",
    summary:
      "A shop-floor messenger for Japanese factories and their foreign workers. The foreman speaks Japanese, each worker reads it in their own language and answers a few private Check Questions, and the foreman sees who truly understood before work starts. Theme: TSUNAGU, update the way we connect.",
    role: "AI, prompts and evaluation",
    highlights: [
      "Speech-to-text with Groq Whisper; translation, Check Questions and task extraction with Gemini",
      "Deterministic fallbacks for every AI step, so the app keeps working when a model is busy",
      "AI evaluation: 30 of 30 cases passed for machine notes, notices and worker questions",
      "Android app, web app and FastAPI backend built by five people in three days",
    ],
    links: [
      { label: "Project on GitHub", url: "https://github.com/minuwu/TechTsunagu" },
      { label: "Web app", url: "https://wakatta.web.app" },
    ],
    images: [
      { src: "/achievements/hackathon-team.jpg", alt: "Team TechTsunagu holding the 2nd runner-up board at the B-JET Center", caption: "Team TechTsunagu with the 2nd runner-up board" },
      { src: "/achievements/hackathon-certificate.jpg", alt: "Certificate of Award, Third Prize, Tech TSUNAGU, Nagasaki × Bangladesh Hackathon 2026", caption: "Certificate of Award: Third Prize" },
      { src: "/achievements/hackathon-banner.jpg", alt: "Nagasaki-Bangladesh Hackathon 2026 banner at BJIT Head Office, 26 November 2026", caption: "Event banner, BJIT Head Office" },
    ],
  },
];

// Smaller activities and competitions, shown under the main achievements
export const activities: Activity[] = [
  {
    title: "Senior Member",
    org: "IEEE NSU Student Branch",
    year: "",
    description: "Organised technical workshops and industry seminars for 80+ computer science students.",
    logo: "/experience/ieee-nsu-sb-logo.png",
  },
  {
    title: "Senior Member",
    org: "Ethics & Diversity Club, North South University",
    year: "",
    description: "Led community engagement and inclusivity initiatives across campus.",
    logo: "/experience/nsu-ethics-diversity-club-logo.png",
  },
  {
    title: "SRBD Code Contest 2025",
    org: "Samsung R&D Institute Bangladesh",
    year: "",
    description: "Competed in Samsung R&D Institute Bangladesh's national programming contest for university students.",
    logo: "/experience/samsung-logo.png",
  },
  {
    title: "Masters of Ideation 2025",
    org: "NSU Young Entrepreneurs Society (NSU YES!)",
    year: "",
    description: "Took part in a national business case-solving competition, building strategies for real-world business challenges.",
    logo: "/experience/nsu-yes-logo.png",
  },
];

// ─────────────────────────────────────────────────────────────
//  SKILLS
// ─────────────────────────────────────────────────────────────
export const skillGroups: SkillGroup[] = [
  {
    category: "ML / AI",
    skills: ["PyTorch", "TensorFlow", "HuggingFace Transformers", "XGBoost", "Scikit-learn", "Deep Learning", "NLP", "Computer Vision", "Time-Series", "CNN", "LSTM", "Transformer", "ViT", "TCN"],
  },
  {
    category: "LLM Systems",
    skills: ["RAG", "Hybrid Search (BM25 + Dense)", "Reranking", "Qdrant", "LLM Agents", "Tool Calling", "Guardrails", "LLM Evaluation", "vLLM", "OpenTelemetry", "Prometheus", "Grafana", "Docker", "LangGraph", "pgvector"],
  },
  {
    category: "Languages",
    skills: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "C++", "C", "Dart", "PHP"],
  },
  {
    category: "Java & Backend",
    skills: ["Java 17", "Spring Boot", "Quarkus", "Spring Security (JWT)", "Hibernate / JPA", "Flyway", "PostgreSQL", "MySQL", "JUnit 5", "Swing"],
  },
  {
    category: "Web & Mobile",
    skills: ["FastAPI", "Django", "Flask", "React.js", "Next.js", "Flutter", "Node.js", "Tailwind CSS", "REST API"],
  },
  {
    category: "Data & BI",
    skills: ["Pandas", "NumPy", "Tableau", "Power BI", "Excel", "RapidMiner", "Gephi", "Orange", "Jupyter"],
  },
  {
    category: "Cloud & Tools",
    skills: ["AWS", "Google Cloud", "Render", "Vercel", "Supabase", "Firebase", "Git", "GitHub Actions", "OAuth 2.0"],
  },
  {
    category: "Practices",
    skills: ["Agile / Scrum", "OOP Design Patterns", "Software Testing", "Technical Documentation", "MLOps", "REST API Design"],
  },
];

// ─────────────────────────────────────────────────────────────
//  EXPERIENCE
// ─────────────────────────────────────────────────────────────
export const experiences: Experience[] = [
  {
    role: "Trainee (16th Batch)",
    logo: "/experience/bjet-logo.png",
    company: "B-JET: Bangladesh–Japan ICT Engineers' Training Program",
    type: "B-JET Centre, North South University · Full-time training for Japan's IT industry",
    period: "Oct 2026 – Mar 2027 (in progress)",
    bullets: [
      "Selected for a full-time training program that prepares Bangladeshi ICT engineers to work with Japanese companies; started with JICA and the Bangladesh Computer Council and now run by North South University with Japanese partners.",
      "Daily Japanese language classes with native Japanese teachers (JLPT N5 → N4, aiming for N3), including speaking and written tests.",
      "Japanese business etiquette, corporate culture, business communication, interview preparation and IT teamwork in Japanese business settings.",
      "With team TechTsunagu, won Third Prize (2nd runner-up) at the Nagasaki × Bangladesh Hackathon 2026, handling the AI features of the winning app.",
    ],
  },
  {
    role: "Freelance ML Engineer & Software Developer",
    logo: "/experience/freelance-logo.svg",
    company: "Independent Contracts",
    type: "Direct clients in Bangladesh and abroad",
    period: "2023 – Present",
    bullets: [
      "Built ML models, data analysis pipelines, and predictive analytics reports (Tableau, Power BI, RapidMiner) for clients across Bangladesh and internationally.",
      "Developed full-stack web applications and Flutter mobile apps; handled requirements, implementation, and client handoff independently.",
      "Completed AWS and Google Cloud deployment assessments; produced technical documentation for cloud-based client projects.",
    ],
  },
];

// ─────────────────────────────────────────────────────────────
//  EDUCATION
// ─────────────────────────────────────────────────────────────
export const education: Education = {
  degree: "B.Sc. Computer Science & Engineering",
  school: "North South University",
  details: "CGPA: 3.23 / 4.00 · Thesis: Bengali NLP / XLM-RoBERTa",
  date: "Jan 2026",
  logo: "/experience/nsu-logo.png",
};

// ─────────────────────────────────────────────────────────────
//  CERTIFICATIONS
// ─────────────────────────────────────────────────────────────
export const certifications: Certification[] = [
  {
    name: "AWS Cloud Practitioner Workshop",
    issuer: "IEEE NSU Student Branch",
    year: "",
    image: "/certifications/ieee-aws-cloud-practitioner.jpg",
  },
  {
    name: "Docker & Kubernetes Essentials Workshop",
    issuer: "IEEE NSU Student Branch",
    year: "",
    image: "/certifications/ieee-docker-kubernetes.jpg",
  },
  {
    name: "Building Modern Python Applications on AWS",
    issuer: "Coursera / AWS",
    year: "2021",
    url: "https://www.coursera.org/account/accomplishments/verify/T29TE8HTXH9G",
    image: "/certifications/coursera-aws-python.jpg",
  },
  {
    name: "Python for Data Science",
    issuer: "IBM / Coursera",
    year: "2020",
    url: "https://www.credly.com/badges/d818c6f1-23ed-4df7-81aa-76ef6d5e554d?source=linked_in_profile",
    image: "/certifications/ibm-python-data-science.jpg",
  },
  {
    name: "Introduction to Machine Learning",
    issuer: "Duke University / Coursera",
    year: "2021",
    url: "https://www.coursera.org/account/accomplishments/verify/U2N8AUNJNPP5",
    image: "/certifications/coursera-duke-ml.jpg",
  },
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    year: "2021",
    url: "https://www.credly.com/badges/4c82ae44-6aee-4487-9e49-0786b0ed4ed6?source=linked_in_profile",
    image: "/certifications/cisco-intro-cybersecurity.jpg",
  },
];

// ─────────────────────────────────────────────────────────────
//  PERSONAL INFO
// ─────────────────────────────────────────────────────────────
export const personal = {
  name: "Wakib Jahan Galib",
  role: "AI Engineer",
  tagline: "Machine Learning · Applied AI · Full-Stack Development",
  bio: "Computer Science graduate from North South University (2026) specialising in NLP, deep learning, and full-stack engineering. Has built 10+ end-to-end ML systems achieving up to 99.28% model accuracy, and has done freelance ML and software work for clients in Bangladesh and abroad since 2023. Undergraduate thesis: fine-tuning XLM-RoBERTa for Bengali NLP (89.41% F1).",
  email: "xahangalib19@gmail.com",
  phone: "+880 1648 375548",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/Ga-lib",
  linkedin: "https://www.linkedin.com/in/wakib-jahan-galib-2263721b0",
  photo: "/wakib.jpg",
  resumeUrl: "/WakibJahanGalib_CV.pdf",
  availability: "Open to full-time & freelance roles",
};

// ─────────────────────────────────────────────────────────────
//  ABOUT + HERO TEXT (the site and the chat assistant both read this)
// ─────────────────────────────────────────────────────────────
export const about = {
  story: 'I build production-oriented ML systems — from fine-tuning large language models to training custom Transformers from scratch — and ship them alongside robust full-stack web and mobile applications. Whether it is a healthcare AI diagnostic tool, a cybersecurity classifier, or a full-stack web platform, I care about clean architecture, measurable outcomes, and real-world impact.',
  highlights: {
    education: "B.Sc. CSE — North South University (2026)",
    experience: "Freelance ML Engineer & Developer, 2023–Present",
    thesis: "Bengali NLP · XLM-RoBERTa Fine-Tuning",
  },
};

export const stats = [
  { value: "10+",    label: "ML Systems Built" },
  { value: "99.28%", label: "Best Model Accuracy" },
  { value: "30+",    label: "Public Projects" },
  { value: "89.41%", label: "Thesis F1-Score" },
];
