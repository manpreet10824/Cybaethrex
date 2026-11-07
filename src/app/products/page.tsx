import type { Metadata } from "next";
import { Heading, PageHero, Section } from "@/components/ui/Layout";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { CTA } from "@/components/sections/HomeSections";
import { ProductCta } from "@/components/sections/Products";
import { AETHREX, MARKETREX } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products · Cybaethrex",
  description:
    "Aethrex, a cybersecurity platform for network, endpoint, application, AI and cloud security scanning and testing, and Marketrex, social media marketing automation for businesses.",
};

export default function ProductsPage() {
  const modules = AETHREX.modules ?? [];

  return (
    <div className="relative">
      <PageHero
        eyebrow="Products"
        title={
          <>
            Products from <span className="text-signal">Cybaethrex</span>.
          </>
        }
        lede="Two products from the Cybaethrex team. Aethrex scans and tests your network, applications, AI systems and cloud from one platform. Marketrex automates social media promotion for businesses."
        meta={[
          { label: "Products", value: "2" },
          { label: "Aethrex modules", value: String(modules.length) },
          { label: "Security", value: "Aethrex" },
          { label: "Marketing", value: "Marketrex" },
        ]}
      />

      <Section id={AETHREX.id} index="01" label={AETHREX.name}>
        <Heading title={AETHREX.tagline} lede={AETHREX.description} />

        <RevealGroup as="div" each={0.07} className="mt-12 grid gap-5 sm:grid-cols-2">
          {modules.map((m, i) => (
            <Reveal key={m.id} className="h-full">
              <article
                id={m.id}
                className="glass svc-card relative flex h-full scroll-mt-28 flex-col rounded-[20px] p-7"
              >
                <span className="mono text-[11px] tracking-[0.2em] text-signal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-[20px] font-semibold tracking-tight text-ink">
                  {m.name}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{m.summary}</p>
                <ul className="mt-5 flex flex-col gap-2.5 border-t border-line pt-5">
                  {m.capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-3 text-[13px] text-muted">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden />
                      {c}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </RevealGroup>

        <Reveal className="mt-10">
          <ProductCta p={AETHREX} />
        </Reveal>
      </Section>

      <Section id={MARKETREX.id} index="02" label={MARKETREX.name} tone="raised">
        <Heading title={MARKETREX.tagline} lede={MARKETREX.description} />

        <RevealGroup
          as="ul"
          each={0.05}
          className="glass mt-12 grid gap-px overflow-hidden rounded-2xl sm:grid-cols-2"
        >
          {(MARKETREX.highlights ?? []).map((h) => (
            <Reveal key={h} as="li">
              <div className="flex h-full items-start gap-3 px-5 py-4">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden />
                <span className="text-[13.5px] text-muted">{h}</span>
              </div>
            </Reveal>
          ))}
        </RevealGroup>

        <Reveal className="mt-10">
          <ProductCta p={MARKETREX} />
        </Reveal>
      </Section>

      <CTA />
    </div>
  );
}
