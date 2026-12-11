/**
 * Products built by Cybaethrex.
 *
 * Every claim here comes from the product's own sales deck. Roadmap items are
 * marked as roadmap. No pricing, customer names or metrics are published;
 * add them only once they are confirmed for the website.
 */

export type Item = { name: string; body: string };

export type Pillar = {
  id: string;
  n: string;
  stage: string;
  name: string;
  promise: string;
  capabilities: Item[];
  roadmap?: string;
  outcome?: string;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  /** short line for cards and nav */
  tagline: string;
  description: string;
  href: string;
  /** the product's own app, opened by the "Open <Product>" button */
  appUrl: string;
  /** primary call to action */
  cta: { label: string; href: string; external?: boolean };
  /** what the card lists */
  points: string[];
};

/* ------------------------------------------------------------------ Aethrex */

export const AETHREX: Product = {
  id: "aethrex",
  name: "Aethrex",
  category: "Unified security & AI security platform",
  tagline: "See everything. Secure everything. Prove it.",
  description:
    "One platform across the full security lifecycle: exposure, application, detection, endpoint, cloud, AI and governance, for the team defending a modern, AI-driven enterprise.",
  href: "/products/aethrex",
  appUrl: "https://aethrex.cybaethrex.com/",
  cta: { label: "Request an Aethrex demo", href: "/contact" },
  points: [
    "Exposure management",
    "Application security",
    "Detection & response",
    "Endpoint & cloud",
    "AI security",
    "Governance & compliance",
  ],
};

export const AETHREX_PROBLEMS: Item[] = [
  {
    name: "Tool sprawl and cost",
    body: "Separate products for vulnerabilities, cloud, endpoint, AppSec and SIEM, each with its own console, licence and integration tax.",
  },
  {
    name: "Blind spots between tools",
    body: "Risk lives in the gaps. An exposed host with a known-exploited CVE on a crown-jewel path is nobody's single alert.",
  },
  {
    name: "Compliance is a fire drill",
    body: "Evidence is gathered by hand at audit time instead of being monitored continuously.",
  },
  {
    name: "AI outran security",
    body: "Teams adopt GenAI and agents faster than anyone can inventory, govern or test them.",
  },
];

export const AETHREX_STAGES: Item[] = [
  { name: "See", body: "Complete visibility of every asset, exposure and connector: internal, external and AI." },
  { name: "Assess", body: "Prioritise by real risk: exploitability, exposure and attack paths." },
  { name: "Protect", body: "Detect, respond and guard apps, endpoints, cloud and AI at runtime." },
  { name: "Govern", body: "Prove compliance continuously, with evidence and a full audit trail." },
];

