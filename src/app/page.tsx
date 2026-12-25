"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FlaskConical, Microscope, ClipboardCheck, Layers, BookOpen, Calendar, AlertCircle } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { ACADEMIC_PILLARS, LABORATORIES, SITE_META, COLLABORATIONS } from "@/data/site-data";
import { WetProcessFlow } from "@/components/WetProcessFlow";
import { MolecularBackdrop } from "@/components/ScientificDiagrams";
import { assetPath } from "@/lib/assets";

const LAB_ICONS = {
  synthesis: FlaskConical,
  analytical: Microscope,
  testing: ClipboardCheck,
  application: Layers,
};

export default function HomePage() {
  const { lang, t, cms } = useApp();
  const featuredResearch = cms.research.slice(0, 6);
  const featuredArticles = cms.articles.slice(0, 4);
  const recentNotices = cms.notices.slice(0, 4);

  return (
    <>
      {/* 1. Editorial Hero Section */}
      <section
        className="section-dark pattern-weave-dark"
        style={{
          position: "relative",
          overflow: "hidden",
          borderBottom: "3px solid var(--color-copper)",
        }}
      >
        <MolecularBackdrop />
        <div
          className="container"
          style={{
            position: "relative",
            zIndex: 1,
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 44,
            alignItems: "center",
            paddingTop: 64,
            paddingBottom: 68,
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48, alignItems: "center" }}>
            <div className="animate-in">
              <span className="eyebrow eyebrow-light" style={{ marginBottom: 20 }}>
                {t("BUTEX · Faculty of Textile Chemical Engineering", "বুটেক্স · টেক্সটাইল কেমিক্যাল ইঞ্জিনিয়ারিং অনুষদ")}
              </span>
              <h1 className="display-title" style={{ color: "#FFFFFF", marginBottom: 22 }}>
                {lang === "bn" ? (
                  <>
                    রঙের প্রকৌশল।
                    <br />
                    <span style={{ color: "#E6C6AF" }}>রসায়নের অগ্রযাত্রা।</span>
                  </>
                ) : (
                  <>
                    ENGINEERING COLOUR.
                    <br />
                    <span style={{ color: "#E6C6AF" }}>ADVANCING CHEMISTRY.</span>
                  </>
                )}
              </h1>
              <p
                style={{
                  fontSize: "1.08rem",
                  lineHeight: 1.68,
                  color: "#C9D5D0",
                  maxWidth: 540,
                  marginBottom: 32,
                }}
              >
                {t(
                  "Exploring the science behind textile colouration, chemical innovation and advanced materials through education, research and engineering.",
                  "শিক্ষা, গবেষণা এবং প্রকৌশলের মাধ্যমে টেক্সটাইল রঙিনকরণ, রাসায়নিক উদ্ভাবন এবং উন্নত ম্যাটেরিয়ালসের বিজ্ঞান অনুসন্ধান।"
                )}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                <Link href="/about" className="btn btn-copper">
                  {t("Explore DCE", "ডিসিই জানুন")} <ArrowRight size={16} />
                </Link>
                <Link href="/research" className="btn btn-outline-light">
                  {t("Discover Research", "গবেষণা দেখুন")}
                </Link>
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 24,
                  marginTop: 36,
                  paddingTop: 22,
                  borderTop: "1px solid rgba(244,241,233,0.16)",
                  fontSize: "0.78rem",
                  color: "#C9D5D0",
                }}
              >
                <div>
                  <span className="font-mono" style={{ display: "block", color: "#E6C6AF", fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    {t("Location", "অবস্থান")}
                  </span>
                  Tejgaon I/A, Dhaka-1208
                </div>
                <div>
                  <span className="font-mono" style={{ display: "block", color: "#E6C6AF", fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    {t("Flagship Degree", "স্নাতক প্রোগ্রাম")}
                  </span>
                  B.Sc. in Textile Eng. (Dyes &amp; Chemicals)
                </div>
              </div>
            </div>

            <figure style={{ border: "1px solid rgba(244,241,233,0.22)", backgroundColor: "#101E24", overflow: "hidden" }}>
              <img
                src={assetPath("/images/hero-yarns.jpg")}
                alt="Illustrative macro composition of dyed cotton and silk yarns in deep charcoal green, dark teal, warm ivory, and copper terracotta"
                style={{ width: "100%", height: "100%", maxHeight: 420, objectFit: "cover" }}
              />
              <figcaption
                className="font-mono"
                style={{
                  fontSize: "0.66rem",
                  color: "#C9D5D0",
                  padding: "9px 12px",
                  borderTop: "1px solid rgba(244,241,233,0.14)",
                  lineHeight: 1.45,
                }}
              >
                {t(
                  "Illustrative textile material study (palette reference). Replace with authorized BUTEX DCE photography for official release.",
                  "প্রতীকী টেক্সটাইল উপাদান চিত্র। আনুষ্ঠানিক প্রকাশের জন্য অনুমোদিত বুটেক্স ডিসিই আলোকচিত্র ব্যবহার করুন।"
                )}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Department Overview & Verified Chemical Economy Context */}
      <section className="section section-ivory pattern-weave">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48, alignItems: "start" }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: 14 }}>
                {t("Department Overview", "বিভাগ পরিচিতি")}
              </span>
              <h2 className="section-title" style={{ marginBottom: 18 }}>
                {t(
                  "Connecting textile chemistry, materials science and chemical engineering.",
                  "টেক্সটাইল রসায়ন, ম্যাটেরিয়ালস বিজ্ঞান এবং কেমিক্যাল ইঞ্জিনিয়ারিংয়ের সেতুবন্ধন।"
                )}
              </h2>
              <p className="lead" style={{ marginBottom: 16 }}>
                {t(
                  "Within Bangladesh University of Textiles (BUTEX), the Department of Dyes and Chemical Engineering (DCE) bridges fundamental colour chemistry and real industrial manufacturing across dyes, pigments, auxiliaries, polymers, processing, and environmental stewardship.",
                  "বাংলাদেশ টেক্সটাইল বিশ্ববিদ্যালয়ের (বুটেক্স) ডাইস অ্যান্ড কেমিক্যাল ইঞ্জিনিয়ারিং বিভাগ মৌলিক রঙ রসায়ন এবং শিল্প উৎপাদনের মধ্যে সেতুবন্ধন তৈরি করে।"
                )}
              </p>
              <p style={{ fontSize: "0.94rem", color: "var(--text-secondary)", marginBottom: 24 }}>
                {t(
                  "As Bangladesh transitions toward higher-value textile production, stronger backward linkages, and chemical self-reliance, DCE prepares engineers capable of synthesizing, analyzing, formulating, optimizing, and responsibly managing textile chemicals.",
                  "উচ্চমূল্যের টেক্সটাইল উৎপাদন ও রাসায়নিক স্বনির্ভরতার দিকে বাংলাদেশের অগ্রযাত্রায় ডিসিই দক্ষ প্রকৌশলী তৈরি করছে।"
                )}
              </p>
              <Link href="/about" className="text-link">
                {t("Read Vision, Mission & Faculty Profiles", "লক্ষ্য, উদ্দেশ্য ও শিক্ষকদের তালিকা দেখুন")} <ArrowRight size={15} />
              </Link>
            </div>

            <div className="editorial-panel" style={{ backgroundColor: "#FFFFFF" }}>
              <span className="font-mono" style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-copper-dark)", display: "block", marginBottom: 14 }}>
                {t("Published Industry Context (Source: butex.edu.bd/ddce)", "প্রকাশিত শিল্প প্রেক্ষাপট (সূত্র: butex.edu.bd/ddce)")}
              </span>
              <div style={{ display: "grid", gap: 18 }}>
                <div style={{ borderBottom: "1px solid var(--border-hairline)", paddingBottom: 14 }}>
                  <div className="font-serif" style={{ fontSize: "2.15rem", color: "var(--color-charcoal)", lineHeight: 1.1 }}>
                    ~US$6–8B
                  </div>
                  <div style={{ fontSize: "0.86rem", color: "var(--text-secondary)", marginTop: 4 }}>
                    Estimated Bangladesh chemical market, growing ~10–15% annually.
                  </div>
                </div>
                <div style={{ borderBottom: "1px solid var(--border-hairline)", paddingBottom: 14 }}>
                  <div className="font-serif" style={{ fontSize: "2.15rem", color: "var(--color-teal)", lineHeight: 1.1 }}>
                    ~US$6.2B
                  </div>
                  <div style={{ fontSize: "0.86rem", color: "var(--text-secondary)", marginTop: 4 }}>
                    Approximate chemical imports in FY2024–25—highlighting domestic formulation opportunities.
                  </div>
                </div>
                <div>
                  <div className="font-serif" style={{ fontSize: "2.15rem", color: "var(--color-copper-dark)", lineHeight: 1.1 }}>
                    ~1.75M tonnes
                  </div>
                  <div style={{ fontSize: "0.86rem", color: "var(--text-secondary)", marginTop: 4 }}>
                    Estimated annual textile chemical consumption (~US$2B value, cited via IEB).
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Academic Highlights Band */}
      <section className="section section-teal">
        <div className="container">
          <div className="section-header-row" style={{ marginBottom: 32 }}>
            <div>
              <span className="eyebrow eyebrow-light">{t("Academic Programme", "একাডেমিক প্রোগ্রাম")}</span>
              <h2 className="section-title" style={{ color: "#FFFFFF", marginTop: 10 }}>
                B.Sc. in Textile Engineering (Dyes &amp; Chemicals)
              </h2>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a href={SITE_META.officialLinks.academicDetails10} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light btn-sm">
                Official Programme Page <ArrowUpRight size={14} />
              </a>
              <a href={SITE_META.officialLinks.admissions} target="_blank" rel="noopener noreferrer" className="btn btn-copper btn-sm">
                BUTEX Admissions <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="grid-4" style={{ marginBottom: 22 }}>
            {[
              { value: "40", label: t("Undergraduate Seats", "স্নাতক আসন সংখ্যা") },
              { value: "8", label: t("Semesters (6 months each)", "সেমিস্টার (প্রতিটি ৬ মাস)") },
              { value: "4 yrs", label: t("Programme Duration", "প্রোগ্রামের মেয়াদ") },
              { value: "160 / 165*", label: t("Total Credits (Verify)", "মোট ক্রেডিট (যাচাইযোগ্য)*") },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  border: "1px solid rgba(244,241,233,0.22)",
                  backgroundColor: "rgba(23,42,49,0.45)",
                  padding: "24px 22px",
                }}
              >
                <div className="font-serif" style={{ fontSize: "2.35rem", color: "#FFFFFF", lineHeight: 1.05 }}>
                  {stat.value}
                </div>
                <div className="font-mono" style={{ fontSize: "0.72rem", color: "#E6C6AF", letterSpacing: "0.06em", textTransform: "uppercase", marginTop: 8 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: "0.82rem", color: "#E6E8E4", borderLeft: "2px solid #C77A46", paddingLeft: 14 }}>
            <AlertCircle size={15} style={{ marginTop: 3, flexShrink: 0, color: "#E6C6AF" }} aria-hidden="true" />
            <span>
              <strong>*Editorial Verification Note:</strong> Two official BUTEX pages currently report different credit totals:{" "}
              <a href={SITE_META.officialLinks.dceOfficial} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", color: "#E6C6AF" }}>
                butex.edu.bd/ddce
              </a>{" "}
              states <strong>160 credits</strong>, while{" "}
              <a href={SITE_META.officialLinks.academicDetails10} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", color: "#E6C6AF" }}>
                newsite.butex.edu.bd/academics/academic_details/10
              </a>{" "}
              states <strong>165 credits</strong>. Confirm with the current official syllabus before publication.
            </span>
          </div>
        </div>
      </section>

      {/* 4. Five Academic Pillars */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{t("Five Interconnected Pillars", "পাঁচটি একাডেমিক স্তম্ভ")}</span>
            <h2 className="section-title">
              {t("From fibre macromolecule to sustainable plant.", "ফাইবার ম্যাক্রোমলিকিউল থেকে টেকসই কারখানা পর্যন্ত।")}
            </h2>
          </div>

          <div className="grid-3">
            {ACADEMIC_PILLARS.map((pillar, i) => (
              <article
                key={pillar.id}
                className="editorial-card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  gridColumn: i === 4 ? undefined : undefined,
                }}
              >
                <div style={{ aspectRatio: "4 / 3", overflow: "hidden", backgroundColor: "var(--color-ivory)" }}>
                  <img
                    src={assetPath(pillar.image)}
                    alt={pillar.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div style={{ padding: "22px 22px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--color-copper-dark)", letterSpacing: "0.1em", marginBottom: 8 }}>
                    PILLAR {pillar.index}
                  </span>
                  <h3 className="card-title" style={{ marginBottom: 10 }}>
                    {lang === "bn" ? pillar.titleBn : pillar.title}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6, flex: 1, marginBottom: 16 }}>
                    {pillar.summary}
                  </p>
                  <Link href={pillar.href} className="text-link">
                    {t("Explore area", "বিস্তারিত দেখুন")} <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}

            {/* 6th Editorial Companion Tile summarizing integration */}
            <div
              className="section-dark pattern-weave-dark"
              style={{
                padding: "30px 26px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                border: "1px solid var(--color-charcoal)",
              }}
            >
              <div>
                <span className="eyebrow eyebrow-light" style={{ marginBottom: 14 }}>
                  {t("Interactive Exploration", "ইন্টারেক্টিভ টুলস")}
                </span>
                <h3 className="font-serif" style={{ fontSize: "1.65rem", color: "#FFFFFF", lineHeight: 1.2, marginBottom: 14 }}>
                  {t("Chemistry calculators, CIELAB & dye explorers.", "রসায়ন ক্যালকুলেটর, CIELAB ও রঞ্জক এক্সপ্লোরার।")}
                </h3>
                <p style={{ fontSize: "0.9rem", color: "#C9D5D0", lineHeight: 1.6 }}>
                  {t(
                    "Explore validated concentration calculators, fibre–dye compatibility matrices, and a searchable glossary built for textile engineering study.",
                    "টেক্সটাইল প্রকৌশল অধ্যয়নের জন্য যাচাইকৃত সূত্রভিত্তিক ক্যালকুলেটর, ফাইবার–ডাই সামঞ্জস্য তালিকা এবং বৈজ্ঞানিক পরিভাষা কোষ ব্যবহার করুন।"
                  )}
                </p>
              </div>
              <Link href="/knowledge-centre#tools" className="btn btn-copper" style={{ marginTop: 24, alignSelf: "flex-start" }}>
                {t("Open Lab Tools", "টুলস খুলুন")} <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Wet-Processing Flowchart */}
      <section className="section section-dark pattern-weave-dark">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow eyebrow-light">{t("Interactive Process Flow", "ইন্টারেক্টিভ প্রসেস ফ্লো")}</span>
            <h2 className="section-title" style={{ color: "#FFFFFF" }}>
              {t("Textile Wet-Processing Sequence", "টেক্সটাইল ওয়েট-প্রসেসিং ধাপসমূহ")}
            </h2>
            <p style={{ color: "#C9D5D0", maxWidth: 680 }}>
              {t(
                "Select any stage below to inspect its engineering purpose, underlying chemistry, and key control parameters. Real processing routes vary by fibre, construction, and product requirements.",
                "প্রতিটি ধাপের উদ্দেশ্য, রসায়ন এবং নিয়ন্ত্রণ প্যারামিটার দেখতে নিচের যেকোনো ধাপ নির্বাচন করুন।"
              )}
            </p>
          </div>
          <WetProcessFlow />
        </div>
      </section>

      {/* 6. Featured Research Highlights */}
      <section className="section section-ivory">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">{t("Research & Innovation", "গবেষণা ও উদ্ভাবন")}</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                {t("Published work & funded projects", "প্রকাশিত গবেষণা ও অনুদানপ্রাপ্ত প্রকল্প")}
              </h2>
            </div>
            <Link href="/research" className="btn btn-outline">
              {t("View Full Repository", "সব গবেষণা দেখুন")} <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-3">
            {featuredResearch.map((item) => (
              <article key={item.slug} className="editorial-card" style={{ padding: "24px", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 12 }}>
                  <span className={`badge ${item.status === "ongoing" ? "badge-ongoing" : "badge-completed"}`}>
                    {item.status}
                  </span>
                  <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                    {item.year}
                  </span>
                </div>
                <h3 className="card-title" style={{ fontSize: "1.16rem", marginBottom: 10 }}>
                  <Link href={`/research/${item.slug}`}>{item.title}</Link>
                </h3>
                <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", lineHeight: 1.55, flex: 1, marginBottom: 14 }}>
                  {item.summary}
                </p>
                <div style={{ borderTop: "1px solid var(--border-hairline)", paddingTop: 12, fontSize: "0.78rem", color: "var(--text-muted)" }}>
                  <div style={{ marginBottom: 6, fontWeight: 500, color: "var(--text-primary)" }}>
                    {item.authors.slice(0, 3).join(", ")}
                    {item.authors.length > 3 ? " et al." : ""}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                    <span className="font-mono" style={{ fontSize: "0.68rem" }}>
                      {item.doi ? `DOI: ${item.doi}` : item.type.toUpperCase()}
                    </span>
                    <Link href={`/research/${item.slug}`} className="text-link" style={{ fontSize: "0.78rem" }}>
                      {t("Details", "বিস্তারিত")} <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Laboratory Showcase */}
      <section className="section section-sage">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">{t("Departmental Facilities", "বিভাগীয় সুবিধাদি")}</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                {t("Four Core Laboratory Categories", "চারটি প্রধান ল্যাবরেটরি বিভাগ")}
              </h2>
            </div>
            <Link href="/laboratories" className="btn btn-outline">
              {t("Laboratory Portal", "ল্যাবরেটরি পোর্টাল")} <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-4">
            {LABORATORIES.map((lab) => {
              const Icon = LAB_ICONS[lab.diagramType];
              return (
                <article key={lab.slug} className="editorial-card" style={{ padding: "24px", display: "flex", flexDirection: "column" }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      backgroundColor: "var(--color-charcoal)",
                      color: "#E6C6AF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 18,
                    }}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="card-title" style={{ marginBottom: 8 }}>
                    {lab.title}
                  </h3>
                  <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", lineHeight: 1.6, flex: 1, marginBottom: 16 }}>
                    {lab.tagline}
                  </p>
                  <Link href={`/laboratories/${lab.slug}`} className="text-link">
                    {t("Inspect lab", "বিস্তারিত দেখুন")} <ArrowRight size={14} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Knowledge Centre & News Split */}
      <section className="section section-white">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 48 }}>
            {/* Knowledge Centre column */}
            <div>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 24, borderBottom: "2px solid var(--color-charcoal)", paddingBottom: 12 }}>
                <div>
                  <span className="eyebrow">{t("Knowledge Centre", "জ্ঞানকোষ")}</span>
                  <h2 className="font-serif" style={{ fontSize: "1.75rem", marginTop: 6 }}>
                    {t("Featured Study Guides", "নির্বাচিত শিক্ষামূলক প্রবন্ধ")}
                  </h2>
                </div>
                <Link href="/knowledge-centre" className="text-link">
                  {t("All articles", "সব প্রবন্ধ")} <ArrowRight size={14} />
                </Link>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {featuredArticles.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/knowledge-centre/${art.slug}`}
                    className="editorial-card"
                    style={{ padding: "18px 20px", display: "block" }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                      <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--color-copper-dark)", textTransform: "uppercase", letterSpacing: "0.08em", display: "inline-flex", alignItems: "center", gap: 5 }}>
                        <BookOpen size={12} aria-hidden="true" /> {art.category}
                      </span>
                      <span className="badge">{art.level}</span>
                    </div>
                    <h3 className="font-serif" style={{ fontSize: "1.14rem", color: "var(--color-charcoal)", marginBottom: 5 }}>
                      {art.title}
                    </h3>
                    <p style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>{art.summary}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* News & Notices column */}
            <div>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 24, borderBottom: "2px solid var(--color-copper)", paddingBottom: 12 }}>
                <div>
                  <span className="eyebrow">{t("Referenced Updates", "সংবাদ ও নোটিশ")}</span>
                  <h2 className="font-serif" style={{ fontSize: "1.75rem", marginTop: 6 }}>
                    {t("News & Notices", "সাম্প্রতিক বিজ্ঞপ্তি")}
                  </h2>
                </div>
                <Link href="/news" className="text-link">
                  {t("All notices", "সব নোটিশ")} <ArrowRight size={14} />
                </Link>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {recentNotices.map((notice) => (
                  <Link
                    key={notice.slug}
                    href={`/news/${notice.slug}`}
                    className="editorial-card"
                    style={{ padding: "18px 20px", display: "block" }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                      <span className="badge">{notice.category}</span>
                      <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-muted)", display: "inline-flex", alignItems: "center", gap: 5 }}>
                        <Calendar size={12} aria-hidden="true" /> {notice.date}
                      </span>
                    </div>
                    <h3 className="font-serif" style={{ fontSize: "1.1rem", color: "var(--color-charcoal)", marginBottom: 5 }}>
                      {notice.title}
                    </h3>
                    <p style={{ fontSize: "0.83rem", color: "var(--text-muted)" }}>
                      Verified Source: {notice.sourceName}
                    </p>
                  </Link>
                ))}
                <Link href="/news#sources" className="text-link" style={{ fontSize: "0.82rem", marginTop: 4 }}>
                  {t("View monitored sources & automated weekly sync log", "যাচাইকৃত সূত্র তালিকা ও স্বয়ংক্রিয় আপডেট লগ দেখুন")} <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>

          {/* Collaborations strip */}
          <div style={{ marginTop: 68, paddingTop: 40, borderTop: "1px solid var(--border-hairline)" }}>
            <span className="font-mono" style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", display: "block", marginBottom: 20 }}>
              {t("Documented Institutional & Industry Collaborations", "প্রকাশিত প্রাতিষ্ঠানিক ও শিল্প সহযোগিতা")}
            </span>
            <div className="grid-4">
              {COLLABORATIONS.map((c) => (
                <div key={c.name} style={{ borderLeft: "2px solid var(--color-teal)", paddingLeft: 16 }}>
                  <div className="font-mono" style={{ fontSize: "0.7rem", color: "var(--color-copper-dark)" }}>
                    {c.period}
                  </div>
                  <div className="font-serif" style={{ fontSize: "1.08rem", fontWeight: 500, marginTop: 4 }}>
                    {c.name}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 2 }}>
                    {c.partner}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
