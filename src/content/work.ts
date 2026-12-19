/**
 * The single source of truth for every word and figure on this site.
 *
 * Provenance rules, applied when this file was written:
 *
 *  - Every number here was read out of the repository or the resume, not
 *    remembered. Where a claim could not be verified it was left out rather
 *    than softened. See the "not claimed" note at the bottom of this file.
 *  - The phone number on both resumes is deliberately absent.
 *  - Local LLM Studio is first: it is the newest work and the closest to
 *    local inference.
 */

export const profile = {
  name: "Aakash Gupta",
  role: "Applied AI Engineer",
  tagline: "Five years in production engineering, now building applied AI.",
  thesis: "I build LLM systems and measure whether they actually work.",
  email: "aa.1998.gupta@gmail.com",
  github: "https://github.com/gupta29470",
  linkedin: "https://www.linkedin.com/in/aakash98gupta/",
  appStore: "https://apps.apple.com/us/app/navica-budget-trip-planner/id6759998334",
  resume: "/resume/Aakash_Gupta_Resume_AI.html",
  /** The printable version. Regenerated from the HTML at deploy time. */
  resumePdf: "/resume/Aakash_Gupta_Resume_AI.pdf",
  codewalk: "https://www.codewalk.xyz/app",
} as const;

/**
 * The three AI results the site leads with. Each one is a resume claim with its
 * qualifier, so the large figure never stands without the thing it measured.
 * The production-scale number (131 ms PLP load) lives in Experience.
 */
export const proofPoints: { value: string; label: string; detail: string }[] = [
  {
    value: "94.6%",
    label: "Eval accuracy",
    detail:
      "Store-agent accuracy (35/37) on a 40-prompt fresh-chat benchmark, against 83.8% for the tool-enabled Base control.",
  },
  {
    value: "8.5 GB",
    label: "Local inference",
    detail:
      "Both model variants resident: a 4-bit Gemma 4 E4B and its rank-8 QLoRA adapter.",
  },
  {
    value: "18 / 18",
    label: "Grounded QA",
    detail:
      "Evaluated FastAPI RAG holdout queries correct, at a 15.5 s median response time.",
  },
];

/**
 * The reading rule for the evidence in the project sheets. It is one paragraph
 * because the point is to make the method obvious, not to write a methodology.
 */
export const evaluationNote =
  "A control gets the same prompt and the same tools. Local LLM Studio is scored against a tool-enabled Base control on the same 40 fresh-chat prompts; Codewalk uses a holdout query set; VoiceFlow records per-turn latency as average and p95.";

export type PlateName = "codewalk" | "local-llm-studio" | "voice-flow";

export type Work = {
  no: string;
  slug: string;
  title: string;
  /** The one-line register entry. Written, not derived from `context`. */
  summary: string;
  /** The two or three things this project is actually about. */
  focus: string[];
  kind: string;
  year: string;
  /** Where the thing lives. Absent when there is no public link. */
  repo?: string;
  product?: string;
  /** The headline result, shown in the index and under the sheet title. */
  outcome: string;
  /** The hard call I made, in one or two sentences. */
  decision: string;
  /** What was measured, against what. */
  evidence: string;
  /** Honest limits, so the claims above have edges. */
  limits: string[];
  context: string;
  /** The flow, one step per line. Kept to a handful; this is not a spec. */
  flow: string[];
  /** A walkthrough to watch. `youtube` is an id, not a URL. */
  youtube?: string;
  youtubeCredit?: string;
  /** What it is built with. Plain list, no prose. */
  tech: string[];
  plate: PlateName | null;
};

