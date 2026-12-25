import React from "react";
import { Camera, ArrowUpRight, AlertCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE_META } from "@/data/site-data";
import { assetPath } from "@/lib/assets";

export const metadata = {
  title: "Gallery & Material Plates",
  description:
    "Editorial material studies illustrating textile fibres, pigments, and engineering geometry alongside reserved archive slots for official BUTEX DCE institutional photography.",
};

const MATERIAL_PLATES = [
  {
    src: "/images/hero-yarns.jpg",
    title: "Plate 01 — Dyed Cotton & Silk Tension Study",
    caption: "Illustrative editorial study depicting the portal's core palette: deep charcoal green, dark teal, warm ivory, and copper terracotta.",
    category: "Colour & Yarn",
  },
  {
    src: "/images/pillar-fibres.jpg",
    title: "Plate 02 — Cellulosic & Synthetic Fibre Specimen",
    caption: "Illustrative comparison of unbleached cotton, golden jute bast fibre, and white filament polymers on archival paper.",
    category: "Fibre Science",
  },
  {
    src: "/images/pillar-pigments.jpg",
    title: "Plate 03 — Natural & Mineral Pigment Powders",
    caption: "Illustrative still-life of botanical indigo, Acacia catechu ochre/brown, amber extract, and mineral charcoal pigments.",
    category: "Dye Chemistry",
  },
  {
    src: "/images/pillar-processing.jpg",
    title: "Plate 04 — Woven Tonal Gradient Swatches",
    caption: "Illustrative woven textile swatches transitioning from unbleached ecru through celadon grey to deep pine charcoal.",
    category: "Wet Processing",
  },
  {
    src: "/images/pillar-engineering.jpg",
    title: "Plate 05 — Tubular Heat-Exchange Geometry",
    caption: "Illustrative architectural macro representing chemical process engineering, fluid flow, and heat transfer surfaces.",
    category: "Process Engineering",
  },
  {
    src: "/images/pillar-sustainability.jpg",
    title: "Plate 06 — Bio-Based & Circular Feedstocks",
    caption: "Illustrative flatlay of dried tea leaves, water hyacinth leaf specimen, catechu bark chips, recycled cotton yarn, and cellulose pulp.",
    category: "Sustainability",
  },
];

const ARCHIVE_SLOTS = [
  { title: "DCE Laboratories & Practical Sessions", note: "Awaiting permission-cleared photographs of Synthesis, Analytical, Testing, and Application Labs." },
  { title: "Global Change Award 2025 & Convocation", note: "Officially documented on butex.edu.bd/ddce and facebook.com/butex.dce." },
  { title: "SWITCH2CE Programme & Industrial Visits", note: "Reserved for licensed cohort photographs (e.g., DCE 49 at BGMEA, 2026)." },
  { title: "SMART DYEING Team & Industry Exchanges", note: "Reserved for authorized project photography from Impress-Newtex & HAMS Group exchanges." },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Visual Archive"
        title="Material Studies & Institutional Photography Slots"
        lead="In strict adherence to institutional photography ethics, no fabricated photographs of faculty, students, laboratories, or campus buildings are displayed. All images below are explicitly labelled illustrative material studies."
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="callout-review" style={{ marginBottom: 32 }}>
            <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              <strong>Authentic Photography Policy:</strong> To view genuine published photographs of DCE faculty, students, events, and ceremonies, visit the official{" "}
              <a href={SITE_META.officialLinks.dceOfficial} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
                BUTEX DCE webpage
              </a>{" "}
              and{" "}
              <a href={SITE_META.facebook} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
                Department Facebook Page
              </a>.
            </span>
          </div>

          <span className="eyebrow" style={{ marginBottom: 14 }}>Illustrative Editorial Plates</span>
          <h2 className="section-title" style={{ marginBottom: 28 }}>Textile Chemistry Material Studies</h2>

          <div className="grid-3" style={{ gap: 24, marginBottom: 56 }}>
            {MATERIAL_PLATES.map((plate) => (
              <figure key={plate.title} className="editorial-card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ aspectRatio: "4 / 3", overflow: "hidden" }}>
                  <img src={assetPath(plate.src)} alt={plate.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <figcaption style={{ padding: "18px 20px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <span className="font-mono" style={{ fontSize: "0.66rem", color: "var(--color-copper-dark)", textTransform: "uppercase", marginBottom: 6 }}>
                    {plate.category} · Illustrative
                  </span>
                  <div className="font-serif" style={{ fontSize: "1.1rem", marginBottom: 6 }}>{plate.title}</div>
                  <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>{plate.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div style={{ borderTop: "1px solid var(--border-hairline)", paddingTop: 44 }}>
            <span className="eyebrow" style={{ marginBottom: 12 }}>Awaiting Official Licensing</span>
            <h2 className="section-title" style={{ marginBottom: 24 }}>Reserved Institutional Photo Archive</h2>
            <div className="grid-2" style={{ gap: 20 }}>
              {ARCHIVE_SLOTS.map((slot) => (
                <div
                  key={slot.title}
                  style={{
                    border: "1px dashed var(--border-strong)",
                    background: "var(--color-ivory-tint)",
                    padding: "28px 24px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--color-teal)", fontFamily: "var(--font-mono)", fontSize: "0.7rem", textTransform: "uppercase", marginBottom: 8 }}>
                    <Camera size={15} /> Official Media Placeholder
                  </div>
                  <h3 className="font-serif" style={{ fontSize: "1.22rem", marginBottom: 6 }}>{slot.title}</h3>
                  <p style={{ fontSize: "0.84rem", color: "var(--text-muted)", marginBottom: 12 }}>{slot.note}</p>
                  <a href={SITE_META.facebook} target="_blank" rel="noopener noreferrer" className="text-link" style={{ fontSize: "0.8rem" }}>
                    Browse Official Updates <ArrowUpRight size={13} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
