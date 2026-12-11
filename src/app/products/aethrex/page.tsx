import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMetadata, softwareSchema } from "@/lib/seo";
import { Heading, PageHero, Section } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import {
  CapabilityList,
  ItemGrid,
  ProductClose,
  ProductHeroActions,
} from "@/components/sections/Products";
import {
  AETHREX,
  AETHREX_AI_COVERAGE,
  AETHREX_FRAMEWORKS,
  AETHREX_PILLARS,
  AETHREX_PROBLEMS,
  AETHREX_STAGES,
  AETHREX_TRUST,
  AETHREX_VALUE,
} from "@/lib/products";

export const metadata: Metadata = pageMetadata({
  title: "Aethrex – Unified Security & AI Security Platform | Cybaethrex",
  description:
    "Aethrex is one platform for exposure management, application security (SAST, SCA, DAST, IAST, RASP), detection and response, endpoint and cloud, AI security and continuous compliance.",
  path: "/products/aethrex",
});

function Chips({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="mono text-[10px] tracking-[0.2em] text-muted-dim">{label}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((f) => (
          <li
            key={f}
            className="rounded-full border border-line px-3.5 py-1.5 text-[12.5px] text-ink"
          >
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AethrexPage() {
  const total = AETHREX_PILLARS.reduce((n, p) => n + p.capabilities.length, 0);

  return (
    <div className="relative">
      <JsonLd
        data={[
          softwareSchema({
            name: AETHREX.name,
            description: AETHREX.description,
            path: AETHREX.href,
            category: "SecurityApplication",
            features: AETHREX.points,
          }),
          breadcrumbSchema([{ name: "Products", path: "/products" }, { name: "Aethrex", path: "/products/aethrex" }]),
        ]}
      />
      <PageHero
        eyebrow="Aethrex · Unified security & AI security platform"
        title={
          <>
            See everything. Secure everything.{" "}
            <span className="text-signal">Prove it.</span>
          </>
        }
        lede={AETHREX.description}
        actions={<ProductHeroActions p={AETHREX} />}
        meta={[
          { label: "Pillars", value: String(AETHREX_PILLARS.length) },
          { label: "Capabilities", value: String(total) },
          { label: "Frameworks mapped", value: String(AETHREX_FRAMEWORKS.security.length + AETHREX_FRAMEWORKS.aiData.length) },
          { label: "Licensing", value: "Per module" },
        ]}
      />

      <Section index="01" label="The problem">
        <Heading
          title="A dozen point tools, and still no clear picture."
          lede="The attack surface keeps expanding, and now it includes your AI. More spend buys more dashboards, not more certainty: slower to detect, slower to fix, and never quite audit-ready."
        />
        <ItemGrid items={AETHREX_PROBLEMS} />
      </Section>

      <Section index="02" label="The platform" tone="raised">
        <Heading
          title="One platform to see, assess, protect and govern, classic and AI risk together."
        />
        <ItemGrid items={AETHREX_STAGES} cols={4} />
      </Section>

      {AETHREX_PILLARS.map((p, i) => (
        <Section
          key={p.id}
          id={p.id}
          index={String(i + 3).padStart(2, "0")}
          label={`Pillar ${p.n} · ${p.stage}`}
          tone={i % 2 === 1 ? "raised" : "default"}
        >
          <Heading title={p.name} lede={p.promise} size="sm" />
          <CapabilityList items={p.capabilities} />
          {p.roadmap || p.outcome ? (
            <Reveal className="mt-6 flex flex-col gap-3">
              {p.roadmap ? (
                <p className="text-[13px] leading-relaxed text-muted">
                  <span className="mono mr-2 rounded-full border border-line px-2 py-0.5 text-[9.5px] tracking-[0.14em] text-muted-dim">
                    ROADMAP
                  </span>
                  {p.roadmap}
                </p>
              ) : null}
              {p.outcome ? (
                <p className="text-[13px] leading-relaxed text-muted">
                  <span className="text-signal">Outcome</span> {p.outcome}
                </p>
              ) : null}
            </Reveal>
          ) : null}
          {p.id === "govern-prove" ? (
            <Reveal className="mt-10 grid gap-8 sm:grid-cols-2">
              <Chips label="SECURITY FRAMEWORKS" items={AETHREX_FRAMEWORKS.security} />
              <Chips label="AI & DATA FRAMEWORKS" items={AETHREX_FRAMEWORKS.aiData} />
            </Reveal>
          ) : null}
        </Section>
      ))}

      <Section index="09" label="AI everywhere">
        <Heading
          title="Protect AI across every environment."
          lede="Aethrex covers AI wherever it runs in your organisation."
        />
        <Reveal className="mt-10">
          <Chips label="ENVIRONMENTS" items={AETHREX_AI_COVERAGE.environments} />
        </Reveal>
        <ItemGrid items={AETHREX_AI_COVERAGE.outcomes} cols={3} numbered={false} />
      </Section>

      <Section index="10" label="Built to be trusted" tone="raised">
        <Heading
          title="Enterprise-grade and multi-tenant by construction."
          lede="A platform your security, legal and procurement teams can all sign off on."
        />
        <ItemGrid items={AETHREX_TRUST} cols={2} numbered={false} />
      </Section>

      <Section index="11" label="The business case">
        <Heading title="What your team gets." />
        <ItemGrid items={AETHREX_VALUE} cols={3} />
      </Section>

      <Section ruled={false}>
        <ProductClose
          title="See Aethrex on your own environment."
          lede="Start with the module where it hurts most and expand from there. Tell us what you need to secure and we will set up a demo."
          ctas={[
            AETHREX.cta,
            { label: "Open Aethrex", href: AETHREX.appUrl, external: true },
            { label: "All products", href: "/products" },
          ]}
        />
      </Section>
    </div>
  );
}