export const work: Work[] = [
  {
    no: "01",
    slug: "local-llm-studio",
    title: "Local LLM Studio",
    summary:
      "A local-first store agent: a fine-tuned Gemma calls six read-only store tools and streams grounded answers with product cards, all on one machine.",
    focus: ["Local inference", "QLoRA fine-tuning", "Store tools"],
    kind: "Local-first ecommerce support agent",
    year: "2026",
    repo: "https://github.com/gupta29470/local-llm-studio",
    outcome: "94.6% store-agent accuracy, against 83.8% for the tool-enabled Base",
    decision:
      "All MLX forward passes go through one process-wide lock. The gate admits five, queues ten, then answers 429, and each request is capped at 26,214 tokens. I chose an explicit refusal over the risk of exhausting unified memory.",
    evidence:
      "A 40-prompt fresh-chat benchmark scored the fine-tuned store agent at 94.6% (35/37), against 83.8% for the tool-enabled Base control. Runtime fixes cut failures from 8 to 2 of 37 without retraining; 10/10 integration checks and a 5-request concurrency soak passed.",
    limits: [
      "MLX requires Apple Silicon.",
      "The adapter predates the latest catalogue merge; accuracy on the merged catalogue has not been exhaustively benchmarked.",
      "Customer, order, payment and refund records are synthetic demo data; product images load from the DummyJSON CDN.",
    ],
    context:
      "An ecommerce support answer is only as good as the records behind it: the product, the order, the refund. Local LLM Studio runs that loop on one machine. A 4-bit Gemma 4 E4B, fine-tuned with a rank-8 QLoRA adapter on 5,000 SFT examples, calls six read-only store tools over SQLite. The UI streams the answer with its tool trace and product cards, and keeps a plain general-chat mode beside it so the adapter and the base model can be compared through the same shell.",
    flow: [
      "Ask. Store mode sends the question to the fine-tuned 4-bit Gemma 4 E4B; the general-chat mode sits beside it, and for evaluation the Base model gets the same tools as a control.",
      "Ground. The agent calls six read-only tools (search_products, get_product, get_order, list_orders, get_customer and list_refunds) across 594 products, 800 orders and 1,182 reviews, then streams the answer with its tool trace and product cards.",
      "Serve. MLX runs both variants locally in about 8.5 GB combined resident memory. Lazy loading defers the second model for a ~4.2 GB startup saving; a 26,214-token request budget, a bounded queue and serialized inference keep the server stable, with prefix-cache telemetry on top.",
    ],
    // Placeholder: there is no Local LLM Studio walkthrough recorded yet, so
    // this points at Codewalk's video for now.
    youtube: "WANW43ciXhY",
    youtubeCredit: "Codewalk walkthrough (placeholder)",
    tech: [
      "Python, FastAPI, MLX, PyTorch, PEFT/LoRA, SQLite",
      "Model: 4-bit Gemma 4 E4B, rank-8 QLoRA adapter fine-tuned on 5,000 SFT examples",
      "Six read-only store tools across 594 products, 800 orders and 1,182 reviews",
      "Streaming local UI: tool traces, product cards, TTFT, tok/s and prefix-cache telemetry",
      "MLX serving: lazy-loaded variant, 26,214-token request budget, bounded queue, serialized inference",
      "KV-cache reuse, prefix caching and prefill/decode measurement",
      "Evaluation: 40-prompt fresh-chat benchmark, 10/10 integration checks, 5-request concurrency soak",
    ],
    plate: "local-llm-studio",
  },
  {
    no: "02",
    slug: "codewalk",
    title: "Codewalk",
    summary: "Indexes a repository, answers questions with citations, and reviews diffs.",
    focus: ["Multi-agent review", "RAG-based chat", "Indexing"],
    kind: "Code intelligence platform",
    year: "2026",
    product: "https://www.codewalk.xyz/app",
    outcome: "18/18 RAG holdout queries correct, 15.5 s median response time",
    decision:
      "Review coverage is a first-class verdict: every batch reports how much of its diff it covered, so an incomplete review cannot look clean. Findings are grounded against the checked-out revision before they are stored.",
    evidence:
      "18/18 evaluated FastAPI RAG holdout queries were correct at a 15.5 s median response time. An 8/8-batch review of a 40-file Twenty PR produced revision-grounded findings.",
    limits: [
      "The evaluation is scoped to one pinned FastAPI codebase and one 40-file Twenty PR, not a cross-repository benchmark.",
      "Model quality depends on the provider key you bring.",
    ],
    context:
      "Reading an unfamiliar repository is slow, and reviewing a diff carefully is slower. Both jobs are mostly about finding the few facts that matter, and being able to point at where they came from. Codewalk indexes a repository once, answers questions about it with citations, and reviews changes against rules written down in a rubric pack.",
    flow: [
      "Indexing. The repository is cloned and parsed with tree-sitter into a symbol graph and parent and child chunks, embedded, then promoted into place with an atomic swap, so readers only ever open a finished index.",
      "Chat. A question is expanded into a few angles, gathered from the graph and the vectors through one shared gather, ranked in a single call, and answered from the best few with citations back to the file and symbol.",
      "Review. A diff is split into batches and a pool of review agents works them in parallel, each batch returning findings plus its own verdict on how much of that batch it covered. Findings are grounded against the checked-out revision before they are stored, then written back to the pull request.",
    ],
    youtube: "WANW43ciXhY",
    youtubeCredit: "Codewalk walkthrough",
    tech: [
      "Python, FastAPI, SQLAlchemy 2.0, Pydantic v2",
      "PostgreSQL 16 (state and version fences), Redis 7 (streams, locks, counters)",
      "tree-sitter parsing, 14 languages, parent and child chunks",
      "Retrieval: symbol walk over the code graph plus batched vector search in ChromaDB; the code graph is stored in DuckDB",
      "Models: bring your own key, 13 providers behind one gateway",
      "Evaluation: versioned suites, deterministic scorers, an LLM judge, variance derived thresholds",
      "Next.js and TypeScript front end, Docker, Prometheus and Grafana, Go edge gateway",
    ],
    plate: "codewalk",
  },
  {
    no: "03",
    slug: "voice-flow",
    title: "VoiceFlow",
    summary: "A phone agent that listens, answers out loud, and yields when interrupted.",
    focus: ["Real-time voice", "Streaming and barge-in"],
    kind: "Real-time voice agents",
    year: "2026",
    repo: "https://github.com/gupta29470/voice-flow",
    outcome: "4 configurable workflows, with barge-in and per-turn p95",
    decision:
      "Barge-in is part of the pipeline, not a feature. When the caller talks over the agent, the in-flight synthesis is cancelled and the buffered audio is stopped mid-sentence.",
    evidence:
      "Every turn records STT, LLM, TTS and end-to-end latency with average and p95, tagged by provider and model. Four configurable workflows run on the same pipeline, in EN, HI and Hinglish.",
    limits: [
      "Demo-scale concurrency: calls run as async pipelines in one process. Production would add Postgres, dial queues and horizontal media workers.",
    ],
    youtube: "WMqto41-tRw",
    youtubeCredit: "VoiceFlow demo",
    context:
      "Collections and inside-sales calls are a turn-taking problem before they are a language problem. A bot that is clever but talks over the person who called it is unusable. VoiceFlow places real phone calls and runs the whole loop, audio in, transcript, tool call, voice out, while staying interruptible at every step.",
    flow: [
      "The call connects through Twilio Media Streams, which sends 8 kHz audio to Deepgram for streaming speech to text. Endpointing on that transcript decides when the caller has finished a turn.",
      "The transcript goes to the model with function calling, which answers and writes structured results such as a promise to pay or a qualified lead rather than leaving them in a recording.",
      "The reply is synthesised one sentence at a time and played back down the same call. If the caller talks over the agent, the in-flight synthesis is cancelled and the buffered audio is stopped mid-sentence.",
    ],
    tech: [
      "Python, FastAPI, WebSockets",
      "Telephony: Twilio Media Streams, 8 kHz mu-law end to end",
      "Speech in: Deepgram streaming STT, endpointing for turn detection",
      "Reasoning: LLM with function calling",
      "Speech out: Cartesia and ElevenLabs, sentence-level streaming",
      "Storage: SQLite for workflow runs and captures",
      "Dashboard: Next.js with per-turn latency, average and p95, deployed on Render and Vercel",
    ],
    plate: "voice-flow",
  },
];

