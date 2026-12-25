import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { MolecularBackdrop } from "./ScientificDiagrams";

export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumbs,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  breadcrumbs: { label: string; href?: string }[];
}) {
  return (
    <section className="page-hero pattern-weave-dark">
      <MolecularBackdrop />
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <Link href="/">Home</Link>
          {breadcrumbs.map((bc) => (
            <React.Fragment key={bc.label}>
              <ChevronRight size={12} aria-hidden="true" />
              {bc.href ? (
                <Link href={bc.href}>{bc.label}</Link>
              ) : (
                <span aria-current="page" style={{ color: "#E6C6AF" }}>
                  {bc.label}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>
        <span className="eyebrow eyebrow-light">{eyebrow}</span>
        <h1 className="page-hero-title">{title}</h1>
        <p className="page-hero-lead">{lead}</p>
      </div>
    </section>
  );
}
