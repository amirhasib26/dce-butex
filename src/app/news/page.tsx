"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Calendar, ArrowRight, ArrowUpRight, AlertCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useApp } from "@/components/AppProviders";

export default function NewsPage() {
  const { cms } = useApp();
  const [cat, setCat] = useState<"All" | "Academic" | "Administrative" | "Research" | "Event">("All");

  const filtered = useMemo(
    () => cms.notices.filter((n) => cat === "All" || n.category === cat),
    [cms.notices, cat]
  );

  return (
    <>
      <PageHero
        eyebrow="News & Notices"
        title="Referenced Announcements & Academic Updates"
        lead="Every announcement below links back to its published BUTEX or official departmental source. This independent portal never publishes fabricated official notices."
        breadcrumbs={[{ label: "News & Notices" }]}
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="callout-info" style={{ marginBottom: 28 }}>
            <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              <strong>Notice Accuracy Policy:</strong> For binding academic deadlines, exam schedules, admission circulars, and official result sheets, always verify directly on{" "}
              <a href="https://www.butex.edu.bd/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>butex.edu.bd</a>.
            </span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {(["All", "Academic", "Administrative", "Research", "Event"] as const).map((c) => (
                <button key={c} type="button" onClick={() => setCat(c)} className={`tab-btn ${cat === c ? "tab-btn-active" : ""}`}>
                  {c}
                </button>
              ))}
            </div>
            <Link href="/admin" className="btn btn-outline btn-sm">
              Publish / Edit in CMS
            </Link>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {filtered.map((n) => (
              <article key={n.slug} className="editorial-card" style={{ padding: "24px 28px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <span className="badge">{n.category}</span>
                  <span className={`badge ${n.verificationStatus === "verified" ? "badge-verified" : "badge-review"}`}>
                    {n.verificationStatus === "verified" ? "Verified Link" : "Confirm Date"}
                  </span>
                  <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <Calendar size={12} /> {n.date}
                  </span>
                </div>
                <h2 className="font-serif" style={{ fontSize: "1.3rem", marginBottom: 8 }}>
                  <Link href={`/news/${n.slug}`}>{n.title}</Link>
                </h2>
                <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: 14 }}>{n.summary}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "center" }}>
                  <Link href={`/news/${n.slug}`} className="text-link">
                    Read Notice Details <ArrowRight size={14} />
                  </Link>
                  <a href={n.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-mono" style={{ fontSize: "0.74rem", color: "var(--color-teal)", display: "inline-flex", alignItems: "center", gap: 4, textDecoration: "underline" }}>
                    Source: {n.sourceName} <ArrowUpRight size={12} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
