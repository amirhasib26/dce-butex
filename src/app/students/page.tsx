"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, MapPin, Award, Briefcase, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useApp } from "@/components/AppProviders";

export default function StudentsPage() {
  const { cms } = useApp();
  const [cat, setCat] = useState<string>("All");
  const categories = ["All", "Achievement", "Workshop", "Industrial Visit", "Seminar", "Community", "Exhibition"];

  const filtered = cms.events.filter((ev) => cat === "All" || ev.category === cat);

  return (
    <>
      <PageHero
        eyebrow="Students & Community"
        title="Department Life, Events & Career Pathways"
        lead="Documented student engagements, industrial exchanges, research milestones, convocation moments, and community activities—managed directly through the Editorial CMS without editing code."
        breadcrumbs={[{ label: "Students & Community" }]}
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="grid-3" style={{ gap: 20, marginBottom: 48 }}>
            <div className="editorial-panel" style={{ background: "#FFFFFF" }}>
              <Award size={20} color="#9F5A2D" style={{ marginBottom: 10 }} />
              <h2 className="font-serif" style={{ fontSize: "1.25rem", marginBottom: 6 }}>Achievements &amp; Recognition</h2>
              <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                Highlighting verified academic, grant, and international awards—including Global Change Award 2025 recognition and BIRDI research grant milestones.
              </p>
            </div>
            <div className="editorial-panel" style={{ background: "#FFFFFF" }}>
              <Briefcase size={20} color="#29464A" style={{ marginBottom: 10 }} />
              <h2 className="font-serif" style={{ fontSize: "1.25rem", marginBottom: 6 }}>Career Pathways</h2>
              <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                Dye &amp; chemical formulation, textile manufacturing, R&amp;D labs, compliance/testing houses, ETP &amp; environmental management, technical sales, and postgraduate research.
              </p>
            </div>
            <div className="editorial-panel" style={{ background: "#FFFFFF" }}>
              <Users size={20} color="#172A31" style={{ marginBottom: 10 }} />
              <h2 className="font-serif" style={{ fontSize: "1.25rem", marginBottom: 6 }}>Alumni &amp; Exchanges</h2>
              <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                Connecting DCE cohorts across industry, international universities, and capacity-building programmes such as SWITCH2CE and GIZ STA.
              </p>
            </div>
          </div>

          <div className="section-header-row" style={{ marginBottom: 24 }}>
            <div>
              <span className="eyebrow">CMS-Managed Event Log</span>
              <h2 className="section-title" style={{ marginTop: 8 }}>Departmental Events &amp; Highlights</h2>
            </div>
            <Link href="/admin" className="btn btn-outline btn-sm">
              Add / Edit Events in CMS
            </Link>
          </div>

          <div className="tab-bar">
            {categories.map((c) => (
              <button key={c} type="button" onClick={() => setCat(c)} className={`tab-btn ${cat === c ? "tab-btn-active" : ""}`}>
                {c}
              </button>
            ))}
          </div>

          <div className="grid-2" style={{ gap: 20 }}>
            {filtered.map((ev) => (
              <article key={ev.id} className="editorial-card" style={{ padding: "24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <span className="badge">{ev.category}</span>
                  <span className={`badge ${ev.verificationStatus === "verified" ? "badge-verified" : "badge-review"}`}>
                    {ev.verificationStatus === "verified" ? "Verified" : "Pending Review"}
                  </span>
                </div>
                <h3 className="font-serif" style={{ fontSize: "1.24rem", marginBottom: 10 }}>{ev.title}</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 16, fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: 12 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Calendar size={13} /> {ev.date}</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><MapPin size={13} /> {ev.location}</span>
                </div>
                <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 10 }}>{ev.description}</p>
                <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>{ev.sourceNote}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
