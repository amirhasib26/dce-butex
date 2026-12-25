import React from "react";

export function BrandMark({ light = false }: { light?: boolean }) {
  const stroke = light ? "#F4F1E9" : "#172A31";
  const accent = "#C77A46";
  const fill = light ? "rgba(244,241,233,0.08)" : "rgba(23,42,49,0.05)";
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="46" height="46" rx="2" fill={fill} stroke={stroke} strokeWidth="1.2" />
      {/* Benzene ring representing aromatic dye chemistry */}
      <polygon
        points="24,8 37,15.5 37,32.5 24,40 11,32.5 11,15.5"
        stroke={stroke}
        strokeWidth="1.6"
        fill="none"
      />
      <circle cx="24" cy="24" r="6.5" stroke={accent} strokeWidth="1.6" />
      {/* Warp & weft textile thread intersection */}
      <line x1="16" y1="24" x2="32" y2="24" stroke={stroke} strokeWidth="1.1" opacity="0.65" />
      <line x1="24" y1="16" x2="24" y2="32" stroke={stroke} strokeWidth="1.1" opacity="0.65" />
      <circle cx="24" cy="8" r="2" fill={accent} />
      <circle cx="24" cy="40" r="2" fill={accent} />
    </svg>
  );
}

export function MolecularBackdrop() {
  return (
    <svg
      viewBox="0 0 640 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{
        position: "absolute",
        right: "-60px",
        top: "-20px",
        width: "560px",
        height: "360px",
        opacity: 0.08,
        pointerEvents: "none",
      }}
    >
      <g stroke="#F4F1E9" strokeWidth="1.4">
        <polygon points="120,90 175,122 175,186 120,218 65,186 65,122" />
        <circle cx="120" cy="154" r="32" strokeDasharray="4 4" />
        <line x1="175" y1="154" x2="235" y2="154" />
        <line x1="175" y1="162" x2="235" y2="162" stroke="#C77A46" strokeWidth="2" />
        <polygon points="290,90 345,122 345,186 290,218 235,186 235,122" />
        <circle cx="290" cy="154" r="32" strokeDasharray="4 4" />
        <line x1="345" y1="122" x2="405" y2="90" />
        <polygon points="460,60 515,92 515,156 460,188 405,156 405,92" />
        <line x1="290" y1="218" x2="290" y2="275" />
        <line x1="120" y1="218" x2="120" y2="275" />
        <polygon points="290,275 345,307 345,360 235,360 235,307" />
      </g>
      <g fill="#C77A46">
        <circle cx="175" cy="154" r="4" />
        <circle cx="235" cy="154" r="4" />
        <circle cx="460" cy="60" r="4" />
      </g>
    </svg>
  );
}

