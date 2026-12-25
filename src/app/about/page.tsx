"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, CheckCircle2, AlertCircle, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useApp } from "@/components/AppProviders";
import { BUTEX_HISTORY, COLLABORATIONS, SITE_META } from "@/data/site-data";

const PROGRAM_OBJECTIVES = [
  "Provide basic and in-depth knowledge and practical know-how in colour chemistry, textile chemicals, process technology, and applications.",
  "Deliver need-based quality education aligned with local and global textile and chemical industry requirements.",
  "Engage students in independent research design, personal development, and management through multidisciplinary coursework, seminars, exhibitions, and co-curricular activities.",
  "Foster linkages with local and global textile chemicals and dyestuffs manufacturing industries to understand real-world effectiveness, impacts, and challenges.",
  "Nurture a motivating academic environment through exchange and research collaboration with national and international organizations.",
  "Instil social values, responsibilities, justice, environmental awareness, and professional ethics.",
];

const LEARNING_OUTCOMES = [
  "Understand the core principles of synthesizing and formulating chemicals and colourants used in textile processing.",
  "Explain the properties, selection, and application of textile chemicals, colourants, and auxiliaries.",
  "Evaluate the environmental and ecological effects and impacts of textile chemicals, colourants, and auxiliaries.",
  "Assess and analyze the nature, strength, and purity of chemical products.",
  "Identify root causes of technical problems and propose probable solutions using analytical equipment and instruments.",
  "Compare and characterize existing methods, identify limitations, and design or redesign improved processes.",
  "Uphold social values, ethics, justice, legal compliance, and environmental responsibility as motivated graduates.",
  "Demonstrate scholarly attainment, professional accountability, and responsible conduct across workplace and society.",
  "Conduct independent scientific research and deliver clear, effective technical presentations.",
  "Extend the frontier of acquired knowledge through lifelong independent learning.",
];

