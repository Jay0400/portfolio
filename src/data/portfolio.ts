// Every piece of personal, experience and project content lives in this file.
// To add a screenshot: drop it in public/previews/ and set `preview: "/previews/<file>.png"` on a case study.

export type ProjectStatus = "In Development" | "Live Repo" | "Active Build";

export interface FlowStep {
  label: string;
  detail: string;
}

export interface Metric {
  value: string;
  label: string;
}

// Shared shape for anything that opens in the case-study drawer.
export interface CaseStudy {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  repo?: string;
  repoNote?: string;
  preview?: string;
  problem: string;
  flow: FlowStep[];
  results?: Metric[];
  highlights: string[];
  stack: string[];
}

export interface Project extends CaseStudy {
  status: ProjectStatus;
  statusNote?: string;
}

export interface RolePoint {
  heading?: string;
  text: string;
  caseStudy?: CaseStudy;
}

export interface Role {
  title: string;
  company: string;
  period: string;
  points: RolePoint[];
  tags: string[];
}

export interface Capability {
  title: string;
  icon: "agents" | "search" | "shield" | "enterprise";
  description: string;
  tools: string[];
}

export interface Hobby {
  title: string;
  icon: "football" | "valorant" | "singing" | "guitar";
  description: string;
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
  "I'm an AI engineer from Nainital, now based in Hyderabad, with three years in software. I started out building apps and websites, a cross-platform Flutter delivery app and custom WordPress plugins, and that habit of shipping things people actually use came with me into AI. For the last 1.5+ years I've built production GenAI and LLM systems at AlgoLeap Technologies.",
  "Most of my work is forward-deployed. I sit close to enterprise teams, learn how their data and rules really work, and connect AI to the systems they already run: SAP S/4HANA, Oracle NetSuite, Salesforce and DocuSign. I care about proof over promises, so I measure what I build with accuracy benchmarks, coverage numbers and tests that show a control actually works.",
  "Lately my focus is AI security and governance: PII guardrails, prompt-injection defence, supply-chain audits of the software we deploy, and threat models that hold up to an InfoSec review. I hold an MCA (7.8 CGPA) and a BCA (7.5 CGPA) from Graphic Era Hill University. Outside work I'm building Regulars, my own take on restaurant discovery for India.",
];

export const capabilities: Capability[] = [
  {
    title: "Agentic AI systems",
    icon: "agents",
    description:
      "Multi-agent pipelines that split hard work across specialised agents, with typed hand-offs, confidence gates and a person in the loop where it matters.",
    tools: ["LangGraph", "CrewAI", "MCP", "Pydantic", "Vision LLMs"],
  },
  {
    title: "RAG & semantic search",
    icon: "search",
    description:
      "Retrieval that finds the right source and cites it: hybrid BM25 + vector search, clustering of messy text, and evaluation to prove it works.",
    tools: ["ChromaDB", "FAISS", "pgvector", "HDBSCAN", "RAGAS"],
  },
  {
    title: "AI security & governance",
    icon: "shield",
    description:
      "Guardrails and evidence for AI that has to pass an InfoSec review: PII masking, prompt-injection defence, supply-chain audits and threat models.",
    tools: ["Presidio", "Trivy", "Syft", "cosign", "STRIDE", "OWASP LLM Top 10"],
  },
  {
    title: "Enterprise delivery",
    icon: "enterprise",
    description:
      "Forward-deployed engineering: connecting AI to ERPs and business systems, and shipping it as tested, containerised services.",
    tools: ["SAP S/4HANA", "Oracle NetSuite", "Salesforce", "DocuSign", "FastAPI", "Docker"],
  },
];

const gatewayCase: CaseStudy = {
  slug: "ai-gateway-security",
  name: "Enterprise AI Gateway Security",
  tagline: "Security and governance for an enterprise AI gateway",
  category: "AlgoLeap · AI Security",
  repoNote: "Client work: code and evidence are confidential",
  problem:
    "A regulated enterprise wanted every AI request to pass through one gateway, and its InfoSec team needed proof, not promises, that each security control on that path works. My role was to test each stage, show the evidence, and say plainly where a control falls short.",
  flow: [
    { label: "Identify", detail: "Who is calling, through keys scoped to each team" },
    { label: "Authorise", detail: "Which models, budgets and rate limits apply" },
    { label: "Inspect input", detail: "PII masking and prompt-injection checks" },
    { label: "Route", detail: "Only to approved models" },
    { label: "Inspect output", detail: "PII and policy checks on the reply" },
    { label: "Record", detail: "Audit log of every request" },
  ],
  highlights: [
    "Input and output PII guardrails with Microsoft Presidio plus custom regex recognisers.",
    "Supply-chain audit of the container images and Helm chart: Trivy vulnerability and secret scans, Syft SBOMs and cosign signature checks, triaged into a findings register and a clearance decision.",
    "A v1 STRIDE threat model with each threat traced to a test and its evidence.",
    "Access control, key management, rate limits, budgets, the kill switch and audit logging each proven with a recorded test.",
  ],
  stack: ["Microsoft Presidio", "Trivy", "Syft", "cosign", "Helm", "Docker", "STRIDE", "OWASP LLM Top 10"],
};

