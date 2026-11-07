"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ArrowLink, Heading, Section } from "@/components/ui/Layout";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { useCursorLight } from "@/lib/hooks";
import { PRODUCTS, type Product } from "@/lib/products";

/** Card link: internal routes use Link, external sites open in a new tab. */
function ProductCta({ p, className = "" }: { p: Product; className?: string }) {
  const Icon = p.cta.external ? ArrowUpRight : ArrowRight;
  const inner = (
    <>
      {p.cta.label}
      <Icon
        size={14}
        strokeWidth={2}
        className="transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-1"
        aria-hidden
      />
    </>
  );
  const cls = `group/cta inline-flex items-center gap-1.5 text-[13px] font-medium text-signal ${className}`;

  return p.cta.external ? (
    <a href={p.cta.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={p.cta.href} className={cls}>
      {inner}
    </Link>
  );
}

function ProductCard({ p }: { p: Product }) {
  const { ref, onPointerMove } = useCursorLight<HTMLElement>();
  const points = p.modules ? p.modules.map((m) => m.name) : (p.highlights ?? []);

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
            {points.map((s) => (
              <li key={s} className="flex items-start gap-3 text-[13px] text-muted">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden />
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <ProductCta p={p} />
            <Link
              href={`/products#${p.id}`}
              className="text-[12.5px] text-muted transition-colors duration-200 hover:text-signal"
            >
              Details<span className="sr-only"> about {p.name}</span>
            </Link>
          </div>
        </article>
      </div>
    </Reveal>
  );
}

/** Homepage block: the two products, linking through to /products. */
export function Products({ index }: { index: string }) {
  return (
    <Section id="products" index={index} label="Products">
      <Heading
        title="Products we build and run."
        lede="Alongside the consulting practice, we build our own software: a security platform for scanning and testing, and a tool that automates social media marketing."
      />

      <RevealGroup as="div" each={0.08} className="mt-12 grid gap-5 lg:grid-cols-2">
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

export { ProductCta };
