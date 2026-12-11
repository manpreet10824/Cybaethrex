import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMetadata, softwareSchema } from "@/lib/seo";
import { Heading, PageHero, Section } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import { ItemGrid, ProductClose, ProductHeroActions } from "@/components/sections/Products";
import {
  MARKETREX,
  MARKETREX_AUDIENCES,
  MARKETREX_CHANNELS,
  MARKETREX_FEATURES,
  MARKETREX_PROBLEMS,
  MARKETREX_STEPS,
  MARKETREX_URL,
} from "@/lib/products";

export const metadata: Metadata = pageMetadata({
  title: "MarkeTrex – AI Social Media Marketing with Human Approval | Cybaethrex",
  description:
    "MarkeTrex is an AI marketing agent that drafts social posts and creatives for your brands. Your team approves every post before it publishes to Facebook, Instagram, TikTok and LinkedIn.",
  path: "/products/marketrex",
});

export default function MarketrexPage() {
  return (
    <div className="relative">
      <JsonLd
        data={[
          softwareSchema({
            name: MARKETREX.name,
            description: MARKETREX.description,
            path: MARKETREX.href,
            category: "BusinessApplication",
            features: MARKETREX.points,
          }),
          breadcrumbSchema([{ name: "Products", path: "/products" }, { name: "MarkeTrex", path: "/products/marketrex" }]),
        ]}
      />
      <PageHero
        eyebrow="MarkeTrex · AI social media marketing"
        title={
          <>
            AI marketing that stays{" "}
            <span className="text-signal">under your control</span>.
          </>
        }
        lede={MARKETREX.description}
        actions={<ProductHeroActions p={MARKETREX} />}
        meta={[
          { label: "Channels", value: MARKETREX_CHANNELS.join(", ") },
          { label: "Approval", value: "Every post" },
          { label: "Creatives", value: "AI-generated" },
          { label: "Brands", value: "Multi-brand" },
        ]}
      />

      <Section index="01" label="The problem">
        <Heading
          title="Social content never stops, and full automation feels like a gamble."
        />
        <ItemGrid items={MARKETREX_PROBLEMS} />
      </Section>

      <Section index="02" label="The solution" tone="raised">
        <Heading
          title="An AI marketing agent that drafts, and a team that decides."
          lede="MarkeTrex drafts posts and creatives for your brands. Your team approves every post before it publishes."
        />
        <Reveal className="mt-10">
          <p className="mono text-[10px] tracking-[0.2em] text-muted-dim">PUBLISHES TO</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {MARKETREX_CHANNELS.map((c) => (
              <li
                key={c}
                className="rounded-full border border-line px-3.5 py-1.5 text-[12.5px] text-ink"
              >
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section index="03" label="How it works">
        <Heading title="Four steps from brand setup to a published post." />
        <ItemGrid items={MARKETREX_STEPS} cols={4} />
      </Section>

      <Section index="04" label="What you get" tone="raised">
        <Heading
          title="Ready-to-review content, with your team in charge."
          lede="Approvals take seconds, not a desktop session."
        />
        <ItemGrid items={MARKETREX_FEATURES} cols={3} numbered={false} />
      </Section>

      <Section index="05" label="Who it's for">
        <Heading title="Three kinds of team that need steady, approved content." />
        <ItemGrid items={MARKETREX_AUDIENCES} cols={3} />
      </Section>

      <Section ruled={false}>
        <ProductClose
          title="See MarkeTrex with your own brand."
          lede="Book a demo and we will walk you through brand setup, AI drafts and approvals. Existing customers can sign in to the portal."
          ctas={[
            MARKETREX.cta,
            { label: "Open MarkeTrex", href: MARKETREX_URL, external: true },
          ]}
        />
      </Section>
    </div>
  );
}
