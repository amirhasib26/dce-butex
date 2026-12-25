import React from "react";
import Link from "next/link";
import { ArrowRight, FlaskConical, Microscope, ClipboardCheck, Layers, AlertCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { LABORATORIES } from "@/data/site-data";
import { assetPath } from "@/lib/assets";

const LAB_ICONS = {
  synthesis: FlaskConical,
  analytical: Microscope,
  testing: ClipboardCheck,
  application: Layers,
};

export const metadata = {
  title: "Laboratories",
  description:
    "Overview of the four core laboratory categories at DCE, BUTEX: Synthesis, Analytical, Testing, and Application Laboratories.",
};

export default function LaboratoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Departmental Facilities"
        title="DCE Laboratory Portal"
        lead="Four integrated laboratory environments supporting practical instruction, chemical analysis, standardized textile testing, dye application, and applied engineering research."
        breadcrumbs={[{ label: "Laboratories" }]}
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="callout-review" style={{ marginBottom: 32 }}>
            <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              <strong>Equipment &amp; Photography Integrity Notice:</strong> Named instrument models, brand inventories, and unverified lab photographs are intentionally omitted. Each laboratory page lists confirmed functional categories and marks specific inventory items for verification against DCE&apos;s current official asset register.
            </span>
          </div>

          <div className="grid-2" style={{ gap: 28 }}>
            {LABORATORIES.map((lab, idx) => {
              const Icon = LAB_ICONS[lab.diagramType];
              return (
                <article key={lab.slug} className="editorial-card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  <div style={{ aspectRatio: "16 / 9", overflow: "hidden", position: "relative" }}>
                    <img
                      src={assetPath(lab.illustrativeImage)}
                      alt={`Illustrative material plate representing ${lab.title}`}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <div
                      className="font-mono"
                      style={{
                        position: "absolute",
                        bottom: 10,
                        left: 10,
                        background: "rgba(23,42,49,0.88)",
                        color: "#E6C6AF",
                        fontSize: "0.62rem",
                        padding: "4px 8px",
                        letterSpacing: "0.06em",
                      }}
                    >
                      ILLUSTRATIVE MATERIAL PLATE — NOT AN ACTUAL LAB PHOTO
                    </div>
                  </div>
                  <div style={{ padding: "26px", flex: 1, display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                      <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--color-copper-dark)" }}>
                        LAB 0{idx + 1}
                      </span>
                      <Icon size={20} color="#29464A" aria-hidden="true" />
                    </div>
                    <h2 className="font-serif" style={{ fontSize: "1.55rem", marginBottom: 8 }}>{lab.title}</h2>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6, flex: 1, marginBottom: 18 }}>
                      {lab.overview}
                    </p>
                    <Link href={`/laboratories/${lab.slug}`} className="btn btn-primary btn-sm" style={{ alignSelf: "flex-start" }}>
                      Open {lab.shortTitle} Page <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
