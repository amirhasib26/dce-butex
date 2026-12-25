"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowRight, BookOpen } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { InteractiveTools } from "@/components/InteractiveTools";
import { useApp } from "@/components/AppProviders";
import { KNOWLEDGE_CATEGORIES, GLOSSARY_TERMS } from "@/data/knowledge-data";

export default function KnowledgeCentrePage() {
  const { cms } = useApp();
  const [category, setCategory] = useState<string>("all");
  const [articleQuery, setArticleQuery] = useState("");
  const [glossaryQuery, setGlossaryQuery] = useState("");

  const filteredArticles = useMemo(() => {
    const q = articleQuery.trim().toLowerCase();
    return cms.articles.filter((a) => {
      if (category !== "all" && a.category !== category) return false;
      if (!q) return true;
      return a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q) || a.category.toLowerCase().includes(q);
    });
  }, [cms.articles, category, articleQuery]);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (g) => g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  return (
    <>
      <PageHero
        eyebrow="Educational Platform"
        title="DCE Knowledge Centre"
        lead="Structured technical guides across colour chemistry, dye classes, textile chemical processing, polymer science, chemical engineering, analytical methods, and environmental engineering—paired with interactive calculation tools and a searchable glossary."
        breadcrumbs={[{ label: "Knowledge Centre" }]}
      />

      {/* Interactive Tools */}
      <section id="tools" className="section section-ivory">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Interactive Educational Lab</span>
            <h2 className="section-title">Explorers, Matrices &amp; Validated Calculators</h2>
            <p className="lead" style={{ maxWidth: 720 }}>
              Every calculator states its mathematical formula, assumptions, and limitations explicitly. Do not substitute educational compatibility charts for plant-specific dye-trial validation.
            </p>
          </div>
          <InteractiveTools />
        </div>
      </section>

      {/* Filterable Article Library */}
      <section id="articles" className="section section-white">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Technical Reading Room</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>Educational Article Library</h2>
            </div>
            <div style={{ position: "relative", minWidth: 260 }}>
              <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
              <input
                type="search"
                className="input"
                style={{ paddingLeft: 36 }}
                value={articleQuery}
                onChange={(e) => setArticleQuery(e.target.value)}
                placeholder="Filter articles…"
                aria-label="Filter knowledge centre articles"
              />
            </div>
          </div>

          <div className="tab-bar">
            <button type="button" className={`tab-btn ${category === "all" ? "tab-btn-active" : ""}`} onClick={() => setCategory("all")}>
              All Categories ({cms.articles.length})
            </button>
            {KNOWLEDGE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`tab-btn ${category === cat ? "tab-btn-active" : ""}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-2" style={{ gap: 22 }}>
            {filteredArticles.map((art) => (
              <article key={art.slug} className="editorial-card" style={{ padding: "24px", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 10 }}>
                  <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--color-copper-dark)", textTransform: "uppercase", display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <BookOpen size={12} /> {art.category}
                  </span>
                  <span className="badge">{art.level}</span>
                </div>
                <h3 className="font-serif" style={{ fontSize: "1.28rem", marginBottom: 8 }}>
                  <Link href={`/knowledge-centre/${art.slug}`}>{art.title}</Link>
                </h3>
                <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.6, flex: 1, marginBottom: 16 }}>
                  {art.summary}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid var(--border-hairline)", paddingTop: 12 }}>
                  <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{art.readTime}</span>
                  <Link href={`/knowledge-centre/${art.slug}`} className="text-link">
                    Read Article &amp; Diagrams <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Searchable Scientific Glossary */}
      <section id="glossary" className="section section-sage">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Reference Index</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>Scientific Glossary</h2>
            </div>
            <div style={{ position: "relative", minWidth: 260 }}>
              <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
              <input
                type="search"
                className="input"
                style={{ paddingLeft: 36 }}
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Search term or definition…"
                aria-label="Search scientific glossary"
              />
            </div>
          </div>

          <div className="grid-3" style={{ gap: 16 }}>
            {filteredGlossary.map((g) => (
              <div key={g.term} className="editorial-card" style={{ padding: "18px 20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, marginBottom: 6 }}>
                  <h3 className="font-serif" style={{ fontSize: "1.14rem" }}>{g.term}</h3>
                  <span className="font-mono" style={{ fontSize: "0.64rem", color: "var(--color-copper-dark)", textTransform: "uppercase" }}>{g.category}</span>
                </div>
                <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>{g.definition}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
