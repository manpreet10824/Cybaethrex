import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/HomeHero";
import { Work, TrainingBridge, CTA } from "@/components/sections/HomeSections";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { Products } from "@/components/sections/Products";
import { Bento } from "@/components/sections/Bento";
import { AISecurity } from "@/components/sections/AISecurity";
import { Methodology } from "@/components/sections/Methodology";
import { JsonLd } from "@/components/seo/JsonLd";
import { COMPANY, CONTACT, ENGAGEMENT, SOCIAL } from "@/lib/content";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  ORGANIZATION_ID,
  SITE_URL,
  absoluteUrl,
  pageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
});

/**
 * Organization record for search engines and platform verifiers, on the
 * homepage only. Static data from content.ts.
 */
const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: COMPANY.legalName,
  legalName: COMPANY.legalName,
  alternateName: "Cybaethrex",
  url: SITE_URL,
  // the charcoal wordmark: search engines show logos on a white ground
  logo: absoluteUrl("/cybaethrex-logo-light.png"),
  email: CONTACT.emails[0],
  telephone: CONTACT.phones,
  ...(COMPANY.registeredAddress
    ? { address: { "@type": "PostalAddress", streetAddress: COMPANY.registeredAddress } }
    : {}),
  sameAs: SOCIAL.map((s) => s.href),
  founder: COMPANY.directors.map((d) => ({
    "@type": "Person",
    name: d.name,
    jobTitle: d.role,
    image: absoluteUrl(d.photo),
  })),
};

/**
 * The numbered spine is generated, not typed. Hand-written indices had drifted
 * badly, 02 appeared twice and 05 three times, which undoes the one thing
 * the numbering exists for. Reordering the page now renumbers it for free.
 */
function spine() {
  let n = 0;
  return () => String(++n).padStart(2, "0");
}

export default function Home() {
  const next = spine();

  return (
    <div className="relative">
      <JsonLd data={ORGANIZATION} />
      <div
        className="field-grid pointer-events-none fixed inset-0 -z-50 opacity-25 [mask-image:radial-gradient(80%_60%_at_50%_40%,black,transparent)]"
        aria-hidden
      />

      <HomeHero />

      {/* what the practice is → what that covers → how it runs → proof → the lead practice */}
      <Bento index={next()} />
      <ServiceCards index={next()} />
      <Products index={next()} />

      <Methodology
        id="method"
        index={next()}
        eyebrow="How we work"
        title="Assess. Advise. Architect. Assure."
        lede="One continuous engagement model. Each stage hands the next something real, and the last one hands you evidence."
        stages={ENGAGEMENT}
      />

      <Work index={next()} />
      <AISecurity index={next()} />

      <TrainingBridge />
      <CTA />
    </div>
  );
}