export const AETHREX_PILLARS: Pillar[] = [
  {
    id: "exposure-management",
    n: "01",
    stage: "See & assess",
    name: "Exposure Management",
    promise: "Know every asset and exposure, then fix what an attacker would actually reach first.",
    capabilities: [
      { name: "Attack Surface Management", body: "Asset inventory, ownership and criticality correlated across sources." },
      { name: "External Attack Surface", body: "Outside-in discovery of internet-facing hosts and exposed services." },
      { name: "Vulnerability Management", body: "Findings prioritised with KEV and EPSS, not severity alone." },
      { name: "Network Scanner", body: "Authorised discovery and service fingerprinting across your ranges." },
      { name: "Attack Path Analysis", body: "How an exposed weakness could chain to a crown-jewel asset." },
    ],
    roadmap: "Deep security assessment and authorised penetration testing.",
  },
  {
    id: "application-security",
    n: "02",
    stage: "Protect the SDLC",
    name: "Application Security",
    promise: "Find and gate code, dependency, secret and runtime risk before release, and block what fails policy.",
    capabilities: [
      { name: "Application Scan", body: "SAST, SCA and secrets detection in one run." },
      { name: "SAST", body: "Static analysis of source code." },
      { name: "SCA + SBOM", body: "Dependency risk, with a CycloneDX SBOM." },
      { name: "Secrets", body: "Credentials found in code, and redacted." },
      { name: "DAST", body: "Active, scope-bound web testing." },
      { name: "IAST", body: "Interactive runtime findings." },
      { name: "RASP", body: "Inline blocking of SQL injection, XSS and other injection attacks." },
      { name: "Security Gate", body: "Pass, fail or block a release automatically against your compliance criteria." },
    ],
  },
  {
    id: "detection-response",
    n: "03",
    stage: "Detect & respond",
    name: "Detection & Response",
    promise: "Turn raw telemetry into prioritised, intelligence-enriched alerts your analysts can act on.",
    capabilities: [
      { name: "SIEM", body: "Security event logging and fast search across your environment." },
      { name: "Detection & Correlation", body: "Rule-based detections and alert correlation across signals." },
      { name: "Threat Intelligence", body: "IOC matching against your events, plus KEV and EPSS enrichment." },
    ],
    roadmap: "Incident response and SOAR orchestration, extending the same event and detection model into guided response.",
    outcome: "Faster mean time to detect, with alerts already enriched by exploit and threat context.",
  },
  {
    id: "endpoint-cloud",
    n: "04",
    stage: "Protect",
    name: "Endpoint & Cloud",
    promise: "Protect the two surfaces where most breaches land: devices and cloud accounts.",
    capabilities: [
      { name: "EDR / XDR", body: "Device inventory, detections and human-approved response actions. Contain a host without guesswork." },
      { name: "Cloud: CSPM / CIEM", body: "Connected cloud accounts and posture findings, with misconfigurations mapped to CIS controls." },
    ],
    outcome: "Fewer exploitable gaps on endpoints and in the cloud, with response that a human authorises.",
  },
  {
    id: "ai-security",
    n: "05",
    stage: "The differentiator",
    name: "AI Security",
    promise: "Securing the AI your organisation uses and builds, not just using AI to do security.",
    capabilities: [
      { name: "AI Inventory · AI-BOM", body: "Every GenAI app, agent, model and dataset in use." },
      { name: "Runtime Guardrails", body: "Inline prompt and response inspection and policy." },
      { name: "AI Red Teaming", body: "Adversarial tests for jailbreak and exfiltration." },
      { name: "AI Governance", body: "Posture against OWASP LLM Top 10, NIST AI RMF and the EU AI Act." },
      { name: "GenAI DLP", body: "Allow, block or redact by app, user and data type." },
      { name: "MCP Server Security", body: "Govern the connectors your agents can act through." },
      { name: "AI Security Bot", body: "Evidence-grounded investigation over your data." },
    ],
    outcome: "Seven modules, each separately licensed. Most incumbents secure the network and the endpoint; few secure the agent, the prompt and the connector.",
  },
  {
    id: "govern-prove",
    n: "06",
    stage: "Govern & prove",
    name: "Governance & Compliance",
    promise: "Enforce AI security policies, stay compliant, and demonstrate continuous risk reduction with auditable evidence.",
    capabilities: [
      { name: "Continuous control monitoring", body: "Posture is evaluated automatically from live signals, not a once-a-year questionnaire." },
      { name: "Evidence on tap", body: "Every control links to the finding, scan or event that proves it, exportable for auditors." },
      { name: "Configuration assessment", body: "Misconfigurations mapped straight to CIS, ISO and NIST controls." },
    ],
    outcome: "Shorten audits from a scramble to an export, and cover AI obligations most tools ignore.",
  },
];

export const AETHREX_FRAMEWORKS = {
  security: ["NIST CSF", "ISO/IEC 27001", "CIS Controls"],
  aiData: ["NIST AI RMF", "ISO/IEC 42001", "EU AI Act", "GDPR", "OWASP LLM Top 10"],
};

export const AETHREX_AI_COVERAGE = {
  environments: ["PaaS", "SaaS", "Homegrown custom apps", "Workstations"],
  outcomes: [
    { name: "Visibility", body: "End-to-end visibility into your AI ecosystem, including MCPs, models, agents and skills." },
    { name: "Risk", body: "Hidden AI risks, toxic combinations and attack paths, found before they can be exploited." },
    { name: "Runtime", body: "Continuous threat detection and rapid response across your AI workloads." },
  ] as Item[],
};

export const AETHREX_TRUST: Item[] = [
  { name: "Hard tenant isolation", body: "Row-level security enforced in the database, so one platform safely serves many teams or clients. MSSP-ready." },
  { name: "Deny-by-default access", body: "Granular, role-based permissions on every action, with SSO and MFA." },
  { name: "Full audit trail", body: "Every sensitive action and scan is logged with actor, target and time." },
  { name: "Authorised and non-destructive", body: "Scanning runs only in explicit scope, rate-limited, with no autonomous exploitation. AI answers are grounded in your evidence." },
];

export const AETHREX_VALUE: Item[] = [
  { name: "Consolidate tools", body: "Replace several point products with one platform: lower licensing, integration and training cost." },
  { name: "Act faster", body: "Risk ranked by real exploitability and attack paths means the right fix first, and lower MTTD and MTTR." },
  { name: "Close the AI gap", body: "Govern GenAI, agents and connectors before an incident: coverage most incumbents don't offer." },
  { name: "Stay audit-ready", body: "Continuous control monitoring and exportable evidence across security and AI frameworks." },
  { name: "One pane of glass", body: "Findings correlate across pillars, so leadership sees one picture of risk, not ten dashboards." },
  { name: "Grow at your pace", body: "Every module is separately licensed. Start where it hurts most, and expand." },
];

/* ---------------------------------------------------------------- MarkeTrex */

export const MARKETREX_URL = "https://marketrex.cybaethrex.com/";

