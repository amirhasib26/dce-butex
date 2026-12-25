"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Calendar } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useApp } from "@/components/AppProviders";

export function NoticeDetailClient({ slug }: { slug: string }) {
  const { cms } = useApp();
  const notice = cms.notices.find((n) => n.slug === slug);

  if (!notice) {
    return (
      <>
        <PageHero
          eyebrow="News & Notices"
          title="Notice not found"
          lead="The requested notice entry could not be found."
          breadcrumbs={[{ label: "News & Notices", href: "/news" }, { label: "Not Found" }]}
        />
        <section className="section section-ivory">
          <div className="container">
            <Link href="/news" className="btn btn-primary"><ArrowLeft size={15} /> Back to Notices</Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={`${notice.category} · ${notice.date}`}
        title={notice.title}
        lead={notice.summary}
        breadcrumbs={[{ label: "News & Notices", href: "/news" }, { label: notice.category }]}
      />

      <section className="section section-ivory">
        <div className="container-narrow">
          <article className="editorial-panel" style={{ background: "#FFFFFF", padding: "36px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginBottom: 22 }}>
              <span className="badge">{notice.category}</span>
              <span className={`badge ${notice.verificationStatus === "verified" ? "badge-verified" : "badge-review"}`}>
                {notice.verificationStatus === "verified" ? "Verified Public Source" : "Date Pending Confirmation"}
              </span>
              <span className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-muted)", display: "inline-flex", alignItems: "center", gap: 5 }}>
                <Calendar size={13} /> Published: {notice.date}
              </span>
            </div>

            <div className="prose">
              {notice.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>

            <div style={{ marginTop: 28, paddingTop: 20, borderTop: "1px solid var(--border-hairline)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12 }}>
              <Link href="/news" className="btn btn-outline btn-sm">
                <ArrowLeft size={14} /> All Notices
              </Link>
              <a href={notice.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                Open Primary Source ({notice.sourceName}) <ArrowUpRight size={14} />
              </a>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
