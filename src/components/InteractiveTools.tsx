"use client";

import React, { useState, useMemo } from "react";
import { Calculator, Palette, FlaskConical, Grid3X3, ArrowLeftRight, AlertCircle } from "lucide-react";
import { DYE_CLASSES, FIBRE_DYE_MATRIX } from "@/data/knowledge-data";

type ToolTab = "dyes" | "matrix" | "cielab" | "calc" | "units";

/** Approximate CIELAB (D65/2°) to sRGB hex for educational swatch visualization */
function labToHex(L: number, a: number, b: number): string {
  const fy = (L + 16) / 116;
  const fx = a / 500 + fy;
  const fz = fy - b / 200;

  const inv = (t: number) => (t * t * t > 0.008856 ? t * t * t : (t - 16 / 116) / 7.787);
  const X = 0.95047 * inv(fx);
  const Y = 1.0 * inv(fy);
  const Z = 1.08883 * inv(fz);

  let r = X * 3.2406 + Y * -1.5372 + Z * -0.4986;
  let g = X * -0.9689 + Y * 1.8758 + Z * 0.0415;
  let bl = X * 0.0557 + Y * -0.204 + Z * 1.057;

  const gamma = (u: number) => {
    const clamped = Math.max(0, Math.min(1, u));
    return clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  };

  const toHex = (u: number) =>
    Math.round(gamma(u) * 255)
      .toString(16)
      .padStart(2, "0");

  return `#${toHex(r)}${toHex(g)}${toHex(bl)}`;
}