function initialsOf(name: string) {
  return name
    .replace(/^Dr\.\s+|^Md\.\s+/gi, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export default function AboutPage() {
  const { cms, t } = useApp();
  const leadership = cms.faculty.filter((f) => f.roleCategory === "leadership");
  const academics = cms.faculty.filter((f) => f.roleCategory === "academic");
  const technical = cms.faculty.filter((f) => f.roleCategory === "technical");

  return (
    <>
      <PageHero
        eyebrow="About DCE · BUTEX"
        title={t("Department of Dyes and Chemical Engineering", "ডাইস অ্যান্ড কেমিক্যাল ইঞ্জিনিয়ারিং বিভাগ")}
        lead={t(
          "An academic department within the Faculty of Textile Chemical Engineering, Bangladesh University of Textiles (BUTEX), connecting colour science, chemical synthesis, polymer materials, and sustainable industrial engineering.",
          "বাংলাদেশ টেক্সটাইল বিশ্ববিদ্যালয়ের টেক্সটাইল কেমিক্যাল ইঞ্জিনিয়ারিং অনুষদের অধীনে রঙ বিজ্ঞান, রাসায়নিক সংশ্লেষণ, পলিমার ও টেকসই প্রকৌশল শিক্ষার কেন্দ্র।"
        )}
        breadcrumbs={[{ label: "About DCE" }]}
      />

      {/* Introduction, Vision & Mission */}
      <section id="overview" className="section section-ivory">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 36, marginBottom: 40 }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: 12 }}>Introduction</span>
              <h2 className="section-title" style={{ marginBottom: 16 }}>
                Advancing chemical self-reliance &amp; scientific literacy.
              </h2>
              <p className="lead" style={{ marginBottom: 14 }}>
                Bangladesh&apos;s textile and apparel sector depends on sophisticated chemistry across pretreatment, coloration, printing, finishing, and effluent management. DCE unites chemistry, materials science, colour physics, textile technology, and chemical engineering.
              </p>
              <p style={{ fontSize: "0.94rem", color: "var(--text-secondary)" }}>
                Graduates work across textile manufacturing, dyes and pigments formulation, R&amp;D, analytical testing, process engineering, technical service, environmental compliance, and chemical entrepreneurship.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div className="editorial-panel" style={{ background: "#172A31", color: "#F4F1E9", border: "none" }}>
                <span className="font-mono" style={{ fontSize: "0.7rem", color: "#E6C6AF", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  Vision of the Department
                </span>
                <p className="font-serif" style={{ fontSize: "1.22rem", lineHeight: 1.5, marginTop: 10 }}>
                  &ldquo;Department of DCE strives to contribute nationally and globally through knowledge, research, and innovation in synthesis, separation, formulation, and applications of textile dyes and chemicals.&rdquo;
                </p>
              </div>
              <div className="editorial-panel" style={{ background: "#FFFFFF" }}>
                <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--color-copper-dark)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  Department Mission (Source: butex.edu.bd/ddce)
                </span>
                <ul style={{ marginTop: 12, paddingLeft: 18, fontSize: "0.9rem", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: 8 }}>
                  <li>Modernize teaching–learning and curriculum using Outcome-Based Education (OBE) frameworks.</li>
                  <li>Strengthen digital classrooms, laboratories, and libraries for research excellence.</li>
                  <li>Cultivate a quality culture through faculty development, student activities, and management.</li>
                  <li>Promote research and innovation via strong local and global industry–academic collaboration.</li>
                  <li>Contribute actively to university, national, and global chemical-management policy.</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="callout-info">
            <CheckCircle2 size={16} style={{ marginTop: 3, flexShrink: 0 }} />
            <span>
              <strong>Editorial Source Attribution:</strong> Vision, mission, programme objectives, and intended learning outcomes are adapted faithfully from the published official page{" "}
              <a href={SITE_META.officialLinks.dceOfficial} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
                https://www.butex.edu.bd/ddce/
              </a>.
            </span>
          </div>
        </div>
      </section>

      {/* Programme Objectives & Intended Learning Outcomes */}
      <section id="objectives" className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 40 }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: 12 }}>Programme Objectives</span>
              <h2 className="section-title" style={{ marginBottom: 24 }}>Six Core Educational Objectives</h2>
              <ol style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
                {PROGRAM_OBJECTIVES.map((obj, idx) => (
                  <li key={idx} style={{ display: "flex", gap: 14, paddingBottom: 14, borderBottom: "1px solid var(--border-hairline)" }}>
                    <span className="font-mono" style={{ fontSize: "0.78rem", color: "var(--color-copper-dark)", fontWeight: 600, minWidth: 26 }}>
                      0{idx + 1}
                    </span>
                    <span style={{ fontSize: "0.93rem", color: "var(--text-secondary)" }}>{obj}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <span className="eyebrow" style={{ marginBottom: 12 }}>Intended Learning Outcomes (ILOs)</span>
              <h2 className="section-title" style={{ marginBottom: 24 }}>Graduate Competencies</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {LEARNING_OUTCOMES.map((ilo, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      gap: 12,
                      padding: "11px 14px",
                      background: "var(--color-ivory-tint)",
                      border: "1px solid var(--border-hairline)",
                    }}
                  >
                    <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--color-teal)", fontWeight: 600, minWidth: 38 }}>
                      ILO {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span style={{ fontSize: "0.88rem", color: "var(--text-primary)" }}>{ilo}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Leadership, Faculty & Technical Staff */}
      <section id="faculty" className="section section-ivory">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">People &amp; Governance</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>Academic Leadership, Faculty &amp; Staff</h2>
              <p className="lead" style={{ marginTop: 8, maxWidth: 680 }}>
                No synthetic headshots or invented credentials are displayed. Monogram tiles link directly to official BUTEX profiles; entries marked <em>Pending Review</em> flag discrepancies for editorial confirmation.
              </p>
            </div>
            <Link href="/admin" className="btn btn-outline btn-sm">
              Manage Profiles in CMS
            </Link>
          </div>

          {/* Leadership */}
          <h3 className="font-mono" style={{ fontSize: "0.76rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-copper-dark)", marginBottom: 16 }}>
            Department Leadership
          </h3>
          <div style={{ display: "grid", gap: 20, marginBottom: 44 }}>
            {leadership.map((member) => (
              <article key={member.id} className="editorial-card" style={{ padding: "28px", borderLeft: "4px solid var(--color-copper)" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
                  <div
                    aria-hidden="true"
                    style={{
                      width: 72,
                      height: 72,
                      background: "var(--color-charcoal)",
                      color: "#E6C6AF",
                      fontFamily: "var(--font-serif)",
                      fontSize: "1.6rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {initialsOf(member.name)}
                  </div>
                  <div style={{ flex: 1, minWidth: 260 }}>
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginBottom: 4 }}>
                      <h4 className="font-serif" style={{ fontSize: "1.55rem" }}>{member.name}</h4>
                      <span className={`badge ${member.verificationStatus === "verified" ? "badge-verified" : "badge-review"}`}>
                        {member.verificationStatus === "verified" ? "Verified Source" : "Pending Review"}
                      </span>
                    </div>
                    <div style={{ fontSize: "0.95rem", fontWeight: 500, color: "var(--color-teal)", marginBottom: 12 }}>
                      {member.designation}
                    </div>
                    <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", marginBottom: 14 }}>{member.bio}</p>
                    <div className="grid-2" style={{ gap: 16, marginBottom: 14 }}>
                      <div>
                        <div className="font-mono" style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 6 }}>Academic Background</div>
                        <ul style={{ paddingLeft: 16, fontSize: "0.84rem", color: "var(--text-secondary)" }}>
                          {member.education.map((e, i) => <li key={i}>{e}</li>)}
                        </ul>
                      </div>
                      <div>
                        <div className="font-mono" style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 6 }}>Fields of Interest</div>
                        <ul style={{ paddingLeft: 16, fontSize: "0.84rem", color: "var(--text-secondary)" }}>
                          {member.interests.map((e, i) => <li key={i}>{e}</li>)}
                        </ul>
                      </div>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, fontSize: "0.82rem" }}>
                      {member.email && (
                        <a href={`mailto:${member.email}`} className="text-link" style={{ color: "var(--color-charcoal)" }}>
                          <Mail size={14} /> {member.email}
                        </a>
                      )}
                      {member.orcid && (
                        <a href={`https://orcid.org/${member.orcid}`} target="_blank" rel="noopener noreferrer" className="text-link">
                          ORCID: {member.orcid} <ExternalLink size={12} />
                        </a>
                      )}
                      <a href={member.profileUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                        Official BUTEX Profile <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Faculty Grid */}
          <h3 className="font-mono" style={{ fontSize: "0.76rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-copper-dark)", marginBottom: 16 }}>
            Faculty Members
          </h3>
          <div className="grid-3" style={{ marginBottom: 44 }}>
            {academics.map((member) => (
              <article key={member.id} className="editorial-card" style={{ padding: "24px", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                  <div
                    aria-hidden="true"
                    style={{
                      width: 50,
                      height: 50,
                      background: "var(--color-teal)",
                      color: "#FFFFFF",
                      fontFamily: "var(--font-serif)",
                      fontSize: "1.18rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {initialsOf(member.name)}
                  </div>
                  <div>
                    <h4 className="font-serif" style={{ fontSize: "1.18rem", lineHeight: 1.2 }}>{member.name}</h4>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 2 }}>{member.designation}</div>
                  </div>
                </div>
                <div style={{ marginBottom: 10 }}>
                  <span className={`badge ${member.verificationStatus === "verified" ? "badge-verified" : "badge-review"}`}>
                    {member.verificationStatus === "verified" ? "Verified Source" : "Pending Review"}
                  </span>
                </div>
                <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", lineHeight: 1.55, marginBottom: 12, flex: 1 }}>
                  {member.bio}
                </p>
                {member.designationNote && (
                  <div className="callout-review" style={{ fontSize: "0.76rem", padding: "8px 10px", marginBottom: 12 }}>
                    <AlertCircle size={13} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{member.designationNote}</span>
                  </div>
                )}
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", borderTop: "1px solid var(--border-hairline)", paddingTop: 10, display: "flex", flexDirection: "column", gap: 5 }}>
                  {member.education[0] && <div>{member.education[0]}</div>}
                  <a href={member.profileUrl} target="_blank" rel="noopener noreferrer" className="text-link" style={{ fontSize: "0.78rem", marginTop: 4 }}>
                    Official BUTEX Record <ArrowUpRight size={12} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Technical Staff */}
          <h3 className="font-mono" style={{ fontSize: "0.76rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-copper-dark)", marginBottom: 16 }}>
            Technical &amp; Research Support Staff
          </h3>
          <div className="grid-2">
            {technical.map((member) => (
              <article key={member.id} className="editorial-card" style={{ padding: "20px 24px", display: "flex", gap: 16, alignItems: "center" }}>
                <div
                  aria-hidden="true"
                  style={{
                    width: 46,
                    height: 46,
                    background: "var(--color-sage)",
                    color: "var(--color-charcoal)",
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.05rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {initialsOf(member.name)}
                </div>
                <div>
                  <h4 className="font-serif" style={{ fontSize: "1.12rem" }}>{member.name}</h4>
                  <div style={{ fontSize: "0.84rem", color: "var(--color-teal)" }}>{member.designation}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 2 }}>{member.education[0]}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* History & Collaborations */}
      <section id="history" className="section section-dark pattern-weave-dark">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow eyebrow-light">Institutional Heritage</span>
            <h2 className="section-title" style={{ color: "#FFFFFF" }}>BUTEX &amp; Textile Engineering Timeline</h2>
            <p style={{ color: "#C9D5D0", maxWidth: 680 }}>
              Key institutional milestones sourced from the official BUTEX history archive.
            </p>
          </div>
          <div className="grid-3" style={{ marginBottom: 60 }}>
            {BUTEX_HISTORY.map((m) => (
              <div key={m.year} style={{ borderTop: "2px solid var(--color-copper)", paddingTop: 18 }}>
                <div className="font-serif" style={{ fontSize: "2rem", color: "#E6C6AF", lineHeight: 1.1 }}>
                  {m.year}
                </div>
                <h3 className="font-serif" style={{ fontSize: "1.18rem", color: "#FFFFFF", marginTop: 8, marginBottom: 8 }}>
                  {m.title}
                </h3>
                <p style={{ fontSize: "0.86rem", color: "#C9D5D0", lineHeight: 1.6 }}>{m.detail}</p>
              </div>
            ))}
          </div>

          <div style={{ borderTop: "1px solid var(--border-inverse)", paddingTop: 48 }}>
            <span className="eyebrow eyebrow-light" style={{ marginBottom: 14 }}>Global &amp; Industry Partnerships</span>
            <h2 className="section-title" style={{ color: "#FFFFFF", marginBottom: 28 }}>Documented Collaborations</h2>
            <div className="grid-2">
              {COLLABORATIONS.map((c) => (
                <div key={c.name} style={{ border: "1px solid var(--border-inverse)", background: "rgba(255,255,255,0.04)", padding: "24px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span className="font-mono" style={{ fontSize: "0.7rem", color: "#E6C6AF" }}>{c.period}</span>
                    {c.url && (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-link text-link-light" style={{ fontSize: "0.76rem" }}>
                        Visit <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                  <h3 className="font-serif" style={{ fontSize: "1.3rem", color: "#FFFFFF", marginBottom: 4 }}>{c.name}</h3>
                  <div style={{ fontSize: "0.82rem", color: "#E6C6AF", marginBottom: 10 }}>{c.partner}</div>
                  <p style={{ fontSize: "0.88rem", color: "#C9D5D0", lineHeight: 1.6 }}>{c.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
