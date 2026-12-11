import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMetadata, softwareSchema } from "@/lib/seo";
import { Heading, PageHero, Section } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import { ItemGrid, ProductClose, ProductHeroActions } from "@/components/sections/Products";
import {
  TRADAETHREX,
  TRADAETHREX_FACTS,
  TRADAETHREX_PRINCIPLES,
} from "@/lib/products";

export const metadata: Metadata = pageMetadata({
  title: "Tradaethrex – AI Trading Research with Rule-Based Risk Control | Cybaethrex",
  description:
    "Tradaethrex is an AI trading research prototype from Cybaethrex: AI research with human approval, rule-based risk checks on every order, and paper trading only. Not financial advice.",
  path: "/products/tradaethrex",
});

const MARKETS = ["London", "New York", "Frankfurt", "Tokyo", "Hong Kong", "Mumbai"];

export default function TradaethrexPage() {
  return (
    <div className="relative">
      <JsonLd
        data={[
          softwareSchema({
            name: TRADAETHREX.name,
            description: TRADAETHREX.description,
            path: TRADAETHREX.href,
            category: "FinanceApplication",
            features: TRADAETHREX.points,
          }),
          breadcrumbSchema([
            { name: "Products", path: "/products" },
            { name: "Tradaethrex", path: "/products/tradaethrex" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Tradaethrex · AI trading research · Paper trading"
        title={
          <>
            AI research, with{" "}
            <span className="text-signal">rule-based risk control</span>.
          </>
        }
        lede={TRADAETHREX.description}
        actions={<ProductHeroActions p={TRADAETHREX} />}
        meta={[
          { label: "Trading", value: "Paper only" },
          { label: "AI research", value: "Human-approved" },
          { label: "Orders", value: "Risk-checked, logged" },
          { label: "Status", value: "Research prototype" },
        ]}
      />

      <Section index="01" label="How it works">
        <Heading
          title="AI suggests. Rules check. A person decides."
          lede="Tradaethrex keeps AI in the role of researcher. Rule-based risk controls and a human approval step sit between any idea and any order, and orders are simulated."
        />
        <ItemGrid items={TRADAETHREX_PRINCIPLES} cols={4} />
      </Section>

      <Section index="02" label="In the app" tone="raised">
        <Heading title="What you see when you sign in." />
        <Reveal className="mt-10">
          <p className="mono text-[10px] tracking-[0.2em] text-muted-dim">MARKET HOURS SHOWN FOR</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {MARKETS.map((m) => (
              <li
                key={m}
                className="rounded-full border border-line px-3.5 py-1.5 text-[12.5px] text-ink"
              >
                {m}
              </li>
            ))}
          </ul>
        </Reveal>
        <ItemGrid items={TRADAETHREX_FACTS} cols={2} numbered={false} />
      </Section>

      <Section index="03" label="Important">
        <Reveal>
          <div className="glass rounded-[20px] p-7">
            <h2 className="text-[18px] font-semibold tracking-tight text-ink">
              Paper trading only. Not financial advice.
            </h2>
            <p className="mt-3 max-w-[720px] text-[14px] leading-relaxed text-muted">
              Tradaethrex is a research prototype. It places no real orders, prices in the
              app are delayed sample data, and nothing it shows is a recommendation to buy
              or sell any security. Do your own research and take independent advice
              before making any investment decision.
            </p>
          </div>
        </Reveal>
      </Section>

      <Section ruled={false}>
        <ProductClose
          title="Explore Tradaethrex."
          lede="Sign in to the app, or try the read-only demo from its sign-in page. For access or questions, get in touch."
          ctas={[
            { label: "Open Tradaethrex", href: TRADAETHREX.appUrl, external: true },
            TRADAETHREX.cta,
            { label: "All products", href: "/products" },
          ]}
        />
      </Section>
    </div>
  );
}
