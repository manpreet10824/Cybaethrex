import type { Metadata } from "next";

/**
 * Canonical origin: https://www.cybaethrex.com, no trailing slash. Set
 * NEXT_PUBLIC_SITE_URL in the deploy environment only to override it (for a
 * preview domain, say); every canonical, og:url, sitemap entry and JSON-LD URL
 * is built from this one value, so there is exactly one form of every URL.
 */
export const SITE_URL = (
  // `||`, not `??`: the Dockerfile passes an unset build arg through as ""
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.cybaethrex.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Cybaethrex";

export const HOME_TITLE = "Cybaethrex · Cybersecurity Consulting, AI Risk & GRC";
export const HOME_DESCRIPTION =
  "Cybaethrex helps organizations identify, manage and reduce security risk across AI, applications, cloud, infrastructure and enterprise technology.";

/** The share card every page uses unless it brings its own. */
export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Cybaethrex, cybersecurity consulting for a changing technology landscape",
};

/**
 * Absolute URL for a site path, in the one canonical form: the homepage is the
 * bare origin, every other path has no trailing slash.
 */
export function absoluteUrl(path: string = "/"): string {
  const clean = `/${path.replace(/^\/+/, "")}`.replace(/\/+$/, "");
  return clean ? `${SITE_URL}${clean}` : SITE_URL;
}

/**
 * Metadata for one page: its own title, description, canonical, Open Graph
 * and Twitter card. Next.js replaces (does not merge) a parent's openGraph
 * object, so the shared fields are restated here rather than inherited from
 * the root layout, which deliberately carries no canonical or og:url.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  robots,
}: {
  title: string;
  description: string;
  /** site path, e.g. "/services/penetration-testing"; "/" for the homepage */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  robots?: Metadata["robots"];
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      siteName: SITE_NAME,
      title,
      description,
      url,
      images: [OG_IMAGE],
      ...(type === "article"
        ? {
            type: "article",
            publishedTime,
            modifiedTime,
            authors: [SITE_NAME],
          }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
    ...(robots ? { robots } : {}),
  };
}

/* ------------------------------------------------------------------------ */
/* Structured data (schema.org JSON-LD)                                      */
/* ------------------------------------------------------------------------ */

type Json = Record<string, unknown>;

/** @id of the Organization JSON-LD on the homepage. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** The publisher record nested inside Article, Course and product schemas. */
export const PUBLISHER = {
  "@type": "Organization",
  name: "Cybaethrex Private Limited",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/cybaethrex-logo-light.png`,
  },
};

/** Home > ... > current page. `items` excludes Home; the last item is the page. */
export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  const trail = [{ name: "Home", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/**
 * Serialises JSON-LD for a <script> body. `<` is escaped so no string in the
 * data can close the script element early.
 */
export function jsonLd(data: Json | Json[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * SoftwareApplication record for a product page. No price, offer or rating
 * is included: none is published for any product, and inventing one is
 * worse than having no rich result.
 */
export function softwareSchema(p: {
  name: string;
  description: string;
  path: string;
  category: string;
  features?: string[];
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.name,
    description: p.description,
    url: absoluteUrl(p.path),
    applicationCategory: p.category,
    operatingSystem: "Web",
    ...(p.features?.length ? { featureList: p.features } : {}),
    // points at the Organization record on the homepage, so search engines
    // tie each product to the one Cybaethrex entity rather than a copy
    publisher: { "@id": ORGANIZATION_ID },
  };
}
