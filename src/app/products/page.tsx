import type { Metadata } from "next";
import { PageHero, Section, Heading } from "@/components/ui/Layout";
import { RevealGroup } from "@/components/ui/Reveal";
import { CTA } from "@/components/sections/HomeSections";
import { ProductCard } from "@/components/sections/Products";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products · Cybaethrex",
  description:
    "Aethrex, a unified security and AI security platform, and MarkeTrex, an AI marketing agent for social media with human approval on every post.",
};

export default function ProductsPage() {
  return (
    <div className="relative">
      <PageHero
        eyebrow="Products"
        title={
          <>
            Products from <span className="text-signal">Cybaethrex</span>.
          </>
        }
        lede="Two products from the Cybaethrex team. Aethrex secures the full lifecycle, from exposure and applications to cloud, AI and compliance, on one platform. MarkeTrex drafts your social media content with AI and lets your team approve every post."
        meta={[
          { label: "Aethrex", value: "Security & AI security" },
          { label: "Aethrex pillars", value: "6" },
          { label: "MarkeTrex", value: "AI social marketing" },
          { label: "MarkeTrex channels", value: "4" },
        ]}
      />

      <Section index="01" label="Our products">
        <Heading
          title="Pick the product, then see it in full."
          lede="Each product has its own page with every capability, how it works and who it is for."
        />
        <RevealGroup as="div" each={0.08} className="mt-12 grid gap-5 lg:grid-cols-2">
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
