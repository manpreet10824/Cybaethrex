import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

// Required for `output: "export"`: these are route handlers, and a
// static export needs them pinned to build time.
export const dynamic = "force-static";

/** Everything is crawlable; the sitemap is announced at its canonical URL. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
