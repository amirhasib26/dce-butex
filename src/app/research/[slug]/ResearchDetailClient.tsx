"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Copy, Check, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useApp } from "@/components/AppProviders";
import { RESEARCH_DOMAINS } from "@/data/site-data";

export function ResearchDetailClient({ slug }: { slug: string }) {
  const { cms } = useApp();
  const [copied, setCopied] = useState(false);

  const item = cms.research.find((r) => r.slug === slug);

  if (!item) {
    return (
      <>
        <PageHero
          eyebrow="Research Record"
          title="Record not found"
          lead="The requested research publication or project slug could not be located in the current repository."
          breadcrumbs={[{ label: "Research", href: "/research" }, { label: "Not Found" }]}
        />
        <section className="section section-ivory">
          <div className="container">
            <Link href="/research" className="btn btn-primary">
              <ArrowLeft size={15} /> Back to Research Repository
            </Link>
          </div>
        </section>
      </>
    );
  }

  const domain = RESEARCH_DOMAINS.find((d) => d.id === item.domain);
  const citation = `${item.authors.join(", ")} (${item.year}). "${item.title}." ${item.venueOrGrant}.${item.doi ? ` https://doi.org/${item.doi}` : ""}`;

  const copyCitation = async () => {
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      <PageHero
        eyebrow={`${domain?.title ?? "Research"} · ${item.status.toUpperCase()} · ${item.year}`}
        title={item.title}
        lead={item.summary}
        breadcrumbs={[{ label: "Research", href: "/research" }, { label: item.type.toUpperCase() }]}
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="detail-layout">
            <div style={{ minWidth: 0 }}>
              <div className="editorial-panel" style={{ background: "#FFFFFF", padding: "32px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                  <span className={`badge ${item.status === "ongoing" ? "badge-ongoing" : "badge-completed"}`}>{item.status}</span>
                  <span className="badge">{item.type}</span>
                  <span className={`badge ${item.verificationStatus === "verified" ? "badge-verified" : "badge-review"}`}>
                    {item.verificationStatus === "verified" ? "Verified Public Source" : "Flagged for Review"}
                  </span>
                </div>

                <div className="prose">
                  <h2>Overview &amp; Technical Notes</h2>
                  <p>{item.summary}</p>
                  <ul>
                    {item.details.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                  <h3>Suggested Citation</h3>
                  <div className="equation-box" style={{ fontSize: "0.84rem", whiteSpace: "pre-wrap" }}>
                    {citation}
                  </div>
                  <button type="button" onClick={copyCitation} className="btn btn-outline btn-sm">
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Citation Copied" : "Copy Citation"}
                  </button>
                </div>
              </div>
            </div>

            <aside style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div className="editorial-panel" style={{ background: "#FFFFFF" }}>
                <span className="font-mono" style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-copper-dark)" }}>
                  Metadata
                </span>
                <dl style={{ marginTop: 14, display: "grid", gap: 12, fontSize: "0.88rem" }}>
                  <div>
                    <dt className="font-mono" style={{ fontSize: "0.66rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Authors / Investigators</dt>
                    <dd style={{ marginTop: 3, fontWeight: 500 }}>{item.authors.join(", ")}</dd>
                  </div>
                  <div>
                    <dt className="font-mono" style={{ fontSize: "0.66rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Venue / Grant</dt>
                    <dd style={{ marginTop: 3 }}>{item.venueOrGrant}</dd>
                  </div>
                  <div>
                    <dt className="font-mono" style={{ fontSize: "0.66rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Year / Period</dt>
                    <dd style={{ marginTop: 3 }}>{item.year}</dd>
                  </div>
                  {item.doi && (
                    <div>
                      <dt className="font-mono" style={{ fontSize: "0.66rem", color: "var(--text-muted)", textTransform: "uppercase" }}>DOI</dt>
                      <dd style={{ marginTop: 3 }}>
                        <a
                          href={`https://doi.org/${item.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "var(--color-teal)", textDecoration: "underline", wordBreak: "break-all", display: "inline-flex", alignItems: "center", gap: 4 }}
                        >
                          {item.doi} <ExternalLink size={12} />
                        </a>
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="font-mono" style={{ fontSize: "0.66rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Keywords</dt>
                    <dd style={{ marginTop: 6, display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {item.keywords.map((k) => (
                        <span key={k} className="badge">{k}</span>
                      ))}
                    </dd>
                  </div>
                </dl>
                <div style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid var(--border-hairline)" }}>
                  <a href={item.sourceRef} target="_blank" rel="noopener noreferrer" className="text-link">
                    Verify Source Record <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              <Link href="/research" className="btn btn-outline">
                <ArrowLeft size={15} /> Back to Repository
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