export const MARKETREX: Product = {
  id: "marketrex",
  name: "MarkeTrex",
  category: "AI social media marketing",
  tagline: "AI marketing that stays under your control.",
  description:
    "An AI marketing agent that drafts your social posts and creatives. Your team approves every post before it publishes to Facebook, Instagram, TikTok and LinkedIn.",
  href: "/products/marketrex",
  appUrl: MARKETREX_URL,
  cta: { label: "Book a MarkeTrex demo", href: "/contact" },
  points: [
    "AI-drafted posts and creatives",
    "Nothing goes live without approval",
    "Facebook, Instagram, TikTok and LinkedIn",
    "Approve from your phone",
    "Multiple brands, each login sees only its own",
  ],
};

export const MARKETREX_CHANNELS = ["Facebook", "Instagram", "TikTok", "LinkedIn"];

export const MARKETREX_PROBLEMS: Item[] = [
  { name: "Too little capacity", body: "Teams need a steady stream of on-brand social content but lack the time and designers." },
  { name: "Too little oversight", body: "Fully automated tools feel risky because nobody checks a post before it goes live." },
];

export const MARKETREX_STEPS: Item[] = [
  { name: "Brand setup", body: "Set up each brand you manage." },
  { name: "AI drafts", body: "The agent drafts posts and creatives." },
  { name: "Approval", body: "The post waits in the portal or the phone app." },
  { name: "Publish", body: "One tap publishes it." },
];

export const MARKETREX_FEATURES: Item[] = [
  { name: "Human in the loop", body: "Nothing goes live without approval. Your team has the final say on every post." },
  { name: "AI creatives", body: "The AI generates ready-to-review images for your brands, on enterprise-grade infrastructure. No designer needed." },
  { name: "Reviewed with the post", body: "Creatives go through the same approval as the copy." },
  { name: "One portal", body: "Sign in with your work email and password to see your brands and the posts waiting for approval." },
  { name: "Approve on the go", body: "Install the portal on your phone, get a push notification when a post needs approval, and approve it in one tap." },
  { name: "Multiple brands and teams", body: "Each customer login only sees its own brands, so agencies and multi-brand businesses can run everything in one platform." },
];

export const MARKETREX_AUDIENCES: Item[] = [
  { name: "SMBs", body: "On-brand posts without needing more time or designers." },
  { name: "Agencies", body: "Several clients' brands, with approval on every post." },
  { name: "Franchise and multi-location brands", body: "On-brand content that's checked before it goes live." },
];

/* -------------------------------------------------------------- Tradaethrex */

/**
 * Tradaethrex. Everything below is taken from what the app itself states on
 * its sign-in page: AI research with rule-based risk control, paper trading
 * only, delayed sample prices, human approval of AI research, every order
 * risk-checked and logged, not financial advice. Nothing else is claimed.
 *
 * TODO(product owner): confirm the audience, markets and instruments covered,
 * availability (invite-only or open), and any capabilities beyond the above
 * before adding them here. No clients, results or performance figures are
 * published, and none should be added for a paper-trading research tool.
 */
export const TRADAETHREX_URL = "https://tradaethrex.cybaethrex.com/";

export const TRADAETHREX: Product = {
  id: "tradaethrex",
  name: "Tradaethrex",
  category: "AI trading research · paper trading",
  tagline: "AI research, with rule-based risk control.",
  description:
    "A research prototype for AI-assisted trading research. Ideas are checked against rule-based risk controls and need human approval, and every order is paper trading only: no real orders are placed. Not financial advice.",
  href: "/products/tradaethrex",
  appUrl: TRADAETHREX_URL,
  cta: { label: "Ask about Tradaethrex", href: "/contact" },
  points: [
    "AI research, approved by a human",
    "Rule-based risk control on every order",
    "Paper trading only, no real orders",
    "Every order risk-checked and logged",
    "Not financial advice",
  ],
};

export const TRADAETHREX_PRINCIPLES: Item[] = [
  {
    name: "AI proposes, a human decides",
    body: "AI research is a suggestion. It needs human approval before anything acts on it.",
  },
  {
    name: "Rules before orders",
    body: "Every order passes rule-based risk checks first, and every order is logged.",
  },
  {
    name: "Paper trading only",
    body: "Orders are simulated. No real orders are recorded and no money is at risk.",
  },
  {
    name: "Research, not advice",
    body: "Tradaethrex is a research prototype. Nothing it shows is financial advice.",
  },
];

export const TRADAETHREX_FACTS: Item[] = [
  { name: "Market hours at a glance", body: "Local time and open or closed status for London, New York, Frankfurt, Tokyo, Hong Kong and Mumbai." },
  { name: "Delayed sample prices", body: "Prices shown in the app are delayed sample data." },
  { name: "Secure sign-in", body: "Sign-in asks for a username, a password and a 6-digit authenticator code." },
  { name: "Read-only demo", body: "A read-only demo is offered on the sign-in page." },
];

export const PRODUCTS: Product[] = [AETHREX, MARKETREX, TRADAETHREX];
