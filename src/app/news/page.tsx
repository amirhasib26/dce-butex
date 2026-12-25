"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Calendar, ArrowRight, ArrowUpRight, AlertCircle, RefreshCw, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useApp } from "@/components/AppProviders";
import verifiedFeed from "@/data/verified-feed.json";

export default function NewsPage() {
  const { cms } = useApp();
  const [cat, setCat] = useState<"All" | "Academic" | "Administrative" | "Research" | "Event">("All");

  const filtered = useMemo(
    () => cms.notices.filter((n) => cat === "All" || n.category === cat),
    [cms.notices, cat]
  );

  const formattedCheckedDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(verifiedFeed.lastCheckedAt));
    } catch {
      return verifiedFeed.lastCheckedAt.slice(0, 10);
    }
  }, []);

  return (
    <>
      <PageHero
        eyebrow="News & Verified Notices"
        title="Referenced Announcements & Source Updates"
        lead="Every announcement and industry standard update explicitly cites and links back to its verified primary source. This repository also runs an automated weekly source-sync check against official BUTEX and standards feeds."
        breadcrumbs={[{ label: "News & Notices" }]}
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="callout-info" style={{ marginBottom: 28, justifyContent: "space-between", flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start", maxWidth: 760 }}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>Notice Accuracy Policy:</strong> Every item below attributes its original publisher. For binding academic deadlines, exam schedules, admission circulars, and signed office orders, always verify directly on{" "}
                <a href="https://www.butex.edu.bd/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>butex.edu.bd</a>.
              </span>
            </div>
            <span className="badge badge-verified" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 10px" }}>
              <RefreshCw size={12} /> Last Verified: {formattedCheckedDate}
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

      {/* Automated Verified External Feed & Monitored Sources Log */}
      <section id="sources" className="section section-white">
        <div className="container">
          <div className="section-header-row" style={{ marginBottom: 28 }}>
            <div>
              <span className="eyebrow">Automated Source Tracking</span>
              <h2 className="section-title" style={{ marginTop: 8 }}>Monitored Verified Sources Feed</h2>
              <p className="lead" style={{ marginTop: 8, maxWidth: 680 }}>
                A scheduled GitHub Actions workflow checks official BUTEX and international standards feeds weekly (every Sunday at 10:00 AM BST) and logs newly published source-linked items here automatically.
              </p>
            </div>
            <span className="badge badge-completed" style={{ alignSelf: "flex-start" }}>
              <ShieldCheck size={13} /> Synced: {formattedCheckedDate}
            </span>
          </div>

          <div className="table-wrap" style={{ marginBottom: 40 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Update Headline</th>
                  <th>Category</th>
                  <th>Attributed Source</th>
                </tr>
              </thead>
              <tbody>
                {verifiedFeed.items.map((item) => (
                  <tr key={`${item.sourceUrl}-${item.title}`}>
                    <td className="font-mono" style={{ fontSize: "0.74rem", whiteSpace: "nowrap" }}>
                      {item.publishedDate}
                    </td>
                    <td style={{ fontWeight: 500 }}>{item.title}</td>
                    <td><span className="badge">{item.category}</span></td>
                    <td>
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                        style={{ fontSize: "0.8rem", whiteSpace: "nowrap" }}
                      >
                        {item.sourceName} <ArrowUpRight size={12} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="font-mono" style={{ fontSize: "0.74rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-copper-dark)", marginBottom: 16 }}>
            Primary Authoritative Sources Directory
          </h3>
          <div className="grid-3" style={{ gap: 16 }}>
            {verifiedFeed.monitoredSources.map((src) => (
              <a
                key={src.id}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-card"
                style={{ padding: "18px 20px", display: "block" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span className="font-serif" style={{ fontSize: "1.08rem", fontWeight: 500 }}>{src.name}</span>
                  <ArrowUpRight size={14} color="#9F5A2D" style={{ flexShrink: 0 }} />
                </div>
                <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginBottom: 8 }}>{src.scope}</p>
                <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--color-teal)", wordBreak: "break-all" }}>
                  {src.url}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
