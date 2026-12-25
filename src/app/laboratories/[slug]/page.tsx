import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, AlertCircle, ShieldCheck, CheckCircle2, Camera } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { TechnicalDiagram } from "@/components/ScientificDiagrams";
import { LABORATORIES } from "@/data/site-data";
import { assetPath } from "@/lib/assets";

export function generateStaticParams() {
  return LABORATORIES.map((lab) => ({ slug: lab.slug }));
}

export default async function LabDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lab = LABORATORIES.find((l) => l.slug === slug);
  if (!lab) notFound();

  return (
    <>
      <PageHero
        eyebrow="Departmental Laboratory"
        title={lab.title}
        lead={lab.tagline}
        breadcrumbs={[{ label: "Laboratories", href: "/laboratories" }, { label: lab.shortTitle }]}
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="detail-layout">
            <div style={{ display: "flex", flexDirection: "column", gap: 28, minWidth: 0 }}>
              <div className="editorial-panel" style={{ background: "#FFFFFF" }}>
                <h2 className="font-serif" style={{ fontSize: "1.6rem", marginBottom: 12 }}>Introduction &amp; Scope</h2>
                <p style={{ fontSize: "0.96rem", color: "var(--text-secondary)", lineHeight: 1.72, marginBottom: 20 }}>
                  {lab.overview}
                </p>
                <TechnicalDiagram type={lab.diagramType} />
              </div>

              <div className="grid-2" style={{ gap: 20 }}>
                <div className="editorial-panel" style={{ background: "#FFFFFF" }}>
                  <h3 className="font-serif" style={{ fontSize: "1.28rem", marginBottom: 12 }}>Laboratory Objectives</h3>
                  <ul style={{ paddingLeft: 18, fontSize: "0.89rem", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: 8 }}>
                    {lab.objectives.map((o) => <li key={o}>{o}</li>)}
                  </ul>
                </div>
                <div className="editorial-panel" style={{ background: "#FFFFFF" }}>
                  <h3 className="font-serif" style={{ fontSize: "1.28rem", marginBottom: 12 }}>Research Applications</h3>
                  <ul style={{ paddingLeft: 18, fontSize: "0.89rem", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: 8 }}>
                    {lab.researchApplications.map((r) => <li key={r}>{r}</li>)}
                  </ul>
                </div>
              </div>

              <div className="editorial-panel" style={{ background: "#FFFFFF" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
                  <h3 className="font-serif" style={{ fontSize: "1.32rem" }}>Equipment Categories</h3>
                  <span className="badge badge-review">Inventory Verification Pending</span>
                </div>
                <div className="callout-review" style={{ marginBottom: 16 }}>
                  <AlertCircle size={16} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span>{lab.equipmentVerificationNote}</span>
                </div>
                <div className="grid-2" style={{ gap: 12 }}>
                  {lab.equipmentCategories.map((eq) => (
                    <div key={eq} style={{ padding: "12px 14px", background: "var(--color-ivory-tint)", border: "1px solid var(--border-hairline)", fontSize: "0.86rem" }}>
                      {eq}
                    </div>
                  ))}
                </div>
              </div>

              <div className="editorial-panel" style={{ background: "#172A31", color: "#F4F1E9", border: "none" }}>
                <h3 className="font-serif" style={{ fontSize: "1.32rem", color: "#FFFFFF", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
                  <ShieldCheck size={18} color="#E6C6AF" /> Safety &amp; Chemical Hygiene Information
                </h3>
                <ul style={{ paddingLeft: 18, fontSize: "0.9rem", color: "#C9D5D0", display: "flex", flexDirection: "column", gap: 9 }}>
                  {lab.safetyProtocols.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </div>

            <aside style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <figure style={{ border: "1px solid var(--border-hairline)", background: "#FFFFFF" }}>
                <img src={assetPath(lab.illustrativeImage)} alt={`Illustrative material texture for ${lab.title}`} style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} />
                <figcaption className="figure-caption">
                  Illustrative material study only — replace with authorized photograph of BUTEX DCE&apos;s actual {lab.title}.
                </figcaption>
              </figure>

              <div className="editorial-panel" style={{ background: "#FFFFFF", borderStyle: "dashed", borderColor: "var(--border-strong)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--color-copper-dark)", fontFamily: "var(--font-mono)", fontSize: "0.7rem", textTransform: "uppercase", marginBottom: 8 }}>
                  <Camera size={14} /> Official Photo Slot
                </div>
                <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                  Reserved for verified, permission-cleared photography of the physical {lab.title} at BUTEX.
                </p>
              </div>

              <div className="editorial-panel" style={{ background: "#FFFFFF" }}>
                <h3 className="font-serif" style={{ fontSize: "1.18rem", marginBottom: 10 }}>Related Academic Activities</h3>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                  {lab.academicActivities.map((a) => (
                    <li key={a} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                      <CheckCircle2 size={14} color="#29464A" style={{ flexShrink: 0, marginTop: 4 }} />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="editorial-panel" style={{ background: "var(--color-sage)" }}>
                <div className="font-mono" style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 10 }}>Other Laboratories</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {LABORATORIES.filter((l) => l.slug !== lab.slug).map((other) => (
                    <Link key={other.slug} href={`/laboratories/${other.slug}`} className="text-link" style={{ color: "var(--color-charcoal)" }}>
                      {other.title}
                    </Link>
                  ))}
                </div>
              </div>

              <Link href="/laboratories" className="btn btn-outline">
                <ArrowLeft size={15} /> Back to All Labs
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
