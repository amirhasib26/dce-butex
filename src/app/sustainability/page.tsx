import React from "react";
import { ArrowUpRight, Info, Leaf, Droplets, Recycle, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { TechnicalDiagram } from "@/components/ScientificDiagrams";
import { SITE_META } from "@/data/site-data";

export const metadata = {
  title: "Industry & Sustainability",
  description:
    "Sustainable textile chemistry, ZDHC/OEKO-TEX/IFC resources, wastewater management, circular economy, and cleaner production in Bangladesh's textile industry.",
};

const PILLARS = [
  { icon: ShieldCheck, title: "Chemical Management & Safer Alternatives", desc: "Screening restricted substances (APEOs, heavy metals, carcinogenic arylamines, PFAS) at input via Manufacturing Restricted Substances Lists (MRSLs) rather than relying solely on end-of-pipe removal." },
  { icon: Droplets, title: "Wastewater Treatment & Water Efficiency", desc: "Optimizing liquor ratios, reuse loops, biological/chemical ETP stages, adsorption media, and sludge handling to protect Bangladesh's surface water ecosystems." },
  { icon: Leaf, title: "Natural Dyes & Bio-Based Chemistry", desc: "Valorizing agricultural and aquatic biomass (tea waste, water hyacinth, catechu, fruit peel eco-enzymes) while transparently evaluating fastness and scalability limits." },
  { icon: Recycle, title: "Circular Economy & Waste Recycling", desc: "Pre-consumer solid waste (jhoot) tracking, fibre-to-fibre recycling, life cycle assessment (LCA), and decarbonisation aligned with national and global climate targets." },
];

const RESOURCES = [
  {
    name: "ZDHC Foundation (Roadmap to Zero)",
    type: "Independent Industry Framework",
    url: SITE_META.officialLinks.zdhc,
    desc: "Publishes the ZDHC MRSL, Wastewater Guidelines, and Sustainable Chemical Management Framework guiding input chemistry control across global textile supply chains.",
  },
  {
    name: "OEKO-TEX® Association",
    type: "Independent Certification System",
    url: SITE_META.officialLinks.oekoTex,
    desc: "Provides product and chemical certifications including STANDARD 100, ECO PASSPORT (for dyes/auxiliaries), STeP, and MADE IN GREEN.",
  },
  {
    name: "International Finance Corporation (IFC)",
    type: "Multilateral Technical Guidance",
    url: SITE_META.officialLinks.ifc,
    desc: "Publishes Environmental, Health, and Safety (EHS) Guidelines for textile manufacturing and supports resource-efficiency initiatives.",
  },
  {
    name: "IARC Monographs No. 99 (NCBI Bookshelf)",
    type: "Scientific / Toxicological Reference",
    url: SITE_META.officialLinks.iarc,
    desc: "Authoritative scientific review on organic dye chemistry, aromatic amines, reductive cleavage, and carcinogenic risk evaluations.",
  },
  {
    name: "SWITCH2CE (Circular Economy)",
    type: "International Programme",
    url: SITE_META.officialLinks.switch2ce,
    desc: "Supports circular economy transitions in global value chains, including documented capacity-building engagement with BUTEX DCE.",
  },
];

const TOPICS = [
  "Sustainable Textile Chemistry",
  "Chemical Inventory & SDS Management",
  "Textile Wastewater & ETP Optimization",
  "Water, Steam & Energy Efficiency",
  "Natural Colourants & Bio-Mordants",
  "Circular Economy & Pre-Consumer Waste",
  "Mechanical & Chemical Textile Recycling",
  "Safer Chemical Substitution (ZDHC MRSL)",
  "Bangladesh Environmental Regulations (DoE)",
  "Cleaner Production & Decarbonisation",
];

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Industry & Sustainability"
        title="Cleaner Production, Chemical Safety & Circularity"
        lead="Connecting Bangladesh's textile chemical transition with scientific evidence, international standards, waste valorization, and responsible resource stewardship."
        breadcrumbs={[{ label: "Industry & Sustainability" }]}
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="callout-info" style={{ marginBottom: 36 }}>
            <Info size={17} style={{ marginTop: 2, flexShrink: 0 }} />
            <span>
              <strong>Governance &amp; Attribution Distinction:</strong> Organizations listed below (ZDHC, OEKO-TEX®, IFC, IARC) are <strong>independent external standards, certification bodies, or scientific institutions</strong>—they are <em>not</em> university policies, BUTEX regulations, or departmental certifications.
            </span>
          </div>

          <div className="grid-2" style={{ gap: 24, marginBottom: 40 }}>
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <article key={p.title} className="editorial-card" style={{ padding: "26px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                    <div style={{ width: 40, height: 40, background: "var(--color-charcoal)", color: "#E6C6AF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={18} />
                    </div>
                    <h2 className="font-serif" style={{ fontSize: "1.28rem" }}>{p.title}</h2>
                  </div>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>{p.desc}</p>
                </article>
              );
            })}
          </div>

          <TechnicalDiagram type="etp" />
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 40, alignItems: "start" }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: 12 }}>Focus Areas</span>
              <h2 className="section-title" style={{ marginBottom: 20 }}>Key Sustainability Themes</h2>
              <div style={{ display: "grid", gap: 10 }}>
                {TOPICS.map((topic, idx) => (
                  <div key={topic} style={{ display: "flex", gap: 12, padding: "11px 14px", background: "var(--color-ivory-tint)", border: "1px solid var(--border-hairline)" }}>
                    <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--color-copper-dark)" }}>{String(idx + 1).padStart(2, "0")}</span>
                    <span style={{ fontSize: "0.9rem" }}>{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow" style={{ marginBottom: 12 }}>External Resource Directory</span>
              <h2 className="section-title" style={{ marginBottom: 20 }}>Standards &amp; Technical Guidance</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {RESOURCES.map((res) => (
                  <a
                    key={res.name}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-card"
                    style={{ padding: "18px 20px", display: "block" }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 6 }}>
                      <span className="badge">{res.type}</span>
                      <ArrowUpRight size={15} color="#9F5A2D" />
                    </div>
                    <h3 className="font-serif" style={{ fontSize: "1.16rem", marginBottom: 4 }}>{res.name}</h3>
                    <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>{res.desc}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
