import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { PageHero, Section, Heading } from "@/components/ui/Layout";
import { RevealGroup } from "@/components/ui/Reveal";
import { CTA } from "@/components/sections/HomeSections";
import { ProductCard } from "@/components/sections/Products";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = pageMetadata({
  title: "Products – Aethrex, MarkeTrex and Tradaethrex | Cybaethrex",
  description:
    "Software built by Cybaethrex: Aethrex, a unified security and AI security platform; MarkeTrex, AI social media marketing with human approval; and Tradaethrex, AI trading research on paper trading.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="relative">
      <JsonLd data={breadcrumbSchema([{ name: "Products", path: "/products" }])} />
      <PageHero
        eyebrow="Products"
        title={
          <>
            Products from <span className="text-signal">Cybaethrex</span>.
          </>
        }
        lede="Three products from the Cybaethrex team. Aethrex secures the full lifecycle, from exposure and applications to cloud, AI and compliance, on one platform. MarkeTrex drafts your social media content with AI and lets your team approve every post. Tradaethrex is AI trading research with rule-based risk control, on paper trading only."
        meta={[
          { label: "Aethrex", value: "Security & AI security" },
          { label: "MarkeTrex", value: "AI social marketing" },
          { label: "Tradaethrex", value: "AI trading research" },
          { label: "Products", value: "3" },
        ]}
      />

      <Section index="01" label="Our products">
        <Heading
          title="Pick the product, then see it in full."
          lede="Each product has its own page with every capability, how it works and who it is for."
        />
        <RevealGroup as="div" each={0.08} className="mt-12 grid gap-5 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <div key={p.id} id={p.id} className="h-full scroll-mt-28">
              <ProductCard p={p} />
            </div>
          ))}
        </RevealGroup>
      </Section>

      <CTA />
    </div>
  );
}