/**
 * Work that is not an AI system. The register lists it; a row expands for the
 * detail. Numbers here are the resume's own.
 */
export type ExperienceEntry = {
  org: string;
  role: string;
  period: string;
  where: string;
  summary: string;
  points: string[];
};

export const experience: ExperienceEntry[] = [
  {
    org: "ANKO GCC",
    role: "Mobile Engineer",
    period: "Oct 2024 to present",
    where: "Kmart and Target Australia",
    summary: "Retail app used by 3.74M people across Australia and New Zealand; metrics over 8 months.",
    points: [
      "Owned load-time and memory improvements: WebView memory 2GB to 400MB; token clear 2,000ms to 10ms; product-list first load 6 to 9s down to 131ms; logged-in product page 3,054ms to 231ms.",
      "Co-owned the Next-Gen Home Screen: co-designed the Contentful-driven architecture with shared BLoC patterns across 10+ modules, carrying 38.9M sessions with no major post-release defects.",
      "Owned Shoppable UGC (Tolstoy): SDK integration and vendor rollout across 17M events and 923K users; 24% purchase conversion among first-time users, shipped one month early.",
      "Connectivity and standards: replaced manual reconnect with screen-aware offline handling and auto-recovery, cutting reconnect time by 2 to 7s; ran BLoC and code-quality sessions for 10 to 12 engineers.",
    ],
  },
  {
    org: "Explorex Technologies",
    role: "Frontend Developer (Flutter)",
    period: "Oct 2023 to Jul 2024",
    where: "Digital Dining",
    summary: "Co-built the guest-facing dining product from nothing, live across 300+ restaurants in Bangalore.",
    points: [
      "Co-owned Digital Dining: built the home, menu, cart and pay-bill flows from zero; live at 300+ restaurants in Bangalore.",
    ],
  },
  {
    org: "Deciml",
    role: "Flutter Developer",
    period: "May 2023 to Aug 2023",
    where: "Consumer finance app",
    summary: "Moved editorial content out of app releases and into configuration.",
    points: [
      "Migrated FAQs and blogs to Firebase Remote Config so content shipped without an app-store review.",
      "Owned bug fixes, release cycles and product-copy updates.",
    ],
  },
  {
    org: "Threedots",
    role: "Product Engineer",
    period: "Sep 2021 to Mar 2023",
    where: "Social investing platform, 100K+ users",
    summary: "Four product surfaces on a social investing platform, plus the onboarding that introduced them.",
    points: [
      "Owned four product surfaces: Trade Feeds (50K users), Tag-Based Group Discovery (24K), In-App Rating (300K ratings) and the current-affairs feed (34K).",
      "Owned activation and speed: demo-gameplay onboarding with 63.5K interactions and a ~10% lift in new-user engagement; refactored Groups to BLoC, cutting load time by ~50%.",
    ],
  },
];

