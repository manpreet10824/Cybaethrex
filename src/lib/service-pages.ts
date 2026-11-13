/**
 * Dedicated pages for the services people search for by name. The /services
 * page remains the full catalogue; these go deeper on the most important
 * offerings and each one is reached from its category on /services.
 *
 * Content is drawn from what the site already says (services.ts, content.ts,
 * site.ts and the insights). No client names, statistics, prices, timelines
 * or certifications are stated that the site does not already state.
 *
 * Every page here is added to the sitemap, the site search and /services
 * automatically. `updated` (YYYY-MM-DD) is the sitemap lastmod: bump it when
 * the copy of a page changes.
 *
 * TODO(human) for every page: add typical duration and engagement size once
 * there is a standard answer, add a short anonymised example of the work if
 * one can be published, and confirm the FAQ answers match how engagements
 * are actually sold.
 */

export type ServicePage = {
  slug: string;
  /** short name for links, breadcrumbs and search */
  name: string;
  /** /services category this page belongs to (anchor id on /services) */
  category: string;
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  /** the highlighted end of the H1 */
  headlineAccent: string;
  lede: string;
  meta: { label: string; value: string }[];
  whatItIs: string[];
  whoFor: string[];
  whatWeDo: { title: string; body: string }[];
  deliverables: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  /** insight slugs from site.ts */
  insights: string[];
  /** other service-page slugs */
  related: string[];
  updated: string;
};

