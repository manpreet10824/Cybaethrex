import type { Metadata } from "next";
import { Heading, PageHero, Section, Stat } from "@/components/ui/Layout";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { CTA, Credibility } from "@/components/sections/HomeSections";
import { BRAND, CERTIFICATIONS, COMPANY, CONTACT, PROOF } from "@/lib/content";
import { tel } from "@/lib/format";
import { IDENTITY, PRACTICE } from "@/lib/site";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About · Cybaethrex",
  description:
    "A founder-led security consulting practice built around AI risk, governance and technology advisory. Cyber, Aethics, Rex.",
};

export default function AboutPage() {
  return (
    <div className="relative">
      <PageHero
        eyebrow="About"
        title={
          <>
            Security advice you can{" "}
            <span className="text-signal">act on</span>, from people who have
            done the work.
          </>
        }
        lede="Cybaethrex is a security consulting practice built around AI risk, governance and technology advisory. The name is Cyber, Aethics and Rex, security practised with ethics at the front."
        meta={[
          { label: "Model", value: "Founder-led" },
          { label: "Lead practice", value: "AI Security" },
          { label: "Delivery", value: "Senior, direct" },
          { label: "Reach", value: "Global · remote-first" },
        ]}
      />

      <Section index="01" label="In plain terms">
        <Heading
          title="What we are, and what we do."
          lede="Security consulting is a crowded word. Here is exactly what it means here, including the parts we decline."
        />
        <RevealGroup
          as="div"
          each={0.08}
          className="mt-12 grid gap-4 lg:grid-cols-3"
        >
          {[IDENTITY.what, IDENTITY.do, IDENTITY.notDo].map((it, i) => (
            <Reveal key={it.label} className="h-full">
              <div className="glass flex h-full flex-col rounded-[20px] p-7">
                <div className="flex items-center gap-3">
                  <span className="mono text-[11px] tracking-[0.2em] text-signal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="eyebrow">{it.label}</span>
                </div>
                <p className="mt-6 text-[14.5px] leading-relaxed text-muted">
                  {it.body}
                </p>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </Section>

      <Section index="02" label="Why we exist">
        <Heading
          title="Most security reports are read once and filed."
          lede="They describe issues rather than consequences, and leave the reader to work out what to do on Monday morning."
        />
        <Reveal className="mt-10 max-w-2xl">
          <p className="text-[15px] leading-relaxed text-muted">
            We work the other way round: establish what an adversary can
            actually reach, translate it into decisions with costs attached,
            design the fix at the level of root cause, and then prove it holds.
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">
            That sequence: assess, advise, architect, assure, is the whole
            method. It is deliberately unglamorous, and it is the reason clients
            can show our work to an auditor rather than filing it.
          </p>
          <p className="mono mt-8 text-[11px] tracking-[0.16em] text-muted-dim">
            {BRAND.etymology.join(" · ").toUpperCase()}
          </p>
        </Reveal>
      </Section>

      <Section index="03" label="How we practise" tone="raised">
        <Heading
          title="Small, senior, and honest about scope."
          lede="The operating model is the product. These four choices decide what an engagement is worth."
        />
        <RevealGroup as="div" each={0.07} className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {PRACTICE.model.map((m, i) => (
            <Reveal key={m.title}>
              <div className="flex gap-5">
                <span className="mono pt-1 text-[10px] tracking-[0.18em] text-muted-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-[15px] font-medium tracking-tight text-ink">
                    {m.title}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                    {m.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </Section>

      <Section id="leadership" index="04" label="Leadership">
        <Heading
          title="Who is accountable."
          lede={`${COMPANY.legalName} is run by its directors, who also lead the engagements. If you need to reach the people responsible for the company, these are they.`}
          size="sm"
        />
        <RevealGroup as="ul" each={0.08} className="mt-10 grid gap-4 sm:grid-cols-2">
          {COMPANY.directors.map((d) => (
            <Reveal key={d.name} as="li" className="h-full">
              <article className="glass flex h-full flex-col rounded-[20px] p-7">
                <div className="flex items-center gap-5">
                  <Image
                    src={d.photo}
                    alt={`Portrait of ${d.name}, ${d.role} of ${COMPANY.legalName}`}
                    width={480}
                    height={600}
                    sizes="96px"
                    className="h-[120px] w-24 shrink-0 rounded-[14px] border border-line object-cover"
                  />
                  <div>
                    <p className="eyebrow">{d.role}</p>
                    <h3 className="mt-3 text-[22px] tracking-[-0.02em]">{d.name}</h3>
                  </div>
                </div>
                <dl className="mt-6 flex flex-col gap-2 border-t border-line pt-5 text-[13.5px]">
                  <div className="flex gap-3">
                    <dt className="mono w-14 shrink-0 text-[10px] leading-6 tracking-[0.16em] text-muted-dim">
                      PHONE
                    </dt>
                    <dd>
                      <a
                        href={tel(d.phone)}
                        className="link-underline text-muted transition-colors duration-200 hover:text-signal"
                      >
                        {d.phone}
                      </a>
                    </dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="mono w-14 shrink-0 text-[10px] leading-6 tracking-[0.16em] text-muted-dim">
                      EMAIL
                    </dt>
                    <dd>
                      <a
                        href={`mailto:${CONTACT.emails[0]}`}
                        className="link-underline text-muted transition-colors duration-200 hover:text-signal"
                      >
                        {CONTACT.emails[0]}
                      </a>
                    </dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          ))}
        </RevealGroup>
        {COMPANY.registrationNumber || COMPANY.registeredAddress ? (
          <Reveal className="mt-6">
            <p className="text-[12.5px] text-muted-dim">
              {COMPANY.legalName}
              {COMPANY.registrationNumber ? ` · Registration no. ${COMPANY.registrationNumber}` : ""}
              {COMPANY.registeredAddress ? ` · ${COMPANY.registeredAddress}` : ""}
            </p>
          </Reveal>
        ) : null}
      </Section>

      <Section index="05" label="Principles">
        <Heading title="Four rules we do not trade away." size="sm" />
        <RevealGroup as="ol" each={0.06} className="mt-10">
          {PRACTICE.principles.map((p, i) => (
            <Reveal key={p} as="li">
              <div className="flex items-baseline gap-6 border-b border-line py-5">
                <span className="mono text-[10px] tracking-[0.18em] text-signal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[16px] tracking-tight text-ink">{p}</span>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </Section>

      <Section index="06" label="Credentials">
        <Heading
          title="Certified where it counts."
          lede="Certifications are a floor, not a differentiator: but for AI governance work in particular, they are what lets us sign the assessment."
          size="sm"
        />
        <Reveal className="mt-10">
          <ul className="flex flex-wrap gap-2.5">
            {CERTIFICATIONS.map((c) => (
              <li
                key={c}
                className="mono rounded-full border border-line bg-surface/70 px-4 py-2 text-[11.5px] tracking-[0.1em] text-muted"
              >
                {c}
              </li>
            ))}
          </ul>
        </Reveal>

        <RevealGroup
          as="div"
          each={0.06}
          className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {PROOF.map((s) => (
            <Reveal key={s.label} className="h-full">
              <Stat value={s.value} label={s.label} note={s.note} />
            </Reveal>
          ))}
        </RevealGroup>
      </Section>

      <Credibility index="07" />

      <CTA
        title="Want to know if we are a fit?"
        line2="Ask us directly."
        body="We will tell you when a control is adequate, when an engagement is unnecessary, and when the honest answer is that you do not need us yet."
        secondary={{ label: "Read our perspectives", href: "/insights" }}
      />
    </div>
  );
}
