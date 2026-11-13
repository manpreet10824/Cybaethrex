import { jsonLd } from "@/lib/seo";

/**
 * One <script type="application/ld+json"> per schema object. Rendered on the
 * server from static data; the CSP already allows inline scripts for Next's
 * own hydration, so this adds no new allowance.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const list = Array.isArray(data) ? data : [data];
  return (
    <>
      {list.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(d) }}
        />
      ))}
    </>
  );
}