export function InteractiveTools() {
  const [activeTool, setActiveTool] = useState<ToolTab>("dyes");

  // Dye explorer
  const [selectedDyeId, setSelectedDyeId] = useState(DYE_CLASSES[0].id);
  const selectedDye = DYE_CLASSES.find((d) => d.id === selectedDyeId) ?? DYE_CLASSES[0];

  // CIELAB explorer state
  const [stdLab, setStdLab] = useState({ L: 42, a: -12, b: -8 }); // Dark teal-ish
  const [smpLab, setSmpLab] = useState({ L: 45, a: -10, b: -6 });
  const deltaE = useMemo(() => {
    const dL = smpLab.L - stdLab.L;
    const da = smpLab.a - stdLab.a;
    const db = smpLab.b - stdLab.b;
    return {
      dL,
      da,
      db,
      dE: Math.sqrt(dL * dL + da * da + db * db),
      cStd: Math.sqrt(stdLab.a ** 2 + stdLab.b ** 2),
      cSmp: Math.sqrt(smpLab.a ** 2 + smpLab.b ** 2),
    };
  }, [stdLab, smpLab]);

  // Chemical calculator state
  const [calcMode, setCalcMode] = useState<"molarity" | "dilution" | "owf">("molarity");
  const [massG, setMassG] = useState("4.0");
  const [mw, setMw] = useState("40.00");
  const [volMl, setVolMl] = useState("1000");

  const [c1, setC1] = useState("2.0");
  const [c2, setC2] = useState("0.25");
  const [v2Ml, setV2Ml] = useState("500");

  const [fabricG, setFabricG] = useState("10");
  const [shadePct, setShadePct] = useState("2.0");
  const [stockPct, setStockPct] = useState("1.0");
  const [lr, setLr] = useState("10");

  const molarityResult = useMemo(() => {
    const m = parseFloat(massG);
    const M = parseFloat(mw);
    const V = parseFloat(volMl) / 1000;
    if (!(m >= 0 && M > 0 && V > 0)) return null;
    const mol = m / M;
    const conc = mol / V;
    return { mol, conc, gPerL: m / V };
  }, [massG, mw, volMl]);

  const dilutionResult = useMemo(() => {
    const C1 = parseFloat(c1);
    const C2 = parseFloat(c2);
    const V2 = parseFloat(v2Ml);
    if (!(C1 > 0 && C2 >= 0 && V2 > 0 && C2 <= C1)) return null;
    const V1 = (C2 * V2) / C1;
    return { v1: V1, solvent: V2 - V1 };
  }, [c1, c2, v2Ml]);

  const owfResult = useMemo(() => {
    const w = parseFloat(fabricG);
    const s = parseFloat(shadePct);
    const st = parseFloat(stockPct);
    const r = parseFloat(lr);
    if (!(w > 0 && s >= 0 && st > 0 && r > 0)) return null;
    const dyeG = (w * s) / 100;
    const stockMl = (dyeG / (st / 100)); // stockPct is g/100 mL
    const totalLiquorMl = w * r;
    const waterAddMl = totalLiquorMl - stockMl;
    return { dyeG, stockMl, totalLiquorMl, waterAddMl };
  }, [fabricG, shadePct, stockPct, lr]);

  // Unit Converter
  const [wavelengthNm, setWavelengthNm] = useState("520");
  const [tempC, setTempC] = useState("130");
  const [pressureBar, setPressureBar] = useState("2.7");

  const photonEnergyEv = useMemo(() => {
    const nm = parseFloat(wavelengthNm);
    if (!(nm > 0)) return null;
    return 1239.84198 / nm;
  }, [wavelengthNm]);

  const tempConv = useMemo(() => {
    const c = parseFloat(tempC);
    if (Number.isNaN(c)) return null;
    return { k: c + 273.15, f: (c * 9) / 5 + 32 };
  }, [tempC]);

  const pressureConv = useMemo(() => {
    const b = parseFloat(pressureBar);
    if (Number.isNaN(b)) return null;
    return { kpa: b * 100, psi: b * 14.50377, atm: b * 0.986923 };
  }, [pressureBar]);

  const tabs: { id: ToolTab; label: string; icon: React.ReactNode }[] = [
    { id: "dyes", label: "Dye Explorer", icon: <FlaskConical size={15} /> },
    { id: "matrix", label: "Fibre–Dye Matrix", icon: <Grid3X3 size={15} /> },
    { id: "cielab", label: "CIELAB ΔE*ab", icon: <Palette size={15} /> },
    { id: "calc", label: "Chemistry Calculator", icon: <Calculator size={15} /> },
    { id: "units", label: "Unit & Formula Utilities", icon: <ArrowLeftRight size={15} /> },
  ];

  return (
    <div style={{ border: "1px solid var(--border-strong)", backgroundColor: "#FFFFFF" }}>
      {/* Tool Navigation Bar */}
      <div
        role="tablist"
        aria-label="Interactive educational utilities"
        style={{
          display: "flex",
          flexWrap: "wrap",
          borderBottom: "1px solid var(--border-hairline)",
          backgroundColor: "var(--color-charcoal)",
        }}
      >
        {tabs.map((tab) => {
          const active = activeTool === tab.id;
          return (
            <button
              key={tab.id}
              id={`tool-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={active}
              aria-controls={`tool-panel-${tab.id}`}
              onClick={() => setActiveTool(tab.id)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "14px 18px",
                fontSize: "0.84rem",
                fontWeight: 500,
                backgroundColor: active ? "var(--color-copper)" : "transparent",
                color: active ? "#FFFFFF" : "#C9D5D0",
                borderRight: "1px solid rgba(244,241,233,0.12)",
              }}
            >
              {tab.icon} {tab.label}
            </button>
          );
        })}
      </div>

      <div
        id={`tool-panel-${activeTool}`}
        role="tabpanel"
        aria-labelledby={`tool-tab-${activeTool}`}
        style={{ padding: "28px" }}
      >
        {/* 1. Dye Classification Explorer */}
        {activeTool === "dyes" && (
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
              {DYE_CLASSES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDyeId(d.id)}
                  className={`tab-btn ${selectedDyeId === d.id ? "tab-btn-active" : ""}`}
                >
                  {d.name}
                </button>
              ))}
            </div>
            <div className="editorial-panel" style={{ background: "var(--color-ivory-tint)" }}>
              <h3 className="font-serif" style={{ fontSize: "1.6rem", marginBottom: 14 }}>{selectedDye.name}</h3>
              <dl className="grid-2" style={{ gap: 18, fontSize: "0.9rem" }}>
                <div>
                  <dt className="font-mono" style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "var(--color-copper-dark)" }}>Typical Chromophores / Structures</dt>
                  <dd style={{ marginTop: 4 }}>{selectedDye.chromophores}</dd>
                </div>
                <div>
                  <dt className="font-mono" style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "var(--color-copper-dark)" }}>Ionic Character / Solubility</dt>
                  <dd style={{ marginTop: 4 }}>{selectedDye.charge}</dd>
                </div>
                <div>
                  <dt className="font-mono" style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "var(--color-copper-dark)" }}>Primary Target Fibres</dt>
                  <dd style={{ marginTop: 4 }}>{selectedDye.fibres}</dd>
                </div>
                <div>
                  <dt className="font-mono" style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "var(--color-copper-dark)" }}>Fixation / Bonding Mechanism</dt>
                  <dd style={{ marginTop: 4 }}>{selectedDye.mechanism}</dd>
                </div>
                <div>
                  <dt className="font-mono" style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "var(--color-copper-dark)" }}>Typical Wash Fastness</dt>
                  <dd style={{ marginTop: 4 }}>{selectedDye.washFastness}</dd>
                </div>
                <div>
                  <dt className="font-mono" style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "var(--color-copper-dark)" }}>Typical Light Fastness</dt>
                  <dd style={{ marginTop: 4 }}>{selectedDye.lightFastness}</dd>
                </div>
              </dl>
              <div className="callout-review" style={{ marginTop: 20 }}>
                <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                <span><strong>Limitations &amp; Environmental Considerations:</strong> {selectedDye.limitations}</span>
              </div>
            </div>
          </div>
        )}

        {/* 2. Fibre-Dye Compatibility Matrix */}
        {activeTool === "matrix" && (
          <div>
            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: 16 }}>
              Educational overview of intrinsic dye–fibre affinity. Do <strong>not</strong> treat this matrix as a universal industrial dyeing recipe—specialty modified polymers, blends, and mordants alter suitability.
            </p>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Dye Class</th>
                    {FIBRE_DYE_MATRIX.fibres.map((f) => <th key={f}>{f}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {FIBRE_DYE_MATRIX.rows.map((row) => (
                    <tr key={row.dye}>
                      <td style={{ fontWeight: 600 }}>{row.dye}</td>
                      {row.scores.map((score, i) => (
                        <td key={i} style={{ textAlign: "center" }}>
                          {score === 2 ? (
                            <span className="badge badge-verified">Primary</span>
                          ) : score === 1 ? (
                            <span className="badge badge-review">Conditional</span>
                          ) : (
                            <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>—</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. CIELAB Interactive Explorer */}
        {activeTool === "cielab" && (
          <div>
            <div className="grid-2" style={{ gap: 24, marginBottom: 22 }}>
              <div className="editorial-panel" style={{ background: "var(--color-ivory-tint)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                  <h3 className="font-serif" style={{ fontSize: "1.2rem" }}>Standard Reference</h3>
                  <div style={{ width: 64, height: 34, backgroundColor: labToHex(stdLab.L, stdLab.a, stdLab.b), border: "1px solid var(--color-charcoal)" }} aria-label="Standard colour swatch" />
                </div>
                {(["L", "a", "b"] as const).map((axis) => (
                  <label key={axis} style={{ display: "block", marginBottom: 12, fontSize: "0.84rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span className="font-mono">{axis}* ({axis === "L" ? "Lightness" : axis === "a" ? "Green–Red" : "Blue–Yellow"})</span>
                      <strong className="font-mono">{stdLab[axis]}</strong>
                    </div>
                    <input
                      type="range"
                      min={axis === "L" ? 0 : -100}
                      max={100}
                      value={stdLab[axis]}
                      onChange={(e) => setStdLab((prev) => ({ ...prev, [axis]: Number(e.target.value) }))}
                      style={{ width: "100%", accentColor: "#172A31" }}
                    />
                  </label>
                ))}
                <div className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>
                  Approx. sRGB preview: {labToHex(stdLab.L, stdLab.a, stdLab.b)} · C* = {deltaE.cStd.toFixed(2)}
                </div>
              </div>

              <div className="editorial-panel" style={{ background: "var(--color-ivory-tint)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                  <h3 className="font-serif" style={{ fontSize: "1.2rem" }}>Batch Sample</h3>
                  <div style={{ width: 64, height: 34, backgroundColor: labToHex(smpLab.L, smpLab.a, smpLab.b), border: "1px solid var(--color-charcoal)" }} aria-label="Sample colour swatch" />
                </div>
                {(["L", "a", "b"] as const).map((axis) => (
                  <label key={axis} style={{ display: "block", marginBottom: 12, fontSize: "0.84rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span className="font-mono">{axis}* ({axis === "L" ? "Lightness" : axis === "a" ? "Green–Red" : "Blue–Yellow"})</span>
                      <strong className="font-mono">{smpLab[axis]}</strong>
                    </div>
                    <input
                      type="range"
                      min={axis === "L" ? 0 : -100}
                      max={100}
                      value={smpLab[axis]}
                      onChange={(e) => setSmpLab((prev) => ({ ...prev, [axis]: Number(e.target.value) }))}
                      style={{ width: "100%", accentColor: "#C77A46" }}
                    />
                  </label>
                ))}
                <div className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>
                  Approx. sRGB preview: {labToHex(smpLab.L, smpLab.a, smpLab.b)} · C* = {deltaE.cSmp.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="editorial-panel" style={{ background: "#172A31", color: "#F4F1E9", border: "none", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
              <div>
                <div className="font-mono" style={{ fontSize: "0.7rem", color: "#E6C6AF", textTransform: "uppercase" }}>
                  CIE76 Colour Difference (Euclidean)
                </div>
                <div className="font-serif" style={{ fontSize: "2.4rem", color: "#FFFFFF", lineHeight: 1.1, marginTop: 4 }}>
                  ΔE*ab = {deltaE.dE.toFixed(2)}
                </div>
                <div className="font-mono" style={{ fontSize: "0.76rem", color: "#C9D5D0", marginTop: 6 }}>
                  ΔL* = {deltaE.dL >= 0 ? "+" : ""}{deltaE.dL.toFixed(1)} · Δa* = {deltaE.da >= 0 ? "+" : ""}{deltaE.da.toFixed(1)} · Δb* = {deltaE.db >= 0 ? "+" : ""}{deltaE.db.toFixed(1)}
                </div>
              </div>
              <div style={{ maxWidth: 420, fontSize: "0.82rem", color: "#C9D5D0" }}>
                <strong>Scientific Limitation:</strong> Screen swatches use clamped sRGB conversion (D65) for illustration only. Industrial textile pass/fail grading typically uses calibrated reflectance spectrophotometers with CMC(2:1) or CIEDE2000 (ΔE00).
              </div>
            </div>
          </div>
        )}

        {/* 4. Chemical Concentration & Dye-Bath Calculator */}
        {activeTool === "calc" && (
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
              <button type="button" className={`tab-btn ${calcMode === "molarity" ? "tab-btn-active" : ""}`} onClick={() => setCalcMode("molarity")}>
                Molarity (M = m / (MW·V))
              </button>
              <button type="button" className={`tab-btn ${calcMode === "dilution" ? "tab-btn-active" : ""}`} onClick={() => setCalcMode("dilution")}>
                Dilution (C₁V₁ = C₂V₂)
              </button>
              <button type="button" className={`tab-btn ${calcMode === "owf" ? "tab-btn-active" : ""}`} onClick={() => setCalcMode("owf")}>
                Lab Dye-Bath (% owf)
              </button>
            </div>

            {calcMode === "molarity" && (
              <div className="grid-2" style={{ gap: 24 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <label className="field">
                    <span className="field-label">Solute Mass (g)</span>
                    <input type="number" step="any" className="input" value={massG} onChange={(e) => setMassG(e.target.value)} />
                  </label>
                  <label className="field">
                    <span className="field-label">Molar Mass, MW (g/mol) — e.g., NaOH = 40.00</span>
                    <input type="number" step="any" className="input" value={mw} onChange={(e) => setMw(e.target.value)} />
                  </label>
                  <label className="field">
                    <span className="field-label">Final Solution Volume (mL)</span>
                    <input type="number" step="any" className="input" value={volMl} onChange={(e) => setVolMl(e.target.value)} />
                  </label>
                </div>
                <div className="editorial-panel" style={{ background: "var(--color-ivory-tint)" }}>
                  <div className="font-mono" style={{ fontSize: "0.7rem", color: "var(--color-copper-dark)", textTransform: "uppercase" }}>Validated Output</div>
                  {molarityResult ? (
                    <>
                      <div className="font-serif" style={{ fontSize: "2.1rem", marginTop: 8 }}>{molarityResult.conc.toFixed(4)} mol/L (M)</div>
                      <div className="font-mono" style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginTop: 10 }}>
                        n = {molarityResult.mol.toFixed(5)} mol<br />
                        Mass concentration = {molarityResult.gPerL.toFixed(3)} g/L
                      </div>
                      <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 14 }}>
                        Assumes pure anhydrous solute made up to the final volumetric mark at standard lab temperature (20 °C). Account for purity % and hydration water for reagent-grade chemicals.
                      </p>
                    </>
                  ) : (
                    <p style={{ color: "#9F5A2D", marginTop: 10 }}>Enter valid positive molar mass and volume values.</p>
                  )}
                </div>
              </div>
            )}

            {calcMode === "dilution" && (
              <div className="grid-2" style={{ gap: 24 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <label className="field">
                    <span className="field-label">Stock Concentration, C₁ (any consistent unit)</span>
                    <input type="number" step="any" className="input" value={c1} onChange={(e) => setC1(e.target.value)} />
                  </label>
                  <label className="field">
                    <span className="field-label">Target Concentration, C₂ (must be ≤ C₁)</span>
                    <input type="number" step="any" className="input" value={c2} onChange={(e) => setC2(e.target.value)} />
                  </label>
                  <label className="field">
                    <span className="field-label">Target Final Volume, V₂ (mL)</span>
                    <input type="number" step="any" className="input" value={v2Ml} onChange={(e) => setV2Ml(e.target.value)} />
                  </label>
                </div>
                <div className="editorial-panel" style={{ background: "var(--color-ivory-tint)" }}>
                  <div className="font-mono" style={{ fontSize: "0.7rem", color: "var(--color-copper-dark)", textTransform: "uppercase" }}>Validated Output</div>
                  {dilutionResult ? (
                    <>
                      <div className="font-serif" style={{ fontSize: "2.1rem", marginTop: 8 }}>V₁ = {dilutionResult.v1.toFixed(2)} mL</div>
                      <div className="font-mono" style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginTop: 10 }}>
                        Pipette {dilutionResult.v1.toFixed(2)} mL stock solution.<br />
                        Make up with ≈ {dilutionResult.solvent.toFixed(2)} mL solvent to {v2Ml} mL mark.
                      </div>
                      <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 14 }}>
                        Safety rule: Always add concentrated acid <strong>into</strong> water slowly with stirring—never water into acid. Assumes ideal volume additivity.
                      </p>
                    </>
                  ) : (
                    <p style={{ color: "#9F5A2D", marginTop: 10 }}>Ensure C₁ &gt; 0, V₂ &gt; 0, and target C₂ ≤ stock C₁.</p>
                  )}
                </div>
              </div>
            )}

            {calcMode === "owf" && (
              <div className="grid-2" style={{ gap: 24 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <label className="field">
                    <span className="field-label">Dry Fabric Weight (g)</span>
                    <input type="number" step="any" className="input" value={fabricG} onChange={(e) => setFabricG(e.target.value)} />
                  </label>
                  <label className="field">
                    <span className="field-label">Shade Depth (% owf)</span>
                    <input type="number" step="any" className="input" value={shadePct} onChange={(e) => setShadePct(e.target.value)} />
                  </label>
                  <label className="field">
                    <span className="field-label">Dye Stock Solution Strength (% w/v, g/100 mL)</span>
                    <input type="number" step="any" className="input" value={stockPct} onChange={(e) => setStockPct(e.target.value)} />
                  </label>
                  <label className="field">
                    <span className="field-label">Liquor Ratio (1 : X, mL per g dry fabric)</span>
                    <input type="number" step="any" className="input" value={lr} onChange={(e) => setLr(e.target.value)} />
                  </label>
                </div>
                <div className="editorial-panel" style={{ background: "var(--color-ivory-tint)" }}>
                  <div className="font-mono" style={{ fontSize: "0.7rem", color: "var(--color-copper-dark)", textTransform: "uppercase" }}>Lab Recipe Calculation</div>
                  {owfResult ? (
                    <>
                      <div className="font-serif" style={{ fontSize: "1.9rem", marginTop: 8 }}>
                        Stock Volume: {owfResult.stockMl.toFixed(2)} mL
                      </div>
                      <div className="font-mono" style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginTop: 10 }}>
                        Pure dye required = {owfResult.dyeG.toFixed(4)} g<br />
                        Total liquor volume = {owfResult.totalLiquorMl.toFixed(1)} mL (LR 1:{lr})<br />
                        Remaining make-up water = {owfResult.waterAddMl >= 0 ? `${owfResult.waterAddMl.toFixed(2)} mL` : "Exceeds bath volume! Increase stock % or LR."}
                      </div>
                      <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 14 }}>
                        Educational arithmetic only: subtract volumes of salt, alkali, and auxiliary stock solutions before topping up with deionized water.
                      </p>
                    </>
                  ) : (
                    <p style={{ color: "#9F5A2D", marginTop: 10 }}>Enter positive numeric inputs.</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 5. Scientific Unit & Formula Utilities */}
        {activeTool === "units" && (
          <div className="grid-3" style={{ gap: 20 }}>
            <div className="editorial-panel" style={{ background: "var(--color-ivory-tint)" }}>
              <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--color-copper-dark)", textTransform: "uppercase" }}>
                Photon Energy (E = hc / λ)
              </span>
              <label className="field" style={{ marginTop: 10, marginBottom: 12 }}>
                <span className="field-label">Wavelength λ (nm)</span>
                <input type="number" step="any" className="input" value={wavelengthNm} onChange={(e) => setWavelengthNm(e.target.value)} />
              </label>
              <div className="font-mono" style={{ fontSize: "0.95rem", color: "var(--color-charcoal)" }}>
                {photonEnergyEv !== null ? `E = ${photonEnergyEv.toFixed(3)} eV` : "Invalid λ"}
              </div>
              <div style={{ fontSize: "0.76rem", color: "var(--text-muted)", marginTop: 6 }}>
                Visible range: 400 nm (3.10 eV, violet) to 700 nm (1.77 eV, red).
              </div>
            </div>

            <div className="editorial-panel" style={{ background: "var(--color-ivory-tint)" }}>
              <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--color-copper-dark)", textTransform: "uppercase" }}>
                Temperature Converter
              </span>
              <label className="field" style={{ marginTop: 10, marginBottom: 12 }}>
                <span className="field-label">Celsius (°C)</span>
                <input type="number" step="any" className="input" value={tempC} onChange={(e) => setTempC(e.target.value)} />
              </label>
              <div className="font-mono" style={{ fontSize: "0.9rem", color: "var(--color-charcoal)" }}>
                {tempConv ? `${tempConv.k.toFixed(2)} K · ${tempConv.f.toFixed(1)} °F` : "Invalid"}
              </div>
              <div style={{ fontSize: "0.76rem", color: "var(--text-muted)", marginTop: 6 }}>
                Typical PET HTHP dyeing runs near 130 °C (403.15 K).
              </div>
            </div>

            <div className="editorial-panel" style={{ background: "var(--color-ivory-tint)" }}>
              <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--color-copper-dark)", textTransform: "uppercase" }}>
                Pressure Converter
              </span>
              <label className="field" style={{ marginTop: 10, marginBottom: 12 }}>
                <span className="field-label">Bar (bar)</span>
                <input type="number" step="any" className="input" value={pressureBar} onChange={(e) => setPressureBar(e.target.value)} />
              </label>
              <div className="font-mono" style={{ fontSize: "0.86rem", color: "var(--color-charcoal)" }}>
                {pressureConv ? `${pressureConv.kpa.toFixed(1)} kPa · ${pressureConv.psi.toFixed(2)} psi · ${pressureConv.atm.toFixed(3)} atm` : "Invalid"}
              </div>
              <div style={{ fontSize: "0.76rem", color: "var(--text-muted)", marginTop: 6 }}>
                Gauge vs. absolute pressure depends on local reference atmosphere.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
