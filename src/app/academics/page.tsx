"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, AlertCircle, FileText, ChevronDown, ChevronUp, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE_META } from "@/data/site-data";
import { useApp } from "@/components/AppProviders";

const CORE_SUBJECT_DOMAINS = [
  {
    area: "Basic Sciences & Engineering Foundations",
    topics: "Chemistry, physics, mathematics, engineering drawing, computing, and textile science foundations (exact semester-wise syllabus & course codes require official BUTEX PDF).",
  },
  {
    area: "Colour Chemistry & Dye Synthesis",
    topics: "Principles of colour, chromophores/auxochromes, synthetic pathways for azo/reactive/disperse/vat/acid/basic/sulphur dyes, pigments, and natural colourants.",
  },
  {
    area: "Textile Chemicals & Formulation",
    topics: "Pretreatment agents, surfactants, dyeing auxiliaries, printing thickeners/binders, finishing resins, and functional chemical formulation.",
  },
  {
    area: "Textile Wet Processing & Applications",
    topics: "Desizing, scouring, bleaching, mercerization, dyeing, printing, finishing, and colour physics / shade evaluation laboratories.",
  },
  {
    area: "Chemical & Process Engineering",
    topics: "Fluid mechanics, heat transfer, mass transfer, chemical reaction engineering, process control, equipment, and plant design.",
  },
  {
    area: "Polymer, Fibre & Advanced Materials",
    topics: "Natural & synthetic fibre structure, polymer chemistry, functional coatings, composites, and material characterization.",
  },
  {
    area: "Analytical Chemistry & Testing",
    topics: "Qualitative/quantitative analysis, titrimetry, spectrophotometry, purity assessment, and textile colour-fastness evaluation.",
  },
  {
    area: "Environment, Project Work & Industrial Attachment",
    topics: "Chemical safety, wastewater/ETP management, undergraduate thesis/project work, comprehensive viva, and L-4 T-2 Industrial Attachment.",
  },
];

const FAQS = [
  {
    q: "How many seats are offered in the B.Sc. in Textile Engineering (Dyes & Chemicals) programme?",
    a: "Both official BUTEX sources (butex.edu.bd/ddce and newsite.butex.edu.bd/academics/academic_details/10) list 40 undergraduate seats per intake.",
  },
  {
    q: "Why does this portal note '160 / 165 credits' instead of a single figure?",
    a: "To uphold factual integrity: the current departmental page (butex.edu.bd/ddce) prints 160 total credits, whereas the academic portal (newsite.butex.edu.bd/academics/academic_details/10) prints 165 total credits. Prospective and current students should always verify the active syllabus brochure issued by the BUTEX Registrar/Department Office.",
  },
  {
    q: "Why aren't semester-wise course codes and credit distributions listed in a table here?",
    a: "This portal refuses to invent or fabricate course codes, semester tables, examination dates, or routines. Use the direct links to official BUTEX pages below for authoritative downloadable syllabi and exam notices.",
  },
  {
    q: "How do I apply for undergraduate or postgraduate admission?",
    a: "Admissions are conducted centrally by Bangladesh University of Textiles (BUTEX). Always refer directly to https://www.butex.edu.bd/admissions/ and https://www.butex.edu.bd/undergraduate-admission/ for official circulars, eligibility criteria, exam dates, and application portals.",
  },
  {
    q: "Does DCE offer postgraduate and doctoral degrees?",
    a: "Yes. BUTEX lists M.Sc. in Textile Engineering (Dyes and Chemical) and Ph.D. in Textile Science & Engineering (Dyes and Chemical) — full-time and part-time, 64 total credits (55 research + 9 coursework).",
  },
];

