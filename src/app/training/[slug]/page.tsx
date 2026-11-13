import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ArrowLink,
  EditorialRow,
  Heading,
  PageHero,
  Section,
} from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import { CTA } from "@/components/sections/HomeSections";
import { METHOD, PROGRAMMES } from "@/lib/content.training";
import {
  PUBLISHER,
  absoluteUrl,
  breadcrumbSchema,
  pageMetadata,
} from "@/lib/seo";

/*
 * One page per training programme, generated from PROGRAMMES in
 * content.training.ts. A programme added there gets a page, a sitemap entry
 * and a link from the /training programme cards automatically.
 *
 * TODO(human): Google's Course rich result also wants price/offers and
 * scheduled course instances (dates, delivery mode). None are published on the
 * site, so they are left out of the schema; add them to the programme data
 * once they are confirmed.
 */

export function generateStaticParams() {
  return PROGRAMMES.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

const programme = (slug: string) => PROGRAMMES.find((p) => p.slug === slug);

const description = (p: (typeof PROGRAMMES)[number]) =>
  `${p.name} (${p.duration}): ${p.summary}`;

/** "3 months · 60 hrs" → "PT60H", for schema.org timeRequired. */
function isoHours(duration: string): string | undefined {
  const m = duration.match(/(\d+)\s*hrs?/i);
  return m ? `PT${m[1]}H` : undefined;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = programme(slug);
  if (!p) return { title: "Cybaethrex Training" };
  return pageMetadata({
    title: `${p.name} · Training Programme · Cybaethrex`,
    description: description(p),
    path: `/training/${p.slug}`,
  });
}

export default async function ProgrammePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = programme(slug);
  if (!p) notFound();

  const path = `/training/${p.slug}`;
  const others = PROGRAMMES.filter((o) => o.slug !== p.slug);
  const hours = isoHours(p.duration);

  return (
    <div className="relative">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Course",
            name: p.name,
            description: description(p),
            url: absoluteUrl(path),
            provider: PUBLISHER,
            inLanguage: "en",
            educationalLevel: p.level,
            ...(hours ? { timeRequired: hours } : {}),
            teaches: p.outcomes,
            syllabusSections: p.modules.map((m) => ({
              "@type": "Syllabus",
              name: m,
            })),
          },
          breadcrumbSchema([
            { name: "Training", path: "/training" },
            { name: p.name, path },
          ]),
        ]}
      />

      <PageHero
        eyebrow={`Cybaethrex Training · ${p.badge}`}
        title={
          <>
            {p.name}
            <span className="text-signal">.</span>
          </>
        }
        lede={p.summary}
        meta={[
          { label: "Duration", value: p.duration },
          { label: "Level", value: p.level },
          { label: "Labs", value: "Dedicated lab access" },
          { label: "Support", value: "365 days after the cohort" },
        ]}
      />

      <Section index="01" label="Syllabus">
        <Heading
          title="What the programme covers."
          lede="Built around lab hours rather than slide count. Each module is taught live and practised in the lab."
          size="sm"
        />
        <div className="mt-8">
          {p.modules.map((m, i) => (
            <Reveal key={m}>
              <div className="grid gap-3 border-b border-line py-5 sm:grid-cols-[52px_1fr] sm:gap-6">
                <span className="mono pt-1 text-[10px] tracking-[0.18em] text-muted-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[15.5px] font-medium tracking-tight text-ink">{m}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="02" label="Outcomes" tone="raised">
        <Heading title="What you will be able to do." size="sm" />
        <Reveal className="mt-8 max-w-2xl">
          <ul className="flex flex-col gap-3">
            {p.outcomes.map((o) => (
              <li key={o} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden />
                {o}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section index="03" label="How we teach">
        <Heading title="Learn. Practice. Apply. Achieve." size="sm" />
        <div className="mt-8">
          {METHOD.map((m) => (
            <EditorialRow
              key={m.n}
              index={m.n}
              title={`${m.title.charAt(0)}${m.title.slice(1).toLowerCase()}: ${m.lede}`}
              body={m.body}
            />
          ))}
        </div>
      </Section>

      <Section index="04" label="Other programmes" tone="raised">
        <div className="flex flex-col gap-4">
          {others.map((o) => (
            <ArrowLink key={o.slug} href={`/training/${o.slug}`} tone="muted">
              {o.name}
            </ArrowLink>
          ))}
          <ArrowLink href="/training">All of Cybaethrex Training</ArrowLink>
        </div>
      </Section>

      <CTA
        eyebrow="Cybaethrex Training"
        title={`Interested in ${p.name}?`}
        line2="Ask about the next cohort."
        body="Tell us about your background and what you want from the programme. We will tell you honestly whether it is the right fit, and when the next cohort starts."
        primary={{ label: "Enrol or ask a question", href: "/contact" }}
        secondary={{ label: "All programmes", href: "/training#programmes" }}
      />
    </div>
  );
}
