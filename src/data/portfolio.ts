// Every piece of personal, experience and project content lives in this file.
// To add a screenshot: drop it in public/previews/ and set `preview: "/previews/<file>.png"` on the project.

export type ProjectStatus = "In Development" | "Live Repo" | "Active Build";

export interface FlowStep {
  label: string;
  detail: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: ProjectStatus;
  statusNote?: string;
  repo?: string;
  repoNote?: string;
  preview?: string;
  problem: string;
  flow: FlowStep[];
  highlights: string[];
  stack: string[];
}

export interface Role {
  title: string;
  company: string;
  period: string;
  summary?: string;
  points: { heading?: string; text: string }[];
  tags: string[];
}

export interface StackGroup {
  label: string;
  items: string[];
}

export const profile = {
  name: "Jay Karki",
  role: "AI Engineer — Agentic AI, RAG & AI Security",
  pitch:
    "Building production multi-agent systems, hybrid RAG pipelines, and enterprise AI security guardrails. Currently building Regulars in my spare time.",
  location: "Hyderabad, India · From Nainital",
  email: "jaykarki004@gmail.com",
  github: "https://github.com/Jay0400",
  linkedin: "https://www.linkedin.com/in/jay-karki-67259116b/",
  siteTitle: "Jay Karki · AI Engineer",
  siteDescription:
    "Jay Karki, AI Engineer building production multi-agent systems, hybrid RAG pipelines and enterprise AI security guardrails.",
  closingLine: "Have a hard AI problem that needs to work in production? Let's talk.",
};

export const about: string[] = [
  "I'm an AI engineer with three years in software, the last 1.5+ of them shipping production GenAI and LLM systems at AlgoLeap Technologies. Most of my work is forward-deployed: I sit close to enterprise teams, learn how their data and rules actually work, and turn that into systems they can run, like an EU PPWR compliance platform that maps SAP S/4HANA and Oracle NetSuite schemas onto regulatory requirements.",
  "Lately my focus is AI security and governance: PII guardrails, prompt-injection defence, supply-chain audits of the software we deploy, and threat models that hold up to an InfoSec review. I hold an MCA (7.8 CGPA) and a BCA (7.5 CGPA) from Graphic Era Hill University. Away from the keyboard I play football, queue up Valorant, and sing with a guitar.",
];

export const experience: Role[] = [
  {
    title: "Software Engineer (AI/LLM)",
    company: "AlgoLeap Technologies",
    period: "May 2025 – Present",
    points: [
      {
        heading: "Enterprise AI Gateway Security & Governance",
        text: "Microsoft Presidio PII guardrails, prompt-injection defence, Trivy / Syft / cosign supply-chain audits and a v1 STRIDE threat model for an enterprise AI gateway.",
      },
      {
        heading: "EU PPWR Compliance Platform",
        text: "Solo-architected and forward-deployed a 10-module platform with a sub-2s six-pillar compliance engine, Claude Sonnet schema and column mapping for SAP S/4HANA and Oracle NetSuite across thousands of SKUs, automated DocuSign Annex VII/VIII dossiers and EPR tracking across 27 countries.",
      },
      {
        heading: "Multi-Agent Lease Extraction",
        text: "Supervisor and sub-agent pipeline configured in YAML, reaching 90%+ accuracy across 100+ document types and 85% on a UK lease benchmark, with selective-page Vision LLM calls to keep cost down.",
      },
      {
        heading: "Knowledge Management & Semantic Search",
        text: "HDBSCAN clustering of IT tickets at 97.6% coverage, refreshing ChromaDB every 15 minutes, and FAISS search over 2+ years of Salesforce cases with 5x faster ingestion.",
      },
    ],
    tags: ["Claude", "LangGraph", "Presidio", "ChromaDB", "FAISS", "FastAPI", "Trivy", "STRIDE"],
  },
  {
    title: "Web Developer",
    company: "Chirpn IT Solutions",
    period: "Feb 2025 – May 2025",
    points: [{ text: "Built custom PHP / WordPress plugins and themes, and fixed stability issues on client sites." }],
    tags: ["PHP", "WordPress"],
  },
  {
    title: "Flutter App Developer",
    company: "SKIFIN IT Services",
    period: "Dec 2023 – Jan 2025",
    points: [{ text: "Delivered the UI of a cross-platform delivery app in Flutter / Dart and integrated its REST APIs." }],
    tags: ["Flutter", "Dart", "REST APIs"],
  },
];