export function TechnicalDiagram({
  type,
}: {
  type: "chromophore" | "cielab" | "reactive-bond" | "wet-process" | "beer-lambert" | "polymer" | "etp" | "synthesis" | "analytical" | "testing" | "application";
}) {
  if (type === "chromophore" || type === "synthesis") {
    return (
      <figure style={{ border: "1px solid var(--border-hairline)", background: "#FFFFFF" }}>
        <svg viewBox="0 0 680 240" width="100%" role="img" aria-label="Azo dye chromophore and auxochrome schematic">
          <rect width="680" height="240" fill="#FAF8F3" />
          {/* Left aromatic ring */}
          <polygon points="150,70 198,98 198,154 150,182 102,154 102,98" fill="none" stroke="#172A31" strokeWidth="2.2" />
          <circle cx="150" cy="126" r="29" fill="none" stroke="#29464A" strokeWidth="1.4" strokeDasharray="5 4" />
          {/* Auxochrome / Acceptor -NO2 */}
          <line x1="102" y1="126" x2="64" y2="126" stroke="#172A31" strokeWidth="2" />
          <text x="20" y="131" fontFamily="IBM Plex Mono, monospace" fontSize="14" fill="#29464A" fontWeight="600">O₂N</text>
          {/* Azo chromophore -N=N- */}
          <line x1="198" y1="126" x2="255" y2="126" stroke="#C77A46" strokeWidth="2.2" />
          <text x="260" y="132" fontFamily="IBM Plex Mono, monospace" fontSize="17" fill="#C77A46" fontWeight="700">N = N</text>
          <line x1="322" y1="126" x2="378" y2="126" stroke="#C77A46" strokeWidth="2.2" />
          {/* Right aromatic ring */}
          <polygon points="426,70 474,98 474,154 426,182 378,154 378,98" fill="none" stroke="#172A31" strokeWidth="2.2" />
          <circle cx="426" cy="126" r="29" fill="none" stroke="#29464A" strokeWidth="1.4" strokeDasharray="5 4" />
          {/* Electron-donating auxochrome -NR2 */}
          <line x1="474" y1="126" x2="516" y2="126" stroke="#172A31" strokeWidth="2" />
          <text x="524" y="131" fontFamily="IBM Plex Mono, monospace" fontSize="14" fill="#172A31" fontWeight="600">N(R)₂</text>
          {/* Solubilizing group -SO3Na */}
          <line x1="150" y1="182" x2="150" y2="206" stroke="#172A31" strokeWidth="1.8" />
          <text x="115" y="224" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#51666B">SO₃⁻ Na⁺</text>
          {/* Annotations */}
          <line x1="252" y1="90" x2="326" y2="90" stroke="#C77A46" strokeWidth="1.2" />
          <text x="220" y="72" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#9F5A2D">CHROMOPHORE (–N=N–)</text>
          <text x="20" y="42" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#29464A">ELECTRON ACCEPTOR</text>
          <text x="480" y="42" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#29464A">AUXOCHROME (DONOR)</text>
          <text x="462" y="216" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#51666B">Push–pull π-conjugation lowers ΔE</text>
        </svg>
        <figcaption className="figure-caption">
          Fig. Schematic donor–acceptor azo chromophore architecture (educational diagram; adapted conceptually from IARC Monograph No. 99).
        </figcaption>
      </figure>
    );
  }

  if (type === "reactive-bond") {
    return (
      <figure style={{ border: "1px solid var(--border-hairline)", background: "#FFFFFF" }}>
        <svg viewBox="0 0 680 210" width="100%" role="img" aria-label="Reactive dye covalent fixation versus hydrolysis">
          <rect width="680" height="210" fill="#FAF8F3" />
          {/* Target Fixation */}
          <rect x="24" y="24" width="632" height="72" fill="#E4EDE8" stroke="#9DB7A8" strokeWidth="1" />
          <text x="40" y="46" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill="#1C4435" fontWeight="600">PATHWAY A — TARGET COVALENT FIXATION (ALKALINE pH)</text>
          <text x="40" y="75" fontFamily="IBM Plex Mono, monospace" fontSize="14.5" fill="#172A31">
            [Chromophore]–SO₃⁻ · [Anchor–Cl]  +  Cell–O⁻   →   [Chromophore]–[Anchor]–O–Cell  +  Cl⁻
          </text>
          {/* Competing Hydrolysis */}
          <rect x="24" y="114" width="632" height="72" fill="#F9ECDF" stroke="#D6A47C" strokeWidth="1" />
          <text x="40" y="136" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill="#7C3F16" fontWeight="600">PATHWAY B — COMPETING HYDROLYSIS (EFFLUENT LOSS)</text>
          <text x="40" y="165" fontFamily="IBM Plex Mono, monospace" fontSize="14.5" fill="#172A31">
            [Chromophore]–SO₃⁻ · [Anchor–Cl]  +  OH⁻       →   [Chromophore]–[Anchor]–OH (unfixed) + Cl⁻
          </text>
        </svg>
        <figcaption className="figure-caption">
          Fig. Competing nucleophilic substitution pathways during reactive dyeing of cellulosic substrates.
        </figcaption>
      </figure>
    );
  }

  if (type === "cielab" || type === "testing") {
    return (
      <figure style={{ border: "1px solid var(--border-hairline)", background: "#FFFFFF" }}>
        <svg viewBox="0 0 680 250" width="100%" role="img" aria-label="CIELAB colour space axes L* a* b*">
          <rect width="680" height="250" fill="#FAF8F3" />
          {/* Ellipse a* b* plane */}
          <ellipse cx="260" cy="130" rx="135" ry="62" fill="#EAE4D6" stroke="#172A31" strokeWidth="1.4" />
          {/* L* vertical axis */}
          <line x1="260" y1="22" x2="260" y2="230" stroke="#172A31" strokeWidth="2" />
          {/* a* axis */}
          <line x1="115" y1="130" x2="405" y2="130" stroke="#29464A" strokeWidth="1.8" />
          {/* b* axis */}
          <line x1="205" y1="184" x2="315" y2="76" stroke="#C77A46" strokeWidth="1.8" />
          <circle cx="260" cy="24" r="7" fill="#FFFFFF" stroke="#172A31" strokeWidth="1.5" />
          <text x="275" y="29" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#172A31">L* = 100 (White)</text>
          <circle cx="260" cy="228" r="7" fill="#172A31" />
          <text x="275" y="233" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#172A31">L* = 0 (Black)</text>
          <text x="64" y="135" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#29464A">−a* (Green)</text>
          <text x="412" y="135" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#9F5A2D">+a* (Red)</text>
          <text x="322" y="75" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#9F5A2D">+b* (Yellow)</text>
          <text x="122" y="200" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#29464A">−b* (Blue)</text>
          {/* Right formula panel */}
          <rect x="495" y="62" width="162" height="126" fill="#FFFFFF" stroke="#172A31" strokeWidth="1" />
          <text x="510" y="88" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill="#9F5A2D" fontWeight="600">COLOUR METRICS</text>
          <text x="510" y="114" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#172A31">C* = √(a*² + b*²)</text>
          <text x="510" y="138" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#172A31">h° = atan2(b*, a*)</text>
          <text x="510" y="164" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#51666B">Illuminant: D65 / 10°</text>
        </svg>
        <figcaption className="figure-caption">
          Fig. CIE 1976 L*a*b* opponent-colour coordinate geometry used in instrumental textile shade evaluation.
        </figcaption>
      </figure>
    );
  }

  if (type === "beer-lambert" || type === "analytical") {
    return (
      <figure style={{ border: "1px solid var(--border-hairline)", background: "#FFFFFF" }}>
        <svg viewBox="0 0 680 200" width="100%" role="img" aria-label="Beer-Lambert spectrophotometry schematic">
          <rect width="680" height="200" fill="#FAF8F3" />
          {/* Source */}
          <rect x="34" y="72" width="90" height="56" fill="#172A31" />
          <text x="51" y="104" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#F4F1E9">Source</text>
          {/* Incident beam */}
          <line x1="124" y1="100" x2="220" y2="100" stroke="#C77A46" strokeWidth="4" />
          <text x="148" y="88" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#9F5A2D">I₀ (λmax)</text>
          {/* Monochromator */}
          <polygon points="220,66 254,100 220,134" fill="#D9E0D8" stroke="#172A31" strokeWidth="1.5" />
          <line x1="254" y1="100" x2="318" y2="100" stroke="#29464A" strokeWidth="3.5" />
          {/* Cuvette */}
          <rect x="318" y="54" width="74" height="92" fill="#C9E0DF" stroke="#172A31" strokeWidth="2" />
          <text x="331" y="104" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#172A31">c, l</text>
          <line x1="318" y1="164" x2="392" y2="164" stroke="#172A31" strokeWidth="1.2" />
          <text x="328" y="180" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill="#51666B">path l (cm)</text>
          {/* Transmitted beam */}
          <line x1="392" y1="100" x2="508" y2="100" stroke="#29464A" strokeWidth="2" strokeDasharray="6 3" />
          <text x="435" y="88" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#29464A">I (T=I/I₀)</text>
          {/* Detector */}
          <rect x="508" y="72" width="132" height="56" fill="#29464A" />
          <text x="524" y="96" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#F4F1E9">Detector</text>
          <text x="524" y="114" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#E6C6AF">A = ε · l · c</text>
        </svg>
        <figcaption className="figure-caption">
          Fig. Single-beam UV-Vis spectrophotometric path illustrating Beer–Lambert quantification of dye concentration.
        </figcaption>
      </figure>
    );
  }

  // Default schematic: ETP / Process Flow / Polymer / Application
  const stages =
    type === "polymer"
      ? ["Hydrophilic / Hydrophobic Backbone", "Crystalline Domains (Strength)", "Amorphous Regions (Dye Entry)", "Functional Sites (–OH / –NH₃⁺ / –SO₃⁻)"]
      : type === "etp"
      ? ["01 Equalization & Screening", "02 Coagulation / Flocculation", "03 Biological (MBBR / ASP)", "04 Tertiary Polishing / Reuse"]
      : ["01 Pretreatment & Conditioning", "02 Dye / Chemical Bath Control", "03 Fixation / Steaming / Curing", "04 Wash-Off & Performance Test"];

  return (
    <figure style={{ border: "1px solid var(--border-hairline)", background: "#FFFFFF" }}>
      <svg viewBox="0 0 680 155" width="100%" role="img" aria-label="Technical process sequence schematic">
        <rect width="680" height="155" fill="#FAF8F3" />
        {stages.map((label, idx) => {
          const x = 22 + idx * 162;
          return (
            <g key={label}>
              <rect
                x={x}
                y={40}
                width={142}
                height={74}
                fill={idx === 2 ? "#172A31" : "#FFFFFF"}
                stroke={idx === 2 ? "#172A31" : "#29464A"}
                strokeWidth="1.5"
              />
              <foreignObject x={x + 8} y={50} width={126} height={54}>
                <div
                  style={{
                    fontFamily: "IBM Plex Mono, monospace",
                    fontSize: "10.5px",
                    lineHeight: "1.35",
                    color: idx === 2 ? "#F4F1E9" : "#172A31",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                    textAlign: "center",
                  }}
                >
                  {label}
                </div>
              </foreignObject>
              {idx < stages.length - 1 && (
                <line x1={x + 142} y1={77} x2={x + 162} y2={77} stroke="#C77A46" strokeWidth="2" />
              )}
            </g>
          );
        })}
      </svg>
      <figcaption className="figure-caption">
        {type === "etp"
          ? "Fig. Conceptual multi-stage textile effluent treatment plant (ETP) train; actual unit operations vary by waste stream."
          : type === "polymer"
          ? "Fig. Structural hierarchy governing fibre dyeability and polymer accessibility."
          : "Fig. Conceptual unit-operation workflow for textile wet-processing and laboratory evaluation."}
      </figcaption>
    </figure>
  );
}