const ppwrCase: CaseStudy = {
  slug: "eu-ppwr-platform",
  name: "EU PPWR Compliance Platform",
  tagline: "Packaging compliance for EU Regulation 2025/40",
  category: "AlgoLeap · Forward-deployed",
  repoNote: "Client work: code is confidential",
  problem:
    "The EU Packaging and Packaging Waste Regulation (2025/40) makes producers prove, product by product, that their packaging complies. The data needed lives across ERPs in different shapes, and mapping it by hand across thousands of SKUs does not scale.",
  flow: [
    { label: "ERP data in", detail: "SAP S/4HANA (IDoc) and Oracle NetSuite (REST)" },
    { label: "LLM schema mapping", detail: "Claude Sonnet maps ERP columns to the compliance model" },
    { label: "Rules engine", detail: "Six compliance pillars evaluated in under 2 seconds" },
    { label: "Dossiers", detail: "Annex VII / VIII documents signed through DocuSign" },
    { label: "EPR tracking", detail: "Producer responsibility across 27 countries" },
  ],
  results: [
    { value: "<2s", label: "Six-pillar compliance check" },
    { value: "10", label: "Platform modules" },
    { value: "27", label: "Countries tracked for EPR" },
  ],
  highlights: [
    "Solo-architected the platform and forward-deployed it with the client's team.",
    "LLM-driven schema and column mapping replaced manual mapping across thousands of SKUs.",
    "Signed compliance dossiers are generated automatically instead of assembled by hand.",
  ],
  stack: ["Python", "Claude Sonnet", "SAP S/4HANA", "Oracle NetSuite", "DocuSign", "FastAPI"],
};

const leaseCase: CaseStudy = {
  slug: "lease-extraction",
  name: "Multi-Agent Lease Extraction",
  tagline: "Structured data from 100+ kinds of lease document",
  category: "AlgoLeap · Agentic AI",
  repoNote: "Client work: code is confidential",
  problem:
    "Leases arrive in more than a hundred layouts, and abstracting the key terms by hand is slow and error-prone. One big prompt could not cope with that variety, so the work is split across specialised agents.",
  flow: [
    { label: "Lease document", detail: "Any of 100+ document types" },
    { label: "Supervisor agent", detail: "Plans the extraction and delegates" },
    { label: "Sub-agents", detail: "Specialised extractors, configured in YAML" },
    { label: "Selective-page Vision LLM", detail: "Used only on the pages that need it" },
    { label: "Structured output", detail: "Validated lease fields" },
  ],
  results: [
    { value: "90%+", label: "Accuracy across document types" },
    { value: "100+", label: "Document types handled" },
    { value: "85%", label: "On a UK lease benchmark" },
  ],
  highlights: [
    "Supervisor and sub-agent design configured in YAML, so new document types are added without rewriting code.",
    "The Vision LLM runs on selected pages only, which keeps cost and latency down.",
  ],
  stack: ["Python", "LangGraph", "Vision LLMs", "Pydantic", "YAML"],
};

const knowledgeCase: CaseStudy = {
  slug: "knowledge-search",
  name: "Knowledge Management & Semantic Search",
  tagline: "Making years of support history searchable",
  category: "AlgoLeap · RAG & Search",
  repoNote: "Client work: code is confidential",
  problem:
    "Support teams kept solving the same problems again because years of tickets and cases could not be searched by meaning. The goal was to group similar issues automatically and let people find past answers in seconds.",
  flow: [
    { label: "Tickets and cases", detail: "IT tickets and 2+ years of Salesforce cases" },
    { label: "Embeddings", detail: "Text turned into vectors" },
    { label: "HDBSCAN clustering", detail: "Similar issues grouped automatically" },
    { label: "Vector stores", detail: "ChromaDB refreshed every 15 minutes, FAISS index" },
    { label: "Semantic search", detail: "Find past answers by meaning" },
  ],
  results: [
    { value: "97.6%", label: "Ticket cluster coverage" },
    { value: "15 min", label: "ChromaDB refresh cycle" },
    { value: "5x", label: "Faster ingestion" },
  ],
  highlights: [
    "HDBSCAN clustering places 97.6% of IT tickets into meaningful groups.",
    "Ingestion scaled 5x for FAISS search over 2+ years of Salesforce cases.",
  ],
  stack: ["Python", "HDBSCAN", "ChromaDB", "FAISS", "Salesforce"],
};

