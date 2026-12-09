"use client";

import {
  EDUCATION_CERTIFICATIONS,
  RECOGNITION_LEADERSHIP,
  type CredentialItem,
} from "@/data/portfolio";

function LedgerColumn({
  index,
  heading,
  items,
}: {
  index: string;
  heading: string;
  items: CredentialItem[];
}) {
  return (
    <div className="editorial-card p-6 sm:p-7">
      <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-primary)]">
            {index}
          </p>
          <h3 className="font-editorial mt-1 text-xl font-bold text-[var(--text-primary)]">
            {heading}
          </h3>
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          {String(items.length).padStart(2, "0")} Entries
        </span>
      </div>

      <ol className="divide-y divide-[var(--border-hairline)]">
        {items.map((item) => (
          <li key={item.id} className="py-5 first:pt-5 last:pb-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="mode-badge px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                {item.tag}
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {item.period}
              </span>
            </div>

            <h4 className="font-editorial mt-2.5 text-base font-bold leading-snug text-[var(--text-primary)]">
              {item.title}
            </h4>

            <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
              {item.organization}
            </p>

            {item.detail && (
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {item.detail}
              </p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function CredentialsLedger() {
  return (
    <section id="credentials" className="border-t border-[var(--border-hairline)] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-primary)]">
            Experience, Recognition &amp; Credentials
          </p>
          <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Editorial Ledger
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
            Academic grounding in Computer Engineering paired with industry internship recognition,
            editorial leadership, and verified safety and cybersecurity credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
          <LedgerColumn
            index="Column 01"
            heading="Recognition & Leadership"
            items={RECOGNITION_LEADERSHIP}
          />
          <LedgerColumn
            index="Column 02"
            heading="Education, Certifications & Affiliations"
            items={EDUCATION_CERTIFICATIONS}
          />
        </div>
      </div>
    </section>
  );
}
