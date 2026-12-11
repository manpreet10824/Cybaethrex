"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ArrowLink, Heading, Section } from "@/components/ui/Layout";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { useCursorLight } from "@/lib/hooks";
import { PRODUCTS, type Item, type Product } from "@/lib/products";

type Cta = { label: string; href: string; external?: boolean };

/** Internal routes use Link; external sites open in a new tab. */
export function ProductCta({
  cta,
  tone = "signal",
  className = "",
}: {
  cta: Cta;
  tone?: "signal" | "muted";
  className?: string;
}) {
  const Icon = cta.external ? ArrowUpRight : ArrowRight;
  const inner = (
    <>
      {cta.label}
      <Icon
        size={14}
        strokeWidth={2}
        className="transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-1"
        aria-hidden
      />
    </>
  );
  const cls = `group/cta inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors duration-200 ${
    tone === "signal" ? "text-signal" : "text-muted hover:text-signal"
  } ${className}`;

  return cta.external ? (
    <a href={cta.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={cta.href} className={cls}>
      {inner}
    </Link>
  );
}

function Dot() {
  return <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden />;
}

export function ProductCard({ p }: { p: Product }) {
  const { ref, onPointerMove } = useCursorLight<HTMLElement>();

  return (
    <Reveal className="h-full">
      <div className="grad-frame h-full">
        <article
          ref={ref}
          onPointerMove={onPointerMove}
          className="cursor-light group relative flex h-full flex-col p-7"
        >
          <p className="mono text-[10px] tracking-[0.2em] text-muted-dim">
            {p.category.toUpperCase()}
          </p>
          <h3 className="mt-4 text-[26px] font-semibold tracking-tight text-ink">
            {p.name}
          </h3>
          <p className="mt-3 text-[15px] font-medium leading-snug text-signal">
            {p.tagline}
          </p>
          <p className="mt-4 text-[13.5px] leading-relaxed text-muted">
            {p.description}
          </p>

          <ul className="mt-6 flex flex-1 flex-col gap-2.5 border-t border-line pt-5">
            {p.points.map((s) => (
              <li key={s} className="flex items-start gap-3 text-[13px] text-muted">
                <Dot />
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <ProductCta cta={{ label: `Explore ${p.name}`, href: p.href }} />
            <ProductCta cta={p.cta} tone="muted" />
          </div>
        </article>
      </div>
    </Reveal>
  );
}

/**
 * Hero buttons on a product page: a prominent "Open <Product>" that goes to
 * the product's app, and a quieter secondary link. Same tab on purpose: the
 * app is the product, not a side trip.
 */
export function ProductHeroActions({ p }: { p: Product }) {
  return (
    <>
      <a
        href={p.appUrl}
        className="btn-glow group/open inline-flex items-center gap-2 rounded-xl bg-signal px-6 py-3.5 text-[14px] font-semibold text-[var(--on-signal)] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[var(--signal-hover)] active:scale-[0.97]"
      >
        Open {p.name}
        <ArrowUpRight
          size={15}
          strokeWidth={2}
          className="transition-transform duration-200 group-hover/open:translate-x-0.5 group-hover/open:-translate-y-0.5"
          aria-hidden
        />
      </a>
      <Link
        href={p.cta.href}
        className="inline-flex items-center gap-2 rounded-xl border border-line px-6 py-3.5 text-[14px] font-medium text-ink transition-colors duration-200 hover:border-signal hover:text-signal"
      >
        {p.cta.label}
      </Link>
    </>
  );
}

/** Homepage block: the products, linking through to their pages. */
export function Products({ index }: { index: string }) {
  return (
    <Section id="products" index={index} label="Products">
      <Heading
        title="Products we build and run."
        lede="Alongside the consulting practice, we build our own software: Aethrex, a unified security and AI security platform; MarkeTrex, an AI marketing agent for social media that keeps your team in control; and Tradaethrex, AI trading research with rule-based risk control, on paper trading only."
      />

      <RevealGroup as="div" each={0.08} className="mt-12 grid gap-5 lg:grid-cols-3">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </RevealGroup>

      <Reveal className="mt-10">
        <ArrowLink href="/products">See all products</ArrowLink>
      </Reveal>
    </Section>
  );
}

/** Numbered grid of name/body items, used across the product pages. */
export function ItemGrid({
  items,
  cols = 2,
  numbered = true,
}: {
  items: Item[];
  cols?: 2 | 3 | 4;
  numbered?: boolean;
}) {
  const grid =
    cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";
  return (
    <RevealGroup as="div" each={0.06} className={`mt-12 grid gap-4 ${grid}`}>
      {items.map((it, i) => (
        <Reveal key={it.name} className="h-full">
          <article className="glass svc-card flex h-full flex-col rounded-[20px] p-6">
            {numbered ? (
              <span className="mono text-[11px] tracking-[0.2em] text-signal">
                {String(i + 1).padStart(2, "0")}
              </span>
            ) : null}
            <h3 className={`${numbered ? "mt-4" : ""} text-[16.5px] font-semibold tracking-tight text-ink`}>
              {it.name}
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">{it.body}</p>
          </article>
        </Reveal>
      ))}
    </RevealGroup>
  );
}

/** A plain list of capability rows inside one glass panel. */
export function CapabilityList({ items }: { items: Item[] }) {
  return (
    <RevealGroup
      as="ul"
      each={0.03}
      className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2"
    >
      {items.map((it) => (
        <Reveal key={it.name} as="li" className="bg-bg sm:odd:last:col-span-2">
          <div className="flex h-full items-start gap-3 bg-surface/60 px-5 py-4">
            <Dot />
            <div>
              <p className="text-[14px] font-medium text-ink">{it.name}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">{it.body}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </RevealGroup>
  );
}

/** Closing block on each product page: demo request plus any secondary link. */
export function ProductClose({
  title,
  lede,
  ctas,
}: {
  title: string;
  lede: string;
  ctas: Cta[];
}) {
  return (
    <Reveal>
      <div className="grad-frame">
        <div className="flex flex-col gap-6 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] leading-tight tracking-tight">{title}</h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{lede}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {ctas.map((c, i) => (
              <ProductCta key={c.href} cta={c} tone={i === 0 ? "signal" : "muted"} className={i === 0 ? "text-[14px]" : ""} />
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