export default function AcademicsPage() {
  const { cms } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const academicNotices = cms.notices.filter((n) => n.category === "Academic" || n.category === "Administrative");

  return (
    <>
      <PageHero
        eyebrow="Academic Portal"
        title="Programmes, Curriculum Scope & Admissions"
        lead="Verified overview of undergraduate and postgraduate study pathways in the Department of Dyes and Chemical Engineering, BUTEX—paired with transparent links to official university syllabi, calendars, and admission circulars."
        breadcrumbs={[{ label: "Academics" }]}
      />

      {/* B.Sc. Overview */}
      <section id="bsc" className="section section-ivory">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 36, alignItems: "start" }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: 12 }}>Undergraduate Degree</span>
              <h2 className="section-title" style={{ marginBottom: 16 }}>
                B.Sc. in Textile Engineering (Dyes &amp; Chemicals)
              </h2>
              <p className="lead" style={{ marginBottom: 16 }}>
                A four-year engineering degree combining core chemical sciences, textile fibre &amp; polymer studies, dye synthesis and formulation, wet-processing applications, chemical engineering unit operations, and environmental sustainability.
              </p>
              <div className="callout-review" style={{ marginBottom: 22 }}>
                <AlertCircle size={16} style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <strong>Credit Verification Discrepancy Flag:</strong>{" "}
                  <a href={SITE_META.officialLinks.dceOfficial} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
                    butex.edu.bd/ddce
                  </a>{" "}
                  lists <strong>160 credits</strong>, while{" "}
                  <a href={SITE_META.officialLinks.academicDetails10} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
                    newsite.butex.edu.bd/academics/academic_details/10
                  </a>{" "}
                  lists <strong>165 credits</strong>. Verify against the current signed syllabus before citing officially.
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a href={SITE_META.officialLinks.academicDetails10} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                  Official Programme Details <ArrowUpRight size={14} />
                </a>
                <a href={SITE_META.officialLinks.undergradAdmissions} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                  Undergraduate Admission <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="editorial-panel" style={{ background: "#FFFFFF" }}>
              <span className="font-mono" style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-copper-dark)" }}>
                Verified Programme Parameters
              </span>
              <dl style={{ marginTop: 18, display: "grid", gap: 14 }}>
                {[
                  ["Faculty", "Faculty of Textile Chemical Engineering"],
                  ["Department", "Department of Dyes and Chemical Engineering (DCE)"],
                  ["Duration", "4 Years · 8 Semesters (6 months each)"],
                  ["Intake Capacity", "40 Seats"],
                  ["Total Credits", "160 (ddce page) / 165 (academic_details/10)"],
                  ["Capstone Components", "Laboratory courses, Thesis / Project Work, Comprehensive Viva & Industrial Attachment (L-4 T-2)"],
                ].map(([k, v]) => (
                  <div key={k} style={{ borderBottom: "1px solid var(--border-hairline)", paddingBottom: 10 }}>
                    <dt className="font-mono" style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "var(--text-muted)" }}>{k}</dt>
                    <dd style={{ fontSize: "0.94rem", fontWeight: 500, marginTop: 2 }}>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Postgraduate & Ph.D. */}
      <section id="postgraduate" className="section section-teal">
        <div className="container">
          <div className="grid-2" style={{ gap: 28 }}>
            <div style={{ border: "1px solid rgba(244,241,233,0.22)", padding: "28px", background: "rgba(23,42,49,0.35)" }}>
              <span className="badge badge-dark" style={{ marginBottom: 12 }}>Postgraduate · Masters</span>
              <h3 className="font-serif" style={{ fontSize: "1.55rem", color: "#FFFFFF", marginBottom: 10 }}>
                M.Sc. in Textile Engineering (Dyes &amp; Chemical)
              </h3>
              <p style={{ fontSize: "0.9rem", color: "#C9D5D0", marginBottom: 16 }}>
                Listed on BUTEX&apos;s official academic portal under the Faculty of Textile Chemical Engineering. Seat count, credit structure, and session dates are flagged for editorial verification against the active postgraduate admission circular.
              </p>
              <a href={SITE_META.officialLinks.academicDetailsMsc} target="_blank" rel="noopener noreferrer" className="text-link text-link-light">
                View Official M.Sc. Page <ArrowUpRight size={13} />
              </a>
            </div>
            <div style={{ border: "1px solid rgba(244,241,233,0.22)", padding: "28px", background: "rgba(23,42,49,0.35)" }}>
              <span className="badge badge-dark" style={{ marginBottom: 12 }}>Doctoral Programme · Verified</span>
              <h3 className="font-serif" style={{ fontSize: "1.55rem", color: "#FFFFFF", marginBottom: 10 }}>
                Ph.D. in Textile Science &amp; Engineering (Dyes &amp; Chemical)
              </h3>
              <p style={{ fontSize: "0.9rem", color: "#C9D5D0", marginBottom: 16 }}>
                Full-time and Part-time doctoral research programme. Total Credit: <strong>64 credits</strong> (<strong>55 credits</strong> Research + <strong>9 credits</strong> Coursework), as published on butex.edu.bd/ddce.
              </p>
              <a href={SITE_META.officialLinks.admissions} target="_blank" rel="noopener noreferrer" className="text-link text-link-light">
                BUTEX Postgraduate Admissions <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Scope */}
      <section id="curriculum" className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Curriculum Architecture</span>
            <h2 className="section-title">Core Thematic Study Areas</h2>
            <p className="lead" style={{ maxWidth: 740 }}>
              Because semester-wise official course codes and credit breakdowns must be verified directly from the signed syllabus PDF, the matrix below maps the confirmed thematic domains taught in DCE without inventing course codes.
            </p>
          </div>
          <div className="grid-2" style={{ gap: 18, marginBottom: 36 }}>
            {CORE_SUBJECT_DOMAINS.map((d, i) => (
              <div key={d.area} className="editorial-panel" style={{ padding: "20px 22px" }}>
                <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--color-copper-dark)" }}>
                  MODULE GROUP 0{i + 1}
                </span>
                <h3 className="font-serif" style={{ fontSize: "1.18rem", marginTop: 4, marginBottom: 6 }}>{d.area}</h3>
                <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>{d.topics}</p>
              </div>
            ))}
          </div>

          {/* Official Documents & Notices */}
          <div className="grid-2" style={{ gap: 28 }}>
            <div className="editorial-panel" style={{ background: "var(--color-ivory)" }}>
              <h3 className="font-serif" style={{ fontSize: "1.35rem", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
                <FileText size={18} color="#9F5A2D" /> Official Document Gateways
              </h3>
              <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", marginBottom: 14 }}>
                Official syllabi, academic calendars, examination schedules, and PDF notices are hosted directly on BUTEX&apos;s institutional servers:
              </p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, fontSize: "0.88rem" }}>
                <li>
                  <a href={SITE_META.officialLinks.academicDetails10} target="_blank" rel="noopener noreferrer" className="text-link">
                    Course Outline, Notices &amp; Guidelines (newsite.butex.edu.bd) <ArrowUpRight size={13} />
                  </a>
                </li>
                <li>
                  <a href={SITE_META.officialLinks.butexHome} target="_blank" rel="noopener noreferrer" className="text-link">
                    Academic Regulations, Calendars &amp; Exam Office (butex.edu.bd) <ArrowUpRight size={13} />
                  </a>
                </li>
                <li>
                  <a href={SITE_META.officialLinks.admissions} target="_blank" rel="noopener noreferrer" className="text-link">
                    Admission Circulars &amp; Forms <ArrowUpRight size={13} />
                  </a>
                </li>
              </ul>
            </div>

            <div className="editorial-panel" style={{ background: "#FFFFFF" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <h3 className="font-serif" style={{ fontSize: "1.35rem" }}>Academic &amp; Result Notices</h3>
                <Link href="/news" className="text-link" style={{ fontSize: "0.8rem" }}>All notices <ArrowRight size={13} /></Link>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {academicNotices.slice(0, 4).map((n) => (
                  <Link key={n.slug} href={`/news/${n.slug}`} style={{ borderBottom: "1px solid var(--border-hairline)", paddingBottom: 10 }}>
                    <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>{n.date} · {n.category}</div>
                    <div style={{ fontSize: "0.88rem", fontWeight: 500, color: "var(--color-charcoal)", marginTop: 2 }}>{n.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section section-ivory">
        <div className="container-narrow">
          <div className="section-header">
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 className="section-title">Academic &amp; Portal Verification FAQ</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="editorial-card">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 16,
                      padding: "18px 22px",
                      textAlign: "left",
                      fontWeight: 500,
                      fontSize: "0.98rem",
                      color: "var(--color-charcoal)",
                    }}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && (
                    <div style={{ padding: "0 22px 20px", fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.65, borderTop: "1px solid var(--border-hairline)", paddingTop: 14 }}>
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