/**
 * Skills, set as a register rather than a wall of keywords.
 *
 * Deliberately short, and grouped by what the work is rather than by which tool
 * it was. The project write-ups name the specifics, so this is the index to them
 * and claims nothing the projects do not already support.
 */
export type Capacity = {
  no: string;
  name: string;
  body: string;
  /** Where the claim is proven. A statement without one does not belong here. */
  proof: string;
};

export const capacities: Capacity[] = [
  {
    no: "01",
    name: "Inference and fine-tuning",
    body: "Fine-tune a small model and serve it on one machine: a rank-8 QLoRA adapter, six read-only tools, both variants in about 8.5 GB, serialized inference behind a bounded queue.",
    proof: "Local LLM Studio",
  },
  {
    no: "02",
    name: "Retrieval and review agents",
    body: "The gather, rank and answer loop, with coverage from per-batch verdicts so an incomplete review cannot look clean.",
    proof: "Codewalk",
  },
  {
    no: "03",
    name: "Real-time voice",
    body: "A cascaded pipeline over a live call, with barge-in and per-turn p95, because the tail is what the caller feels.",
    proof: "VoiceFlow",
  },
  {
    no: "04",
    name: "Production instinct",
    body: "Five years shipping to real users: measure before optimising, assume the connection drops, and expect a bad network.",
    proof: "ANKO GCC · retail app, 3.74M users",
  },
];

/**
 * The vocabulary, in one place.
 *
 * The four statements above answer "what would you hand me"; this answers the
 * narrower "what is it built with", which a visitor should not have to open a
 * project sheet to find. It is the resume's "What I've worked with" block:
 * the same five groups, in the same order.
 */
export type Skill = {
  group: string;
  items: string;
};

export const skills: Skill[] = [
  {
    group: "LLM systems",
    items:
      "RAG, parent–child chunking, embeddings, tool calling, MCP, evals, LLM-as-judge, ChromaDB, DuckDB",
  },
  {
    group: "Models & inference",
    items:
      "PyTorch, PEFT/LoRA, QLoRA, Transformers, MLX, prefix caching, KV cache, TTFT, prefill/decode",
  },
  {
    group: "Real-time",
    items: "WebSockets, SSE, streaming, STT/TTS, endpointing, barge-in, per-stage latency",
  },
  {
    group: "Backend & tools",
    items:
      "Python, FastAPI, PostgreSQL, Redis, SQLite, Docker, CI/CD, tree-sitter",
  },
  {
    group: "Mobile & languages",
    items: "Flutter (BLoC), SwiftUI, Kotlin, Firebase · Python, Dart, SQL",
  },
];

/**
 * Deliberately not claimed anywhere on this site, and the reason each one was
 * left out. Kept here so the next editor does not helpfully restore them.
 *
 *  - "MCP server, 39 tools": no MCP server exists in codewalk-platform's
 *    app/modules/ and architecture.md does not mention MCP. Unverifiable here.
 *  - "tree-sitter, 15+ languages": parsing/parser.py registers 14.
 *  - "multi-provider layer, 7 providers": llm_gateway/providers.py lists 13.
 *  - The phone number on both resume files: excluded by request.
 *  - The two native iOS projects on the mobile resume: excluded by request.
 */
