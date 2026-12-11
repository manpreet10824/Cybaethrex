import type { MetadataRoute } from "next";
import { INSIGHTS } from "@/lib/site";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { PROGRAMMES } from "@/lib/content.training";
import { absoluteUrl } from "@/lib/seo";

// Required for `output: "export"`: these are route handlers, and a
// static export needs them pinned to build time.
export const dynamic = "force-static";

/**
 * Fixed pages, each with the date its content last changed (YYYY-MM-DD).
 * These were taken from the git history of each page; bump a page's date
 * when you change what it says, not when you refactor its code. A build
 * timestamp is deliberately not used: it would tell crawlers every page
 * changed on every deploy, and they learn to ignore lastmod.
 *
 * Insights, service pages and training programmes are not listed here: they
 * are generated from their content arrays below, each with its own `updated`
 * date, so a new entry there is in the sitemap automatically.
 */
const PAGES: { path: string; priority: number; updated: string }[] = [
  { path: "/", priority: 1, updated: "2026-12-11" },
  { path: "/services", priority: 0.9, updated: "2026-11-13" },
  { path: "/products", priority: 0.9, updated: "2026-12-11" },
  { path: "/products/aethrex", priority: 0.9, updated: "2026-12-11" },
  { path: "/products/marketrex", priority: 0.9, updated: "2026-12-11" },
  { path: "/products/tradaethrex", priority: 0.9, updated: "2026-12-11" },
  { path: "/industries", priority: 0.7, updated: "2026-10-24" },
  { path: "/insights", priority: 0.7, updated: "2026-11-07" },
  { path: "/about", priority: 0.6, updated: "2026-11-08" },
  { path: "/training", priority: 0.6, updated: "2026-10-24" },
  { path: "/contact", priority: 0.8, updated: "2026-11-08" },
  { path: "/responsible-disclosure", priority: 0.3, updated: "2026-10-24" },
  { path: "/privacy", priority: 0.3, updated: "2026-11-07" },
  { path: "/terms", priority: 0.2, updated: "2026-11-13" },
  { path: "/data-deletion", priority: 0.2, updated: "2026-10-24" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((r) => ({
      url: absoluteUrl(r.path),
      lastModified: r.updated,
      changeFrequency: "monthly" as const,
      priority: r.priority,
    })),
    ...SERVICE_PAGES.map((s) => ({
      url: absoluteUrl(`/services/${s.slug}`),
      lastModified: s.updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...PROGRAMMES.map((p) => ({
      url: absoluteUrl(`/training/${p.slug}`),
      lastModified: p.updated,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...INSIGHTS.map((a) => ({
      url: absoluteUrl(`/insights/${a.slug}`),
      lastModified: a.updated,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
