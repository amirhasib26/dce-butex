"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowRight, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useApp } from "@/components/AppProviders";
import { RESEARCH_DOMAINS } from "@/data/site-data";
import type { ResearchDomainId } from "@/lib/types";

export default function ResearchPage() {
  const { cms } = useApp();
  const [domain, setDomain] = useState<ResearchDomainId | "all">("all");
  const [status, setStatus] = useState<"all" | "ongoing" | "completed" | "published">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cms.research.filter((item) => {
      if (domain !== "all" && item.domain !== domain) return false;
      if (status !== "all" && item.status !== status) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.authors.some((a) => a.toLowerCase().includes(q)) ||
        item.keywords.some((k) => k.toLowerCase().includes(q)) ||
        (item.doi ?? "").toLowerCase().includes(q)
      );
    });
  }, [cms.research, domain, status, query]);

  return (
    <>
      <PageHero
        eyebrow="Research & Innovation Repository"
        title="Dyes, Polymers, Process Engineering & Sustainability"
        lead="A searchable repository of documented DCE research projects and peer-reviewed publications with verified DOIs and source references—connecting fundamental colour chemistry to Bangladesh's industrial transformation."
        breadcrumbs={[{ label: "Research & Innovation" }]}
      />

      {/* Five Research Domains overview */}
      <section className="section section-white" style={{ paddingTop: 52, paddingBottom: 52 }}>
        <div className="container">
          <div className="grid-3" style={{ gap: 16 }}>
            {RESEARCH_DOMAINS.map((d) => {
              const count = cms.research.filter((r) => r.domain === d.id).length;
              const active = domain === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDomain(active ? "all" : d.id)}
                  className="editorial-card"
                  style={{
                    padding: "20px",
                    textAlign: "left",
                    borderColor: active ? "var(--color-copper)" : undefined,
                    backgroundColor: active ? "#F8F0E7" : "#FFFFFF",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--color-copper-dark)" }}>
                      {count} {count === 1 ? "ITEM" : "ITEMS"}
                    </span>
                    {active && <span className="badge badge-review">Filtered</span>}
                  </div>
                  <h2 className="font-serif" style={{ fontSize: "1.18rem", marginBottom: 6 }}>{d.title}</h2>
                  <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>{d.description}</p>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setDomain("all");
                setStatus("all");
                setQuery("");
              }}
              style={{
                border: "1px dashed var(--border-strong)",
                padding: "20px",
                textAlign: "left",
                background: "var(--color-ivory-tint)",
              }}
            >
              <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>ALL DOMAINS</span>
              <div className="font-serif" style={{ fontSize: "1.18rem", marginTop: 6, marginBottom: 6 }}>
                Show Full Repository ({cms.research.length})
              </div>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>Clear active domain, status, and keyword filters.</p>
            </button>
          </div>
        </div>
      </section>

      {/* Repository Filter & Listing */}
      <section className="section section-ivory">
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {(["all", "ongoing", "completed", "published"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatus(s)}
                  className={`tab-btn ${status === s ? "tab-btn-active" : ""}`}
                >
                  {s === "all" ? "All Status" : s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
            <div style={{ position: "relative", minWidth: 260, flex: "0 1 340px" }}>
              <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
              <input
                type="search"
                className="input"
                style={{ paddingLeft: 36 }}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, author, keyword, DOI…"
                aria-label="Search research repository"
              />
            </div>
          </div>

          <p className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-muted)", marginBottom: 20 }}>
            Showing {filtered.length} of {cms.research.length} verified/referenced records
          </p>

          {filtered.length === 0 ? (
            <div className="editorial-panel" style={{ textAlign: "center", padding: "48px 24px" }}>
              <p style={{ color: "var(--text-muted)", marginBottom: 14 }}>No research records match your filter criteria.</p>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => { setDomain("all"); setStatus("all"); setQuery(""); }}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {filtered.map((item) => {
                const domainLabel = RESEARCH_DOMAINS.find((d) => d.id === item.domain)?.title ?? item.domain;
                return (
                  <article key={item.slug} className="editorial-card" style={{ padding: "24px 28px" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginBottom: 10 }}>
                      <span className={`badge ${item.status === "ongoing" ? "badge-ongoing" : "badge-completed"}`}>
                        {item.status}
                      </span>
                      <span className="badge">{item.type}</span>
                      <span className={`badge ${item.verificationStatus === "verified" ? "badge-verified" : "badge-review"}`}>
                        {item.verificationStatus === "verified" ? "Verified" : "Pending Review"}
                      </span>
                      <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginLeft: "auto" }}>
                        {item.year} · {domainLabel}
                      </span>
                    </div>

                    <h3 className="font-serif" style={{ fontSize: "1.32rem", lineHeight: 1.3, marginBottom: 8 }}>
                      <Link href={`/research/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <div style={{ fontSize: "0.84rem", color: "var(--color-teal)", fontWeight: 500, marginBottom: 8 }}>
                      {item.authors.join(", ")}
                    </div>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 12 }}>
                      {item.summary}
                    </p>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: 14 }}>
                      <strong>Source / Venue:</strong> {item.venueOrGrant}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
                      <Link href={`/research/${item.slug}`} className="text-link">
                        Open Research Detail Page <ArrowRight size={14} />
                      </Link>
                      {item.doi && (
                        <a
                          href={`https://doi.org/${item.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono"
                          style={{ fontSize: "0.74rem", color: "var(--color-teal)", display: "inline-flex", alignItems: "center", gap: 4, textDecoration: "underline" }}
                        >
                          DOI: {item.doi} <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
