import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { Heading, PageHero, Section } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import { CTA } from "@/components/sections/HomeSections";
import { BRAND, CONTACT } from "@/lib/content";

/*
 * TODO(legal review): placeholder terms of website use, written to be
 * conservative and generic. They have NOT been reviewed by a lawyer. Before
 * relying on them, have counsel confirm or replace every section, add the
 * governing law and jurisdiction, and decide whether client engagements need
 * separate terms (they are normally covered by a signed contract, which is
 * what section 03 assumes). Remove the draft notice once approved, and update
 * UPDATED and the /terms date in src/app/sitemap.ts.
 */

export const metadata: Metadata = pageMetadata({
  title: "Terms of service · Cybaethrex",
  description:
    "The terms that apply when you use the Cybaethrex website: use of content, enquiries, links to other sites, liability and how to contact us.",
  path: "/terms",
});

const UPDATED = "13 November 2026";

const email = CONTACT.emails[0];

const SECTIONS: { label: string; title: string; body: string[] }[] = [
  {
    label: "About these terms",
    title: "Who we are, and what these terms cover.",
    body: [
      `This website is operated by ${BRAND.legalName} ("Cybaethrex", "we", "us"). These terms apply to your use of this website. By using it you agree to them; if you do not agree, please do not use the site.`,
      "How we handle personal information is explained separately in our privacy policy.",
    ],
  },
  {
    label: "Using the site",
    title: "Use it lawfully, and do not attack it.",
    body: [
      "You may browse the site and share links to it. You must not use it in a way that breaks the law, interferes with its operation or other visitors, or attempts to gain unauthorised access to any system.",
      "Security research on our systems is welcome under the rules in our responsible disclosure policy, which sets out what is in scope and the safe harbour that applies to good-faith research.",
    ],
  },
  {
    label: "Information on the site",
    title: "General information, not professional advice.",
    body: [
      "The content on this site, including our insights, describes our services and our views in general terms. It is not advice for your specific situation and should not be relied on as such. Any engagement is governed by the written agreement we sign with you, not by the content of this website.",
      "We keep the site accurate and current, but we do not guarantee that every page is complete or up to date at all times.",
    ],
  },
  {
    label: "Intellectual property",
    title: "Our content stays ours.",
    body: [
      `The text, design, logos and other material on this site belong to ${BRAND.legalName} or its licensors. You may view and share it for your own reference; you may not copy, republish or use it commercially without our written permission.`,
      "Product and company names of third parties mentioned on the site belong to their respective owners.",
    ],
  },
  {
    label: "Enquiries",
    title: "Sending us a message does not create an engagement.",
    body: [
      "Contacting us through the site starts a conversation. It does not create a client relationship or any obligation on either side until a written agreement is signed.",
      "Please do not send confidential or sensitive information through the contact form until we have agreed how it will be handled.",
    ],
  },
  {
    label: "Links to other sites",
    title: "We are not responsible for other sites.",
    body: [
      "The site links to other websites and services, including our product sites and social media profiles. We do not control them and are not responsible for their content or practices.",
    ],
  },
  {
    label: "Liability",
    title: "Limits on our liability.",
    body: [
      "To the extent the law allows, we are not liable for any loss arising from your use of, or inability to use, this website or from reliance on its content. Nothing in these terms limits liability that cannot be limited by law.",
    ],
  },
  {
    label: "Changes and contact",
    title: "If these terms change.",
    body: [
      "We may update these terms from time to time; the date at the top of this page shows when they last changed. These terms are governed by the laws of the jurisdiction in which Cybaethrex Private Limited is registered.",
      `Questions about these terms: ${email}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="relative">
      <JsonLd data={breadcrumbSchema([{ name: "Terms of service", path: "/terms" }])} />
      <PageHero
        eyebrow="Terms of service"
        title={
          <>
            Terms of <span className="text-signal">website use.</span>
          </>
        }
        lede={`The terms that apply when you use the ${BRAND.name} website. Client engagements are covered by the written agreement signed for each one.`}
        meta={[
          { label: "Last updated", value: UPDATED },
          { label: "Status", value: "Draft, under legal review" },
          { label: "Contact", value: email },
          { label: "Operator", value: BRAND.legalName },
        ]}
      />

      <Section index="00" label="Draft notice">
        <Reveal className="max-w-2xl">
          <p className="rounded-xl border border-line px-5 py-4 text-[14px] leading-relaxed text-muted">
            These terms are a draft and are being reviewed. If anything here
            is unclear, or you need a signed copy of terms for an engagement,
            email{" "}
            <a href={`mailto:${email}`} className="link-underline text-signal">
              {email}
            </a>
            .
          </p>
        </Reveal>
      </Section>

      {SECTIONS.map((s, i) => (
        <Section
          key={s.label}
          index={String(i + 1).padStart(2, "0")}
          label={s.label}
          tone={i % 2 === 0 ? "raised" : "default"}
        >
          <Heading title={s.title} size="sm" />
          <Reveal className="mt-8 max-w-2xl">
            {s.body.map((p, k) => (
              <p
                key={k}
                className={`text-[15px] leading-relaxed text-muted ${k ? "mt-5" : ""}`}
              >
                {p}
              </p>
            ))}
          </Reveal>
        </Section>
      ))}

      <Section index="09" label="Related">
        <Reveal className="flex flex-wrap gap-x-8 gap-y-3 text-[14px]">
          <Link href="/privacy" className="link-underline text-signal">
            Privacy policy
          </Link>
          <Link href="/responsible-disclosure" className="link-underline text-signal">
            Responsible disclosure
          </Link>
          <Link href="/data-deletion" className="link-underline text-signal">
            Data deletion
          </Link>
        </Reveal>
      </Section>

      <CTA
        eyebrow="Questions"
        title="Something here unclear?"
        line2="Ask us directly."
        body={`Email ${email} and a person will reply ${CONTACT.responseTime}.`}
        primary={{ label: "Email us", href: `mailto:${email}` }}
        secondary={{ label: "Privacy policy", href: "/privacy" }}
      />
    </div>
  );
}
