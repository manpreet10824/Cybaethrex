"use client";

import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { BRAND, COMPANY, CONTACT, SOCIAL } from "@/lib/content";
import { tel } from "@/lib/format";
import { Logo } from "@/components/ui/Logo";
import { ConsentSettingsLink } from "@/components/layout/ConsentBanner";

const COLUMNS = [
  {
    title: "Services",
    links: [
      ["AI Security & AI Risk", "/services#ai-security"],
      ["Offensive Security & Testing", "/services#offensive"],
      ["Security Engineering", "/services#engineering"],
      ["Information Security & GRC", "/services#grc"],
      ["Technology Advisory", "/services#advisory"],
      ["All services", "/services"],
    ],
  },
  {
    title: "Firm",
    links: [
      ["About", "/about"],
      ["Products", "/products"],
      ["Industries", "/industries"],
      ["Insights", "/insights"],
      ["How we engage", "/services#engage"],
      ["Deliverables", "/services#deliverables"],
    ],
  },
  {
    title: "Training",
    links: [
      ["Cybaethrex Training", "/training"],
      ["Programmes", "/training#programmes"],
      ["Corporate training", "/training"],
      ["University programs", "/training#universities"],
    ],
  },
  {
    title: "Contact",
    links: [
      ["Start a conversation", "/contact"],
      ["Privacy policy", "/privacy"],
      ["Data deletion", "/data-deletion"],
      ["Terms of service", "/contact"],
      ["Responsible disclosure", "/responsible-disclosure"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-bg-deep">
      <div
        className="field-grid pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
      />
      <div className="relative mx-auto w-full max-w-[1240px] px-6 py-16 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_2.2fr]">
          <Reveal>
            <Logo height={36} />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted">
              {BRAND.positioning} AI risk, governance and technology advisory,
              delivered by senior practitioners.
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              {CONTACT.emails.map((e) => (
                <a
                  key={e}
                  href={`mailto:${e}`}
                  className="link-underline inline-flex items-center gap-2 text-[13px] text-muted transition-colors duration-200 hover:text-signal"
                >
                  <Mail size={13} strokeWidth={1.6} aria-hidden />
                  {e}
                </a>
              ))}
              {CONTACT.phones.map((t) => (
                <a
                  key={t}
                  href={tel(t)}
                  className="link-underline inline-flex items-center gap-2 text-[13px] text-muted transition-colors duration-200 hover:text-signal"
                >
                  <Phone size={13} strokeWidth={1.6} aria-hidden />
                  {t}
                </a>
              ))}
            </div>

            <ul className="mt-5 flex gap-2.5" aria-label="Cybaethrex on social media">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Cybaethrex on ${s.label} (opens in a new tab)`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-signal hover:text-signal"
                  >
                    <SocialIcon name={s.label} />
                  </a>
                </li>
              ))}
            </ul>

            <address className="mt-8 border-t border-line pt-6 text-[12.5px] not-italic leading-relaxed text-muted-dim">
              <p className="eyebrow mb-3">Company</p>
              <p className="text-muted">{COMPANY.legalName}</p>
              {COMPANY.registrationNumber ? (
                <p>Registration no. {COMPANY.registrationNumber}</p>
              ) : null}
              {COMPANY.registeredAddress ? <p>{COMPANY.registeredAddress}</p> : null}
              <ul className="mt-3 flex flex-col gap-1.5">
                {COMPANY.directors.map((d) => (
                  <li key={d.name}>
                    <span className="text-muted">{d.name}</span>, {d.role} ·{" "}
                    <a
                      href={tel(d.phone)}
                      className="link-underline transition-colors duration-200 hover:text-signal"
                    >
                      {d.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </address>
          </Reveal>

          <RevealGroup className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4" each={0.07}>
            {COLUMNS.map((col) => (
              <Reveal key={col.title}>
                <p className="eyebrow mb-4">{col.title}</p>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map(([label, href]) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="link-underline text-[13px] text-muted transition-colors duration-200 hover:text-ink"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                  {col.title === "Contact" ? (
                    <li>
                      <ConsentSettingsLink className="link-underline text-[13px] text-muted transition-colors duration-200 hover:text-ink" />
                    </li>
                  ) : null}
                </ul>
              </Reveal>
            ))}
          </RevealGroup>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-[11px] tracking-[0.12em] text-muted-dim">
            © {new Date().getFullYear()} {BRAND.legalName.toUpperCase()} · {CONTACT.location.toUpperCase()}
          </p>
          <p className="mono text-[11px] tracking-[0.12em] text-muted-dim">
            ASSESS · ADVISE · ARCHITECT · ASSURE
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Brand marks drawn inline: lucide no longer ships brand icons. */
function SocialIcon({ name }: { name: "LinkedIn" | "Instagram" }) {
  if (name === "LinkedIn") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.76v5.69h-4v-5.04c0-1.2-.02-2.75-1.7-2.75-1.7 0-1.95 1.3-1.95 2.66v5.13h-4v-11Z" />
      </svg>
    );
  }
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