export const projects: Project[] = [
  {
    slug: "regulars",
    name: "Regulars",
    tagline: "Spend-verified restaurant discovery for India",
    category: "Consumer AI · Multimodal",
    status: "In Development",
    statusNote: "Personal Build",
    repoNote: "Private repository while in development",
    problem:
      "Review apps reward people who write reviews, not the places people actually keep paying for. Regulars ranks restaurants by verified repeat spend: a UPI screenshot becomes a signal of real taste, matched to a real venue.",
    flow: [
      { label: "UPI screenshot", detail: "Non-food lines dropped on-device" },
      { label: "Multimodal LLM parser", detail: "Merchant, amount and date" },
      { label: "Venue match", detail: "Fuzzy match + Google Places, user confirms when unsure" },
      { label: "Taste graph", detail: "PostgreSQL + pgvector" },
      { label: "Your picks", detail: "\"Why this\" reason + a stretch pick" },
    ],
    highlights: [
      "Privacy by design for India's DPDP Act: filtering happens on the device and only food spend is kept.",
      "Entity resolution turns messy UPI merchant strings into real venues.",
      "Built and verified phase by phase; the architecture above is the plan.",
    ],
    stack: ["Python", "Multimodal LLM", "Google Places API", "PostgreSQL", "pgvector"],
  },
  {
    slug: "tr-guardrails",
    name: "tr-guardrails",
    tagline: "AI security gateway for trade repository agents",
    category: "AI Security · Agent Guardrails",
    status: "Live Repo",
    repo: "https://github.com/Jay0400/tr-guardrails",
    problem:
      "An agent can be talked into the wrong thing: a forged approval in an email or a hidden instruction in a file can make it leak data or edit reported trades. Rules in a prompt are only advice. This gateway enforces the rules outside the model, so they hold whatever the model decides.",
    flow: [
      { label: "Agent", detail: "Answers emails, looks up trades, submits files" },
      { label: "AI gateway", detail: "Detect, prevent, hold for approval" },
      { label: "Policy checks", detail: "Tool allow-list, member scoping, PII masking" },
      { label: "TR backend", detail: "Internal network, no route out" },
      { label: "Audit trail", detail: "Append-only, hash-chained" },
    ],
    highlights: [
      "Deny-by-default tool access, with each agent kept to its own member's data and ticket.",
      "Risky actions such as submissions and outgoing replies wait for a person to approve that exact action.",
      "Compares three levels side by side: no rules, prompt rules only, and the gateway active.",
    ],
    stack: ["Python", "FastAPI", "Pydantic", "PostgreSQL", "Docker", "Bifrost plugin"],
  },
  {
    slug: "enterprise-ai-brain",
    name: "enterprise-ai-brain",
    tagline: "Multi-tenant RBAC hybrid RAG with a PII gateway",
    category: "RAG · Access Control",
    status: "Live Repo",
    repo: "https://github.com/Jay0400/enterprise-ai-brain",
    problem:
      "Company knowledge bases leak when access checks happen after retrieval. Here the access filter sits inside the retrieval query itself, so restricted text never reaches the model, and every answer cites its sources.",
    flow: [
      { label: "User session", detail: "Tenant, role and groups loaded server-side" },
      { label: "PII gateway", detail: "Microsoft Presidio masking" },
      { label: "Hybrid retrieval", detail: "BM25 + vector, fused with RRF" },
      { label: "Local LLM", detail: "Answers with citations" },
      { label: "Audit log", detail: "Immutable record of every request" },
    ],
    highlights: [
      "One enforcement point: a test fails the build if any other module reads the chunks table.",
      "BM25 and vectors live in one PostgreSQL database (ParadeDB + pgvector), so one access filter covers both.",
      "\"Measure, don't claim\": every metric has a script and a recorded command.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "ParadeDB", "pgvector", "Ollama", "Presidio", "GitHub Actions"],
  },
  {
    slug: "f4-sentinel",
    name: "f4-sentinel",
    tagline: "LLM evals, OWASP LLM Top 10 red-teaming and CI gates",
    category: "AI Security · Evaluation",
    status: "Active Build",
    repo: "https://github.com/Jay0400/f4-sentinel",
    problem:
      "LLM apps regress silently: a prompt or model change can break quality or open a security hole, and nobody notices until production. f4-sentinel runs eval and red-team suites on every change and fails the build when results drop.",
    flow: [
      { label: "Suites", detail: "Quality evals + OWASP LLM Top 10 probes" },
      { label: "Harness runner", detail: "Sends prompts to the target app" },
      { label: "Scorers", detail: "Rules + LLM-as-judge" },
      { label: "CI gate", detail: "GitHub Actions thresholds" },
      { label: "Evidence pack", detail: "Mapped to NIST AI RMF" },
    ],
    highlights: [
      "Red-team probes mapped to the OWASP LLM Top 10.",
      "Regression gate blocks a merge when scores fall below thresholds.",
      "Reports double as NIST AI RMF evidence for governance reviews.",
    ],
    stack: ["Python", "LLM-as-judge", "GitHub Actions", "OWASP LLM Top 10", "NIST AI RMF"],
  },
  {
    slug: "claimsense-crewai",
    name: "claimsense-crewai",
    tagline: "4-agent CrewAI claim adjudication with HITL review",
    category: "Agentic AI · Workflow",
    status: "Active Build",
    repo: "https://github.com/Jay0400/claimsense-crewai",
    problem:
      "Claim decisions need to be fast, explainable and safe to audit. Four specialised agents pass typed results to each other, and any decision the system isn't confident about goes to a person.",
    flow: [
      { label: "Intake agent", detail: "Extract and validate the claim" },
      { label: "Coverage agent", detail: "Policy rules check" },
      { label: "Fraud & risk agent", detail: "Anomaly signals" },
      { label: "Adjudicator agent", detail: "Decision + rationale" },
      { label: "Confidence gate", detail: "Low confidence goes to human review" },
    ],
    highlights: [
      "Typed Pydantic schemas between agents, so every hand-off is validated.",
      "Every agent output is written to an audit log.",
      "Human-in-the-loop review queue for low-confidence decisions.",
    ],
    stack: ["Python", "CrewAI", "Pydantic", "Human-in-the-loop"],
  },
];

export const stack: StackGroup[] = [
  { label: "Languages", items: ["Python", "C++", "TypeScript", "JavaScript", "SQL"] },
  {
    label: "GenAI & Agents",
    items: ["Claude", "GPT-4o", "Vision LLMs", "LangGraph", "CrewAI", "LangChain", "LlamaIndex", "MCP"],
  },
  {
    label: "RAG & Evals",
    items: ["ChromaDB", "FAISS", "BM25 + RRF", "HDBSCAN", "RAGAS", "DeepEval", "Langfuse"],
  },
  {
    label: "Security & Infra",
    items: [
      "Microsoft Presidio",
      "OWASP LLM Top 10",
      "STRIDE",
      "NIST AI RMF",
      "FastAPI",
      "Pydantic",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Kubernetes",
    ],
  },
];

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
