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
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { CTA } from "@/components/sections/HomeSections";
import { SERVICE_PAGES, servicePage } from "@/lib/service-pages";
import { INSIGHTS } from "@/lib/site";
import {
  PUBLISHER,
  absoluteUrl,
  breadcrumbSchema,
  faqSchema,
  pageMetadata,
} from "@/lib/seo";

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

// Only the pages defined in service-pages.ts exist; anything else is a 404.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = servicePage(slug);
  if (!s) return { title: "Services · Cybaethrex" };
  return pageMetadata({
    title: s.title,
    description: s.description,
    path: `/services/${s.slug}`,
  });
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-muted">
          <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden />
          {t}
        </li>
      ))}
    </ul>
  );
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = servicePage(slug);
  if (!s) notFound();

  const path = `/services/${s.slug}`;
  const insights = s.insights
    .map((id) => INSIGHTS.find((a) => a.slug === id))
    .filter((a): a is (typeof INSIGHTS)[number] => Boolean(a));
  const related = s.related
    .map((id) => servicePage(id))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <div className="relative">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.name,
            serviceType: s.name,
            description: s.description,
            url: absoluteUrl(path),
            provider: PUBLISHER,
            areaServed: "Worldwide",
          },
          faqSchema(s.faqs),
          breadcrumbSchema([
            { name: "Services", path: "/services" },
            { name: s.name, path },
          ]),
        ]}
      />

      <PageHero
        eyebrow={s.eyebrow}
        title={
          <>
            {s.headline} <span className="text-signal">{s.headlineAccent}</span>
          </>
        }
        lede={s.lede}
        meta={s.meta}
      />

      <Section index="01" label="What it is">
        <Heading title={`What is ${s.name.replace(/ Consulting$/, "")}?`} size="sm" />
        <Reveal className="mt-8 max-w-2xl">
          {s.whatItIs.map((p, i) => (
            <p
              key={i}
              className={`text-[15px] leading-relaxed text-muted ${i ? "mt-5" : ""}`}
            >
              {p}
            </p>
          ))}
        </Reveal>
      </Section>

      <Section index="02" label="Who it is for" tone="raised">
        <Heading title="Who it is for." size="sm" />
        <Reveal className="mt-8 max-w-2xl">
          <Bullets items={s.whoFor} />
        </Reveal>
      </Section>

      <Section index="03" label="What we do">
        <Heading title="What we do." size="sm" />
        <div className="mt-8">
          {s.whatWeDo.map((w, i) => (
            <EditorialRow
              key={w.title}
              index={String(i + 1).padStart(2, "0")}
              title={w.title}
              body={w.body}
            />
          ))}
        </div>
      </Section>

      <Section index="04" label="Deliverables" tone="raised">
        <Heading
          title="What actually arrives."
          lede="An engagement that ends at a slide deck leaves you with an opinion. These are the artefacts this one produces."
          size="sm"
        />
        <RevealGroup
          as="div"
          each={0.06}
          className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2"
        >
          {s.deliverables.map((d, i) => (
            <Reveal key={d.title}>
              <div className="flex gap-5">
                <span className="mono pt-1 text-[10px] tracking-[0.18em] text-muted-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[15px] font-medium tracking-tight text-ink">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                    {d.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </Section>

      <Section id="faq" index="05" label="FAQs">
        <Heading title="Frequently asked questions." size="sm" />
        {/* Answers are always rendered in the HTML: FAQPage schema must
            describe content that is visible on the page. */}
        <dl className="mt-8 max-w-3xl border-t border-line">
          {s.faqs.map((f) => (
            <Reveal key={f.q} className="border-b border-line py-6">
              <dt className="text-[15.5px] font-medium tracking-tight text-ink">
                {f.q}
              </dt>
              <dd className="mt-3 text-[14px] leading-relaxed text-muted">{f.a}</dd>
            </Reveal>
          ))}
        </dl>
      </Section>

      <Section index="06" label="Read next" tone="raised">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="eyebrow mb-5">Related insights</h2>
            <div className="flex flex-col gap-4">
              {insights.map((a) => (
                <ArrowLink key={a.slug} href={`/insights/${a.slug}`} tone="muted">
                  {a.title}
                </ArrowLink>
              ))}
            </div>
          </div>
          <div>
            <h2 className="eyebrow mb-5">Related services</h2>
            <div className="flex flex-col gap-4">
              {related.map((r) => (
                <ArrowLink key={r.slug} href={`/services/${r.slug}`} tone="muted">
                  {r.name}
                </ArrowLink>
              ))}
              <ArrowLink href={`/services#${s.category}`} tone="muted">
                All services in this practice
              </ArrowLink>
            </div>
          </div>
        </div>
      </Section>

      <CTA
        title={`Talk to us about ${s.name}.`}
        line2="Start with a scoping conversation."
        body="Describe the system and the decision you need to make. You will get a practitioner's view of where the risk actually sits, and what the engagement should cover, before anything is scoped."
        primary={{ label: "Talk to a security expert", href: "/contact" }}
        secondary={{ label: "All services", href: "/services" }}
      />
    </div>
  );
}
