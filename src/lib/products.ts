/**
 * Products built by Cybaethrex.
 *
 * Copy is limited to what each product actually does. No metrics, customer
 * names or integrations are claimed here; add them only once they can be
 * defended.
 */

export type ProductModule = {
  id: string;
  name: string;
  summary: string;
  capabilities: string[];
};

export type Product = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  /** external site, when the product has one */
  url?: string;
  cta: { label: string; href: string; external?: boolean };
  modules?: ProductModule[];
  highlights?: string[];
};

export const AETHREX: Product = {
  id: "aethrex",
  name: "Aethrex",
  category: "Cybersecurity platform",
  tagline: "One platform for scanning and testing your network, applications, AI systems and cloud.",
  description:
    "Aethrex brings vulnerability scanning and security testing into a single platform. Four modules cover the infrastructure you run, the applications you ship, the AI systems you deploy and the cloud they live in.",
  cta: { label: "Request an Aethrex demo", href: "/contact" },
  modules: [
    {
      id: "aethrex-network",
      name: "Network & Endpoint Security",
      summary: "Find vulnerabilities across your network and the endpoints connected to it.",
      capabilities: [
        "Network vulnerability scanning",
        "Endpoint scanning",
      ],
    },
    {
      id: "aethrex-appsec",
      name: "Application Security",
      summary: "Scan and test applications from source code through to runtime.",
      capabilities: [
        "SAST: static application security testing",
        "DAST: dynamic application security testing",
        "RASP: runtime application self-protection",
      ],
    },
    {
      id: "aethrex-ai",
      name: "AI Security",
      summary: "Scan and test the AI systems you build and deploy, not just the model.",
      capabilities: [
        "LLM security testing",
        "MCP security scanning and testing",
        "AI agent security scanning and testing",
        "Guardrail security scanning and testing",
      ],
    },
    {
      id: "aethrex-cloud",
      name: "Cloud Security",
      summary: "Scan your cloud environments and keep their security posture in check.",
      capabilities: [
        "Cloud security scanning",
        "Cloud security posture management",
        "Cloud vulnerability scanning",
      ],
    },
  ],
};

export const MARKETREX: Product = {
  id: "marketrex",
  name: "Marketrex",
  category: "Social media marketing automation",
  tagline: "Promote your business on social media without doing it all by hand.",
  description:
    "Marketrex helps businesses promote themselves on social media by automating the work: it creates the content and posts it for you, so your channels stay active while you run the business.",
  url: "https://marketrex.cybaethrex.com/",
  cta: {
    label: "Visit Marketrex",
    href: "https://marketrex.cybaethrex.com/",
    external: true,
  },
  highlights: [
    "Automated content creation for business promotion",
    "Automated posting to social media",
  ],
};

export const PRODUCTS: Product[] = [AETHREX, MARKETREX];