export const experience: Role[] = [
  {
    title: "Software Engineer (AI/LLM)",
    company: "AlgoLeap Technologies",
    period: "May 2025 – Present",
    points: [
      {
        heading: "Enterprise AI Gateway Security & Governance",
        text: "Presidio PII guardrails, prompt-injection defence, Trivy / Syft / cosign supply-chain audits and a v1 STRIDE threat model for an enterprise AI gateway.",
        caseStudy: gatewayCase,
      },
      {
        heading: "EU PPWR Compliance Platform",
        text: "Solo-architected and forward-deployed a 10-module platform with a sub-2s six-pillar engine, Claude Sonnet schema mapping for SAP S/4HANA and Oracle NetSuite, DocuSign Annex VII/VIII dossiers and 27-country EPR tracking.",
        caseStudy: ppwrCase,
      },
      {
        heading: "Multi-Agent Lease Extraction",
        text: "Supervisor and sub-agent pipeline in YAML reaching 90%+ accuracy across 100+ document types and 85% on a UK lease benchmark, with selective-page Vision LLM calls.",
        caseStudy: leaseCase,
      },
      {
        heading: "Knowledge Management & Semantic Search",
        text: "HDBSCAN ticket clustering at 97.6% coverage refreshing ChromaDB every 15 minutes, and FAISS search over 2+ years of Salesforce cases with 5x faster ingestion.",
        caseStudy: knowledgeCase,
      },
    ],
    tags: ["Claude", "LangGraph", "Presidio", "ChromaDB", "FAISS", "FastAPI", "Trivy", "STRIDE"],
  },
  {
    title: "Web Developer",
    company: "Chirpn IT Solutions",
    period: "Feb 2025 – May 2025",
    points: [{ text: "Built custom PHP / WordPress plugins and themes, and fixed stability issues on client sites." }],
    tags: ["PHP", "WordPress", "JavaScript"],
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
  { label: "Languages", items: ["Python", "C++", "TypeScript", "JavaScript", "SQL", "Dart", "PHP"] },
  {
    label: "GenAI & Agents",
    items: ["Claude", "GPT-4o", "Vision LLMs", "LangGraph", "CrewAI", "LangChain", "LlamaIndex", "MCP", "Ollama"],
  },
  {
    label: "RAG & Evals",
    items: ["ChromaDB", "FAISS", "pgvector", "BM25 + RRF", "HDBSCAN", "RAGAS", "DeepEval", "Langfuse"],
  },
  {
    label: "AI Security & Governance",
    items: [
      "Microsoft Presidio",
      "Prompt-injection defence",
      "OWASP LLM Top 10",
      "STRIDE",
      "NIST AI RMF",
      "Trivy",
      "Syft (SBOMs)",
      "cosign",
    ],
  },
  { label: "Backend & Data", items: ["FastAPI", "Pydantic", "PostgreSQL", "Redis", "REST APIs"] },
  {
    label: "DevOps & Tooling",
    items: ["Docker", "Docker Compose", "Kubernetes", "Helm", "GitHub Actions", "Linux", "Git"],
  },
  {
    label: "Enterprise Integrations",
    items: ["SAP S/4HANA (IDoc)", "Oracle NetSuite (REST)", "Salesforce", "DocuSign", "Google Places API"],
  },
  { label: "App & Web", items: ["React", "Flutter", "WordPress", "REST API integration"] },
];

export const hobbies: Hobby[] = [
  {
    title: "Football",
    icon: "football",
    description: "On the pitch whenever I can get a game together. Teamwork and quick decisions carry straight over to work.",
  },
  {
    title: "Valorant",
    icon: "valorant",
    description: "Ranked lobbies with friends. Good comms, clear calls and staying calm in clutch rounds.",
  },
  {
    title: "Singing",
    icon: "singing",
    description: "Singing is how I switch off after a long build day.",
  },
  {
    title: "Guitar",
    icon: "guitar",
    description: "Acoustic guitar, usually with a song to sing along to.",
  },
];

export const sections = [
  { id: "about", label: "About" },
  { id: "capabilities", label: "What I do" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "hobbies", label: "Off the keyboard" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
