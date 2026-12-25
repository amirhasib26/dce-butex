"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { TechnicalDiagram } from "@/components/ScientificDiagrams";
import { useApp } from "@/components/AppProviders";

export function ArticleDetailClient({ slug }: { slug: string }) {
  const { cms } = useApp();
  const article = cms.articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <>
        <PageHero
          eyebrow="Knowledge Centre"
          title="Article not found"
          lead="The requested study guide could not be located."
          breadcrumbs={[{ label: "Knowledge Centre", href: "/knowledge-centre" }, { label: "Not Found" }]}
        />
        <section className="section section-ivory">
          <div className="container">
            <Link href="/knowledge-centre" className="btn btn-primary">
              <ArrowLeft size={15} /> Back to Knowledge Centre
            </Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={`${article.category} · ${article.level} · ${article.readTime}`}
        title={article.title}
        lead={article.summary}
        breadcrumbs={[{ label: "Knowledge Centre", href: "/knowledge-centre" }, { label: article.category }]}
      />

      <section className="section section-ivory">
        <div className="container-narrow">
          <article className="editorial-panel" style={{ background: "#FFFFFF", padding: "36px" }}>
            {article.diagramType && (
              <div style={{ marginBottom: 28 }}>
                <TechnicalDiagram type={article.diagramType} />
              </div>
            )}

            {article.equations && article.equations.length > 0 && (
              <div style={{ marginBottom: 24 }}>
                {article.equations.map((eq) => (
                  <div key={eq.label} className="equation-box">
                    <div className="font-mono" style={{ fontSize: "0.7rem", color: "var(--color-copper-dark)", textTransform: "uppercase", marginBottom: 4 }}>
                      {eq.label}
                    </div>
                    <div style={{ fontSize: "1.08rem", fontWeight: 600, marginBottom: 6 }}>{eq.formula}</div>
                    <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.84rem", color: "var(--text-secondary)" }}>
                      {eq.explanation}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="prose">
              {article.sections.map((sec) => (
                <section key={sec.heading}>
                  <h2>{sec.heading}</h2>
                  {sec.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                  {sec.bullets && (
                    <ul>
                      {sec.bullets.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  )}
                </section>
              ))}

              <h2>Authoritative References</h2>
              <ul>
                {article.references.map((ref) => (
                  <li key={ref.label}>
                    {ref.url ? (
                      <a href={ref.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-teal)", textDecoration: "underline", display: "inline-flex", alignItems: "center", gap: 4 }}>
                        {ref.label} <ExternalLink size={12} />
                      </a>
                    ) : (
                      ref.label
                    )}
                  </li>
                ))}
              </ul>

              <h3>Suggested Further Reading</h3>
              <ul>
                {article.furtherReading.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>

            <div style={{ marginTop: 32, paddingTop: 20, borderTop: "1px solid var(--border-hairline)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <Link href="/knowledge-centre" className="btn btn-outline btn-sm">
                <ArrowLeft size={14} /> Back to Library
              </Link>
              <Link href="/knowledge-centre#tools" className="btn btn-primary btn-sm">
                Try Interactive Chemistry Tools
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