export const SERVICE_PAGES: ServicePage[] = [
  /* ------------------------------------------------ AI security assessment */
  {
    slug: "ai-security-assessment",
    name: "AI Security Assessment",
    category: "ai-security",
    title: "AI Security Assessment · LLM, RAG & Agent Security · Cybaethrex",
    description:
      "An AI security assessment of your LLM applications, RAG pipelines, agents and tools, mapped to OWASP LLM Top 10, NIST AI RMF and ISO/IEC 42001.",
    eyebrow: "AI & LLM Security",
    headline: "AI security assessment,",
    headlineAccent: "of the whole architecture.",
    lede: "We assess AI as an architecture rather than a model: prompts, retrieval, agents, tools and the enterprise data sitting at the end of the chain. You get findings written as attack paths, with the controls that close them.",
    meta: [
      { label: "Practice", value: "AI & LLM Security" },
      { label: "Scope", value: "LLM, RAG, agents, MCP" },
      { label: "Frameworks", value: "OWASP LLM · NIST AI RMF" },
      { label: "Delivery", value: "Senior, direct" },
    ],
    whatItIs: [
      "An AI security assessment establishes how your AI systems can be misused, what they can reach when they are, and which controls would stop it. It covers the model, but most of the work sits around it: the application, the retrieval pipeline, the tools an agent can call, and the data inside the blast radius.",
      "Compromise rarely requires touching the model at all. A document lands in the retrieval corpus carrying instructions, the agent reads it as content and acts on it as direction, and calls a tool it was legitimately granted. The assessment is built to find those chains before someone else does.",
    ],
    whoFor: [
      "Teams shipping LLM features, copilots or chat assistants to customers or staff",
      "Organisations running RAG over internal documents or customer data",
      "Anyone deploying AI agents with tool access, MCP servers or plugins",
      "Risk, security and compliance leads who must evidence control of AI to a board, customer or auditor",
    ],
    whatWeDo: [
      {
        title: "Map the AI architecture",
        body: "Inventory models, prompts, retrieval sources, tools, agents and connectors, and the trust boundaries between them, as they actually run rather than as the diagram claims.",
      },
      {
        title: "Test prompt and indirect injection",
        body: "Direct and indirect prompt injection, jailbreaks and instruction smuggling through documents, web content and tool output.",
      },
      {
        title: "Assess RAG and data boundaries",
        body: "What can reach the retrieval layer, whether retrieved content carries provenance, and which data an attacker could pull back out through the model.",
      },
      {
        title: "Review agent and tool permissions",
        body: "What the agent can invoke without a human, what scope each tool or MCP server inherited, and where high-impact actions need approval.",
      },
      {
        title: "Check governance and evidence",
        body: "Whether the organisation can show control of the system: ownership, risk assessment, monitoring and the records an auditor or customer will ask for.",
      },
    ],
    deliverables: [
      {
        title: "Executive summary",
        body: "What the AI system exposes, in business terms, and the small number of decisions leadership needs to make.",
      },
      {
        title: "Attack-path findings",
        body: "Each finding written as a chain: entry point, pivot, consequence, with evidence and reproduction steps.",
      },
      {
        title: "Prioritised remediation plan",
        body: "Architectural controls first (scoped tool permissions, provenance on retrieved content, human approval on high-impact actions), ranked by risk reduced.",
      },
      {
        title: "Framework mapping",
        body: "Findings mapped to OWASP LLM Top 10, NIST AI RMF, ISO/IEC 42001 or the EU AI Act, whichever your stakeholders ask about.",
      },
      {
        title: "Retest and evidence pack",
        body: "Verification that fixes hold, documented for customers and auditors.",
      },
    ],
    faqs: [
      {
        q: "How is an AI security assessment different from a normal penetration test?",
        a: "An AI system fails differently. We test the architecture: prompt handling, retrieval pipelines, agent tool permissions, MCP trust boundaries and the data those components can reach, alongside the governance question of whether the organisation can evidence control of it.",
      },
      {
        q: "Do you need access to the model itself?",
        a: "Usually not. Most of the risk sits in the application, retrieval, tools and data around the model, and that is where most of the testing happens. We agree the access needed during scoping.",
      },
      {
        q: "Which frameworks do you map findings to?",
        a: "OWASP LLM Top 10, NIST AI RMF, ISO/IEC 42001 and the EU AI Act, whichever your auditors, customers or regulators actually ask about.",
      },
      {
        q: "Who does the work?",
        a: "Senior practitioners, directly. The person who scopes the engagement is the person who delivers it.",
      },
    ],
    insights: ["ai-is-an-architecture", "findings-are-not-risk"],
    related: ["llm-penetration-testing", "eu-ai-act-readiness", "iso-42001-consulting"],
    updated: "2026-11-13",
  },

  /* ------------------------------------------------ LLM penetration testing */
  {
    slug: "llm-penetration-testing",
    name: "LLM Penetration Testing",
    category: "ai-security",
    title: "LLM Penetration Testing · Prompt Injection & AI Red Teaming · Cybaethrex",
    description:
      "Adversarial testing of LLM applications, RAG pipelines and AI agents: prompt injection, data exposure, tool abuse and model misuse, delivered as attack paths.",
    eyebrow: "AI & LLM Security",
    headline: "LLM penetration testing,",
    headlineAccent: "the way an attacker would.",
    lede: "Hands-on adversarial testing of LLM applications for prompt injection, data exposure, model abuse, insecure integrations and emerging AI attack vectors. Findings arrive as attack paths with business consequence attached.",
    meta: [
      { label: "Practice", value: "AI & LLM Security" },
      { label: "Method", value: "Manual, adversary-led" },
      { label: "Covers", value: "Apps, RAG, agents, tools" },
      { label: "Mapped to", value: "OWASP LLM Top 10" },
    ],
    whatItIs: [
      "LLM penetration testing is an offensive security test of an application built on a large language model. Testers attempt what a real attacker would: make the system ignore its instructions, leak data it should not, call tools it should not, or act on content an attacker planted.",
      "It differs from an AI security assessment in emphasis. The assessment reviews the architecture and governance as a whole; the penetration test concentrates on proving, by exploitation, what can actually be done against the running system.",
    ],
    whoFor: [
      "Product teams about to launch or expand an LLM feature",
      "Organisations whose customers or auditors ask for AI-specific test evidence",
      "Teams running AI agents with access to email, files, tickets, code or internal APIs",
      "Security teams that want an independent adversarial test of their AI guardrails",
    ],
    whatWeDo: [
      {
        title: "Prompt injection testing",
        body: "Direct prompt injection and jailbreaks, plus indirect injection through retrieved documents, web pages, emails and tool output.",
      },
      {
        title: "Data exposure testing",
        body: "Attempts to extract system prompts, other users' data, retrieval content and secrets through the model and its integrations.",
      },
      {
        title: "Agent and tool abuse",
        body: "Whether an attacker can steer an agent into calling tools, MCP servers or APIs outside its intended purpose, and what those calls can reach.",
      },
      {
        title: "Integration and application testing",
        body: "The surrounding web application and APIs: authentication, authorisation, session handling and output handling where model responses are rendered or executed.",
      },
      {
        title: "AI red teaming",
        body: "Objective-based scenarios run end to end, the way a motivated adversary would chain these weaknesses together.",
      },
    ],
    deliverables: [
      {
        title: "Executive summary",
        body: "What an attacker could achieve against the system, in business terms.",
      },
      {
        title: "Attack-path narratives",
        body: "How individual weaknesses chain into a real outcome, with the prompts, payloads and evidence that prove it.",
      },
      {
        title: "Technical findings",
        body: "Each issue with reproduction steps, affected components and a specific fix, mapped to OWASP LLM Top 10.",
      },
      {
        title: "Retest",
        body: "Verification that fixes hold, so the engagement ends at evidence rather than an opinion.",
      },
    ],
    faqs: [
      {
        q: "Is LLM penetration testing the same as AI red teaming?",
        a: "They overlap. Penetration testing aims for coverage of the system's weaknesses; red teaming pursues a specific objective end to end. Most engagements combine both, and we agree the balance during scoping.",
      },
      {
        q: "Can you test a third-party model such as a hosted API?",
        a: "We test your application and how it uses the model: prompts, retrieval, tools, data and output handling. Testing the provider's own infrastructure is outside scope unless the provider permits it.",
      },
      {
        q: "Will testing affect production?",
        a: "Scope, environments and safe limits are agreed in writing before testing starts. Where possible we test in a staging environment that mirrors production.",
      },
      {
        q: "Do you retest after we fix the findings?",
        a: "Yes. An engagement that ends at the report leaves you with an opinion; one that ends at verified closure leaves you with evidence.",
      },
    ],
    insights: ["ai-is-an-architecture", "buying-security-testing"],
    related: ["ai-security-assessment", "penetration-testing", "eu-ai-act-readiness"],
    updated: "2026-11-13",
  },

  /* ------------------------------------------------ Penetration testing */
  {
    slug: "penetration-testing",
    name: "Penetration Testing",
    category: "application-security",
    title: "Penetration Testing & VAPT · Web, API, Network & Cloud · Cybaethrex",
    description:
      "Manual, adversary-led penetration testing of web, mobile, API, network and cloud estates, delivered as attack paths with business consequence and a retest.",
    eyebrow: "Offensive Security & Testing",
    headline: "Penetration testing that finds",
    headlineAccent: "what a scanner never reaches.",
    lede: "Manual, adversary-led testing of web, mobile and API surfaces, networks and cloud estates. Business logic and authorisation first, because those are the findings that turn into breaches rather than tickets.",
    meta: [
      { label: "Practice", value: "Application Security" },
      { label: "Method", value: "Manual, adversary-led" },
      { label: "Covers", value: "Web, API, mobile, network, cloud" },
      { label: "Ends with", value: "Retest & evidence" },
    ],
    whatItIs: [
      "A penetration test is an authorised, simulated attack on your systems to find the weaknesses a real attacker would use, and to prove what they would lead to. Vulnerability assessment and penetration testing (VAPT) combines broad discovery with hands-on exploitation.",
      "Severity labels describe a vulnerability in isolation; risk is a property of a chain. We write findings as paths, entry point, pivot and consequence, so the report turns into a small number of decisions rather than a queue of tickets.",
    ],
    whoFor: [
      "Teams launching or significantly changing a web application, API or mobile app",
      "Organisations that need test evidence for customers, auditors or certification",
      "Companies moving workloads to AWS, Azure or GCP",
      "Security leads who want to know what an external or internal attacker could actually reach",
    ],
    whatWeDo: [
      {
        title: "Web application testing",
        body: "Tested by hand for business-logic, authorisation and session flaws that automated tooling cannot reach.",
      },
      {
        title: "API security testing",
        body: "Authentication, object- and function-level authorisation, input handling and the tenant boundaries behind partner and public APIs.",
      },
      {
        title: "Mobile application testing",
        body: "The app, its local storage and the APIs it depends on.",
      },
      {
        title: "Network and infrastructure testing",
        body: "External and internal testing of perimeter, hosts, segmentation and the lateral movement between them.",
      },
      {
        title: "Cloud penetration testing",
        body: "AWS, Azure and GCP estates tested for identity paths, exposed services, key material and blast radius.",
      },
      {
        title: "Red teaming and adversary simulation",
        body: "Objective-based engagements run against your real detection and response capability.",
      },
    ],
    deliverables: [
      {
        title: "Executive summary",
        body: "What an attacker could reach and what it would cost the business, for leadership.",
      },
      {
        title: "Attack-path narratives",
        body: "How individual findings chain into a real outcome.",
      },
      {
        title: "Technical findings",
        body: "Evidence, reproduction steps and a specific fix for each issue.",
      },
      {
        title: "Prioritised remediation plan",
        body: "Ranked by consequence rather than severity label, so design-level fixes that close many findings come first.",
      },
      {
        title: "Retest and evidence pack",
        body: "Verified closure, documented for customers and auditors.",
      },
    ],
    faqs: [
      {
        q: "What is the difference between a vulnerability assessment and a penetration test?",
        a: "A vulnerability assessment finds and lists weaknesses. A penetration test goes further and exploits them, to establish what an attacker could actually reach and do. VAPT engagements combine both.",
      },
      {
        q: "How do you scope a penetration test?",
        a: "By objective, not by asset count. 'Establish whether an external attacker can reach customer data, and how' produces a decision; 'test these forty hosts' produces coverage. The scoping conversation determines the value of the engagement more than the testing does.",
      },
      {
        q: "Who does the testing?",
        a: "Senior practitioners, directly. There is no handoff to a junior bench after the sales conversation.",
      },
      {
        q: "Is a retest included?",
        a: "We recommend it for every engagement, because it turns the report into evidence that fixes hold. It is agreed as part of the scope.",
      },
    ],
    insights: ["findings-are-not-risk", "buying-security-testing"],
    related: ["llm-penetration-testing", "ai-security-assessment", "iso-27001-consulting"],
    updated: "2026-11-13",
  },

  /* ------------------------------------------------ ISO 27001 */
  {
    slug: "iso-27001-consulting",
    name: "ISO 27001 Consulting",
    category: "iso-compliance",
    title: "ISO 27001 Consulting · Gap Assessment, ISMS & Audit Readiness · Cybaethrex",
    description:
      "ISO 27001 consulting: gap assessment, ISMS implementation, internal audit and certification readiness, producing a system your business can actually operate.",
    eyebrow: "ISO & Compliance Advisory",
    headline: "ISO 27001 consulting,",
    headlineAccent: "without the theatre.",
    lede: "ISMS work that produces a system the business can actually operate, not a binder written for an auditor and never opened again. From gap assessment to internal audit and certification readiness.",
    meta: [
      { label: "Practice", value: "ISO & Compliance" },
      { label: "Standard", value: "ISO/IEC 27001" },
      { label: "Covers", value: "Gap, ISMS, audit, readiness" },
      { label: "Delivery", value: "Senior, direct" },
    ],
    whatItIs: [
      "ISO/IEC 27001 is the international standard for an information security management system (ISMS): the policies, risk process, controls and evidence an organisation uses to manage information security. Certification is awarded by an accredited certification body after an external audit.",
      "Our role is to get you ready for that audit with a system that keeps working afterwards: risk assessment grounded in business impact, controls that fit how your teams already work, and evidence gathered as you go rather than at audit time.",
    ],
    whoFor: [
      "Organisations whose customers or tenders ask for ISO 27001",
      "Teams starting an ISMS from scratch or rebuilding one that stalled",
      "Certified organisations that need an independent internal audit",
      "Companies extending into privacy (ISO 27701) or AI (ISO/IEC 42001) management",
    ],
    whatWeDo: [
      {
        title: "ISO 27001 gap assessment",
        body: "Where you stand against the standard's requirements and controls, and what it will take to close the gap.",
      },
      {
        title: "ISMS implementation",
        body: "Scope, risk assessment and treatment, Statement of Applicability, policies and procedures, built around how your organisation actually operates.",
      },
      {
        title: "Risk management",
        body: "Identify, assess and prioritise information-security risks based on business impact.",
      },
      {
        title: "Internal audit",
        body: "An independent internal audit of the ISMS, as the standard requires before certification and each year after.",
      },
      {
        title: "Audit readiness",
        body: "Control gap closure, evidence preparation and support through the certification body's audit.",
      },
    ],
    deliverables: [
      {
        title: "Gap assessment report",
        body: "Current state against the standard, with a prioritised plan to close each gap.",
      },
      {
        title: "ISMS documentation",
        body: "Scope, policies, risk methodology, risk register, Statement of Applicability and procedures, written to be used.",
      },
      {
        title: "Internal audit report",
        body: "Findings and corrective actions ahead of the external audit.",
      },
      {
        title: "Evidence pack",
        body: "The records an auditor will ask for, organised and current.",
      },
    ],
    faqs: [
      {
        q: "Do you issue ISO 27001 certification?",
        a: "No. Certification is issued by an accredited certification body after its own audit. We prepare you for that audit and can support you through it.",
      },
      {
        q: "Can you help if we already have some security policies?",
        a: "Yes. The gap assessment starts from what you already have and only adds what the standard and your risks actually require.",
      },
      {
        q: "Can ISO 27001 work be combined with ISO 42001 or ISO 27701?",
        a: "Yes. They share the same management-system structure, so an AI or privacy management system can be built on the ISMS rather than beside it.",
      },
      {
        q: "Do you map controls to other frameworks?",
        a: "Yes. Security programmes are also assessed against NIST CSF and NIST 800-53 where customers or regulators ask for them.",
      },
    ],
    insights: ["security-in-the-flow", "findings-are-not-risk"],
    related: ["iso-42001-consulting", "penetration-testing", "eu-ai-act-readiness"],
    updated: "2026-11-13",
  },

  /* ------------------------------------------------ ISO 42001 */
  {
    slug: "iso-42001-consulting",
    name: "ISO 42001 Consulting",
    category: "iso-compliance",
    title: "ISO/IEC 42001 Consulting · AI Management System · Cybaethrex",
    description:
      "ISO/IEC 42001 consulting: AI management system gap assessment, implementation and audit readiness, built on AI security practice rather than paperwork.",
    eyebrow: "ISO & Compliance Advisory",
    headline: "ISO/IEC 42001 consulting for",
    headlineAccent: "AI you can evidence control of.",
    lede: "Build an AI management system that governs how your organisation develops, buys and runs AI, prepared for certification and grounded in how AI systems actually fail.",
    meta: [
      { label: "Practice", value: "ISO & Compliance" },
      { label: "Standard", value: "ISO/IEC 42001" },
      { label: "Lead practice", value: "AI Security" },
      { label: "Pairs with", value: "ISO 27001, EU AI Act" },
    ],
    whatItIs: [
      "ISO/IEC 42001 is the international standard for an AI management system (AIMS): how an organisation sets policy for AI, assesses AI risk and impact, controls the AI systems it builds or uses, and keeps evidence that it does. Like ISO 27001, certification is awarded by an accredited certification body.",
      "Because AI security is our lead practice, the risk assessment behind the management system is informed by how AI systems are actually attacked: prompts, retrieval, agents, tools and the data they can reach.",
    ],
    whoFor: [
      "Organisations building or deploying AI that customers ask about",
      "Companies already certified to ISO 27001 that want to extend to AI",
      "Teams preparing for EU AI Act obligations who want a management-system foundation",
      "Risk and compliance leads who need a defensible AI governance structure",
    ],
    whatWeDo: [
      {
        title: "AI inventory and scope",
        body: "Which AI systems you develop, deploy or buy, who owns them, and what the management system will cover.",
      },
      {
        title: "Gap assessment",
        body: "Where your current AI governance stands against ISO/IEC 42001, and a prioritised plan to close the gap.",
      },
      {
        title: "AI risk and impact assessment",
        body: "Identify, assess and manage risks introduced by AI adoption, deployment and autonomous decision-making.",
      },
      {
        title: "AIMS implementation",
        body: "AI policy, roles, controls and procedures, integrated with an existing ISO 27001 ISMS where there is one.",
      },
      {
        title: "Internal audit and readiness",
        body: "Internal audit of the AI management system and preparation for the certification body's audit.",
      },
    ],
    deliverables: [
      {
        title: "Gap assessment report",
        body: "Current AI governance against ISO/IEC 42001, with a prioritised roadmap.",
      },
      {
        title: "AI system inventory",
        body: "The AI systems in scope, their owners and their risk profile.",
      },
      {
        title: "AIMS documentation",
        body: "AI policy, risk and impact assessment method, control set and procedures.",
      },
      {
        title: "Evidence pack",
        body: "The records an auditor or customer will ask for, organised and current.",
      },
    ],
    faqs: [
      {
        q: "Do we need ISO 27001 before ISO 42001?",
        a: "No, but they share the same management-system structure, so organisations with an ISMS can extend it rather than build a second system.",
      },
      {
        q: "Does ISO 42001 certification mean we comply with the EU AI Act?",
        a: "No. They overlap but are not the same thing. An AI management system gives you much of the governance foundation the EU AI Act expects; specific obligations still need to be assessed for each AI system.",
      },
      {
        q: "Do you issue ISO 42001 certification?",
        a: "No. Certification is issued by an accredited certification body. We prepare you for its audit.",
      },
      {
        q: "Does the work include technical AI security testing?",
        a: "It can. Many clients pair the management system with an AI security assessment so the risk register reflects how their systems can actually be attacked.",
      },
    ],
    insights: ["ai-is-an-architecture", "security-in-the-flow"],
    related: ["iso-27001-consulting", "eu-ai-act-readiness", "ai-security-assessment"],
    updated: "2026-11-13",
  },

  /* ------------------------------------------------ EU AI Act */
  {
    slug: "eu-ai-act-readiness",
    name: "EU AI Act Readiness",
    category: "ai-security",
    title: "EU AI Act Readiness · AI Governance & Risk Assessment · Cybaethrex",
    description:
      "EU AI Act readiness: inventory your AI systems, assess risk, close governance and security gaps, and build the evidence the regulation expects.",
    eyebrow: "AI Governance & Regulatory Advisory",
    headline: "EU AI Act readiness,",
    headlineAccent: "from inventory to evidence.",
    lede: "Prepare AI programmes against the EU AI Act alongside NIST AI RMF and ISO/IEC 42001: know which AI systems you run, how the regulation applies to each, and what evidence you will need to show.",
    meta: [
      { label: "Practice", value: "AI Governance" },
      { label: "Regulation", value: "EU AI Act" },
      { label: "Alongside", value: "NIST AI RMF · ISO 42001" },
      { label: "Delivery", value: "Senior, direct" },
    ],
    whatItIs: [
      "The EU AI Act sets obligations for organisations that develop, deploy, import or distribute AI systems in the European Union, scaled to the risk each system presents. Readiness means knowing which of your systems are in scope, what role you play for each, and whether your governance, security and documentation would stand up to scrutiny.",
      "We approach it as a security and governance engagement rather than a paperwork exercise: the controls the regulation expects, such as risk management, data governance, human oversight, accuracy, robustness and cybersecurity, are the same controls that make an AI system hard to misuse.",
    ],
    whoFor: [
      "Organisations offering AI-enabled products or services in the EU",
      "Teams that need to classify their AI systems and understand their obligations",
      "Companies building AI governance on ISO/IEC 42001 or NIST AI RMF",
      "Risk, compliance and legal teams who need technical input on AI controls",
    ],
    whatWeDo: [
      {
        title: "AI system inventory",
        body: "Find and record the AI systems you develop, deploy or buy, including those embedded in third-party tools.",
      },
      {
        title: "Risk classification support",
        body: "Work through how each system is likely to be classified and what role you hold for it, with your legal counsel making the final call.",
      },
      {
        title: "Gap assessment",
        body: "Governance, risk management, data, transparency, human oversight and security controls against what the regulation expects.",
      },
      {
        title: "AI security testing",
        body: "Robustness and cybersecurity tested in practice: prompt injection, data exposure and agent misuse.",
      },
      {
        title: "Roadmap and evidence",
        body: "A prioritised plan, and the documentation and records needed to demonstrate control.",
      },
    ],
    deliverables: [
      {
        title: "AI system register",
        body: "Every in-scope system with its owner, purpose and likely risk category.",
      },
      {
        title: "Gap assessment report",
        body: "Where each system stands against the regulation's expectations, and what closes the gap.",
      },
      {
        title: "Framework mapping",
        body: "Requirements mapped across the EU AI Act, NIST AI RMF and ISO/IEC 42001, so one control set serves all three.",
      },
      {
        title: "Readiness roadmap",
        body: "Prioritised actions with owners, sequenced by risk and obligation.",
      },
    ],
    faqs: [
      {
        q: "Do you provide legal advice on the EU AI Act?",
        a: "No. We provide the security, governance and technical assessment, and work alongside your legal counsel, who should confirm how the regulation applies to you.",
      },
      {
        q: "Does the EU AI Act apply to organisations outside the EU?",
        a: "It can, where AI systems or their outputs are placed on the market or used in the EU. Whether it applies to you depends on your systems and role, which is what the inventory and classification work establishes with your counsel.",
      },
      {
        q: "How does this relate to ISO/IEC 42001?",
        a: "ISO/IEC 42001 gives you an AI management system that covers much of the governance the regulation expects. We map both, so the same controls serve each.",
      },
      {
        q: "Where should we start?",
        a: "With an inventory of the AI systems you develop, deploy or buy. Every later obligation depends on knowing what you actually run.",
      },
    ],
    insights: ["ai-is-an-architecture", "findings-are-not-risk"],
    related: ["iso-42001-consulting", "ai-security-assessment", "llm-penetration-testing"],
    updated: "2026-11-13",
  },
];

export const servicePage = (slug: string) =>
  SERVICE_PAGES.find((s) => s.slug === slug);

export const servicePagesFor = (category: string) =>
  SERVICE_PAGES.filter((s) => s.category === category);
