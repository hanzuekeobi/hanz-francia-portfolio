"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import {
  EDUCATION_CERTIFICATIONS,
  RECOGNITION_LEADERSHIP,
  type CredentialItem,
} from "@/data/portfolio";

function ExpandableLedgerColumn({
  columnIndex,
  heading,
  accentWord,
  items,
  defaultExpandedId,
}: {
  columnIndex: string;
  heading: string;
  accentWord: string;
  items: CredentialItem[];
  defaultExpandedId: string;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(defaultExpandedId);

  return (
    <div>
      <div className="mb-5 flex items-baseline justify-between border-b-2 border-[#0F172A] pb-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-primary)]">
            {columnIndex}
          </p>
          <h3 className="font-editorial mt-1 text-2xl font-bold text-[var(--text-primary)]">
            {heading}{" "}
            <span className="font-serif-editorial font-normal italic text-[var(--accent-primary)]">
              {accentWord}
            </span>
          </h3>
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          {String(items.length).padStart(2, "0")}
        </span>
      </div>

      <ol className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
        {items.map((item, idx) => {
          const isOpen = expandedId === item.id;

          return (
            <li key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedId((prev) => (prev === item.id ? null : item.id))}
                className="group flex w-full cursor-pointer items-start justify-between gap-4 py-5 text-left"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
                    <span className="text-[var(--accent-primary)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="uppercase tracking-wider text-[var(--text-muted)]">
                      {item.tag}
                    </span>
                    <span className="text-[var(--border-hairline)]">•</span>
                    <span className="text-[var(--text-muted)]">{item.period}</span>
                  </div>

                  <h4 className="font-editorial mt-1.5 text-lg font-bold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                    {item.title}
                  </h4>

                  <p className="mt-0.5 text-sm font-medium text-[var(--text-muted)]">
                    {item.organization}
                  </p>
                </div>

                <span
                  className={`mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? "border-[#0F172A] bg-[#0F172A] text-white"
                      : "border-[var(--border-hairline)] bg-white text-[#0F172A] group-hover:border-[#0284C7] group-hover:text-[#0284C7]"
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </span>
              </button>

              {isOpen && (
                <div className="pb-5 pl-0 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.detail}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function CredentialsLedger() {
  return (
    <section id="credentials" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-primary)]">
            Experience, Recognition &amp; Credentials
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Verified{" "}
            <span className="font-serif-editorial font-normal italic text-[var(--accent-primary)]">
              Record &amp; Credentials
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <ExpandableLedgerColumn
            columnIndex="Column 01"
            heading="Recognition &"
            accentWord="Leadership"
            items={RECOGNITION_LEADERSHIP}
            defaultExpandedId={RECOGNITION_LEADERSHIP[0].id}
          />

          <ExpandableLedgerColumn
            columnIndex="Column 02"
            heading="Education,"
            accentWord="Certs & Affiliations"
            items={EDUCATION_CERTIFICATIONS}
            defaultExpandedId={EDUCATION_CERTIFICATIONS[0].id}
          />
        </div>
      </div>
    </section>
  );
}
