"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { BrandMark } from "./ScientificDiagrams";
import { SITE_META } from "@/data/site-data";
import { useApp } from "./AppProviders";

export function SiteFooter() {
  const { t } = useApp();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <BrandMark light />
              <div>
                <div className="font-serif" style={{ fontSize: "1.18rem", fontWeight: 600, color: "#FFFFFF" }}>
                  {SITE_META.departmentName}
                </div>
                <div className="font-mono" style={{ fontSize: "0.68rem", letterSpacing: "0.08em", color: "#C9D5D0", textTransform: "uppercase" }}>
                  {SITE_META.university} ({SITE_META.universityAbbr})
                </div>
              </div>
            </div>
            <p style={{ fontSize: "0.88rem", color: "#C9D5D0", lineHeight: 1.65, maxWidth: 360, marginBottom: 14 }}>
              {t(SITE_META.supporting, SITE_META.supportingBn)}
            </p>
            <p style={{ fontSize: "0.78rem", color: "#E6C6AF", borderLeft: "2px solid #C77A46", paddingLeft: 10 }}>
              {t(
                "Independent academic & student-oriented initiative. Not an officially authorized BUTEX portal unless formally adopted.",
                "স্বতন্ত্র একাডেমিক ও শিক্ষার্থী-উন্নয়নমূলক উদ্যোগ। আনুষ্ঠানিক অনুমোদন ব্যতীত এটি বুটেক্স-এর সরকারি ওয়েবসাইট নয়।"
              )}
            </p>
          </div>

          <div>
            <h3 className="footer-heading">{t("Portal Sections", "পোর্টাল বিভাগসমূহ")}</h3>
            <ul className="footer-links">
              <li><Link href="/about">{t("About DCE", "ডিসিই পরিচিতি")}</Link></li>
              <li><Link href="/academics">{t("Academic Programmes", "একাডেমিক প্রোগ্রাম")}</Link></li>
              <li><Link href="/research">{t("Research & Innovation", "গবেষণা ও উদ্ভাবন")}</Link></li>
              <li><Link href="/laboratories">{t("Laboratories", "ল্যাবরেটরি")}</Link></li>
              <li><Link href="/knowledge-centre">{t("Knowledge Centre & Tools", "জ্ঞানকোষ ও টুলস")}</Link></li>
              <li><Link href="/sustainability">{t("Industry & Sustainability", "শিল্প ও টেকসই উন্নয়ন")}</Link></li>
              <li><Link href="/admin">{t("Editorial CMS Studio", "সম্পাদনা সিএমএস")}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">{t("Authoritative Sources", "প্রামাণিক সূত্র")}</h3>
            <ul className="footer-links">
              <li>
                <a href={SITE_META.officialLinks.butexHome} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  BUTEX Official Website <ArrowUpRight size={12} />
                </a>
              </li>
              <li>
                <a href={SITE_META.officialLinks.dceOfficial} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  Official DCE Page <ArrowUpRight size={12} />
                </a>
              </li>
              <li>
                <a href={SITE_META.officialLinks.admissions} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  BUTEX Admissions <ArrowUpRight size={12} />
                </a>
              </li>
              <li>
                <a href={SITE_META.officialLinks.zdhc} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  ZDHC Foundation <ArrowUpRight size={12} />
                </a>
              </li>
              <li>
                <a href={SITE_META.officialLinks.oekoTex} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  OEKO-TEX® <ArrowUpRight size={12} />
                </a>
              </li>
              <li>
                <a href={SITE_META.officialLinks.iarc} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                  <span>IARC Dye Chemistry</span> <ArrowUpRight size={12} style={{ flexShrink: 0 }} />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">{t("Published Department Contact", "বিভাগীয় যোগাযোগ")}</h3>
            <ul className="footer-links">
              <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                <MapPin size={15} style={{ marginTop: 3, flexShrink: 0, color: "#E6C6AF" }} aria-hidden="true" />
                <span>{SITE_META.address.join(", ")}</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Phone size={15} style={{ flexShrink: 0, color: "#E6C6AF" }} aria-hidden="true" />
                <a href="tel:+880258151788">{SITE_META.phone}</a>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Mail size={15} style={{ flexShrink: 0, color: "#E6C6AF" }} aria-hidden="true" />
                <a href={`mailto:${SITE_META.emailPrimary}`}>{SITE_META.emailPrimary}</a>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Mail size={15} style={{ flexShrink: 0, color: "#E6C6AF" }} aria-hidden="true" />
                <a href={`mailto:${SITE_META.emailSecondary}`}>{SITE_META.emailSecondary}</a>
              </li>
              <li>
                <a href={SITE_META.facebook} target="_blank" rel="noopener noreferrer" className="text-link text-link-light">
                  facebook.com/butex.dce <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 Independent DCE Academic Initiative (Prototype). Institutional facts attributed to public BUTEX publications.
          </span>
          <span className="font-mono" style={{ fontSize: "0.7rem" }}>
            {t("Faculty of Textile Chemical Engineering · Dhaka-1208", "ফ্যাকাল্টি অব টেক্সটাইল কেমিক্যাল ইঞ্জিনিয়ারিং · ঢাকা-১২০৮")}
          </span>
        </div>
      </div>
    </footer>
  );
}
