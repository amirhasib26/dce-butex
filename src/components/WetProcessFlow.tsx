"use client";

import React, { useState } from "react";
import { ArrowRight, Info } from "lucide-react";
import { WET_PROCESS_STEPS } from "@/data/site-data";
import { useApp } from "./AppProviders";

export function WetProcessFlow() {
  const { lang, t } = useApp();
  const [activeId, setActiveId] = useState(WET_PROCESS_STEPS[4].id); // Default highlight: Dyeing
  const activeStep = WET_PROCESS_STEPS.find((s) => s.id === activeId) ?? WET_PROCESS_STEPS[0];

  return (
    <div>
      {/* Horizontal interactive step strip */}
      <div
        role="tablist"
        aria-label="Textile Wet Processing Sequence"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(128px, 1fr))",
          gap: 10,
          marginBottom: 24,
        }}
      >
        {WET_PROCESS_STEPS.map((step, index) => {
          const isSelected = step.id === activeId;
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${step.id}`}
              id={`tab-${step.id}`}
              onClick={() => setActiveId(step.id)}
              style={{
                textAlign: "left",
                padding: "14px 14px",
                border: isSelected ? "1px solid var(--color-copper)" : "1px solid var(--border-inverse)",
                backgroundColor: isSelected ? "var(--color-copper)" : "rgba(255,255,255,0.05)",
                color: isSelected ? "#FFFFFF" : "var(--color-ivory)",
                borderRadius: "2px",
                transition: "all 180ms ease",
                position: "relative",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                <span className="font-mono" style={{ fontSize: "0.7rem", opacity: isSelected ? 0.95 : 0.7 }}>
                  {step.step}
                </span>
                {index < WET_PROCESS_STEPS.length - 1 && (
                  <ArrowRight size={13} opacity={0.6} aria-hidden="true" />
                )}
              </div>
              <div className="font-serif" style={{ fontSize: "1.02rem", fontWeight: 500, lineHeight: 1.2 }}>
                {lang === "bn" ? step.nameBn : step.name}
              </div>
              {step.id === "mercerization" && (
                <div className="font-mono" style={{ fontSize: "0.62rem", marginTop: 4, opacity: 0.85 }}>
                  {t("(where applicable)", "(প্রযোজ্য ক্ষেত্রে)")}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Active detail panel */}
      <div
        role="tabpanel"
        id={`panel-${activeStep.id}`}
        aria-labelledby={`tab-${activeStep.id}`}
        style={{
          backgroundColor: "var(--color-ivory)",
          color: "var(--color-charcoal)",
          border: "1px solid rgba(244,241,233,0.25)",
          padding: "28px 32px",
          borderRadius: "2px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: 12, borderBottom: "1px solid var(--border-hairline)", paddingBottom: 14, marginBottom: 20 }}>
          <div>
            <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--color-copper-dark)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              {t(`Stage ${activeStep.step} of 07`, `ধাপ ${activeStep.step} / ০৭`)}
            </span>
            <h3 className="font-serif" style={{ fontSize: "1.75rem", marginTop: 4 }}>
              {lang === "bn" ? activeStep.nameBn : activeStep.name}
            </h3>
          </div>
          <span className="badge badge-completed">{activeStep.applicable}</span>
        </div>

        <div className="grid-3" style={{ gap: 24 }}>
          <div>
            <div className="font-mono" style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginBottom: 6 }}>
              {t("Process Objective", "প্রক্রিয়ার উদ্দেশ্য")}
            </div>
            <p style={{ fontSize: "0.92rem", lineHeight: 1.65 }}>{activeStep.purpose}</p>
          </div>
          <div>
            <div className="font-mono" style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginBottom: 6 }}>
              {t("Underlying Chemistry", "অন্তর্নিহিত রসায়ন")}
            </div>
            <p style={{ fontSize: "0.92rem", lineHeight: 1.65 }}>{activeStep.chemistry}</p>
          </div>
          <div>
            <div className="font-mono" style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginBottom: 6 }}>
              {t("Critical Control Parameters", "নিয়ন্ত্রণযোগ্য প্যারামিটার")}
            </div>
            <p style={{ fontSize: "0.92rem", lineHeight: 1.65 }}>{activeStep.keyParams}</p>
          </div>
        </div>

        <div className="callout-info" style={{ marginTop: 22 }}>
          <Info size={16} style={{ marginTop: 2, flexShrink: 0 }} aria-hidden="true" />
          <span>
            <strong>{t("Process Sequence Note:", "প্রক্রিয়া ক্রম নোট:")}</strong> {activeStep.note}{" "}
            {t(
              "The exact industrial sequence always varies depending on fibre chemistry, fabric construction (woven vs. knit vs. yarn), target shade, and end-use specification.",
              "তন্তুর ধরন, কাপড়ের গঠন, কাঙ্ক্ষিত রঙ এবং ব্যবহারের মানদণ্ড অনুযায়ী প্রকৃত শিল্প প্রক্রিয়া ক্রম পরিবর্তিত হয়।"
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
