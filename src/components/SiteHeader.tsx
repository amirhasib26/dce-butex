"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, ChevronDown, Globe, ArrowUpRight, ShieldAlert } from "lucide-react";
import { useApp } from "./AppProviders";
import { BrandMark } from "./ScientificDiagrams";
import { SITE_META, LABORATORIES } from "@/data/site-data";
import { GLOSSARY_TERMS } from "@/data/knowledge-data";

interface NavDropdownItem {
  label: string;
  labelBn: string;
  href: string;
}

interface NavGroup {
  label: string;
  labelBn: string;
  href: string;
  children?: NavDropdownItem[];
}

const NAV_ITEMS: NavGroup[] = [
  { label: "Home", labelBn: "হোম", href: "/" },
  {
    label: "About",
    labelBn: "পরিচিতি",
    href: "/about",
    children: [
      { label: "Overview & Vision", labelBn: "পরিচিতি ও লক্ষ্য", href: "/about#overview" },
      { label: "Objectives & Outcomes", labelBn: "উদ্দেশ্য ও ফলাফল", href: "/about#objectives" },
      { label: "Faculty & Staff", labelBn: "শিক্ষক ও কর্মকর্তাবৃন্দ", href: "/about#faculty" },
      { label: "History & Collaborations", labelBn: "ইতিহাস ও সহযোগিতা", href: "/about#history" },
    ],
  },
  {
    label: "Academics",
    labelBn: "একাডেমিক",
    href: "/academics",
    children: [
      { label: "B.Sc. (Dyes & Chemicals)", labelBn: "বি.এসসি. প্রোগ্রাম", href: "/academics#bsc" },
      { label: "Postgraduate & Ph.D.", labelBn: "স্নাতকোত্তর ও পিএইচডি", href: "/academics#postgraduate" },
      { label: "Curriculum & Assessment", labelBn: "পাঠ্যক্রম ও মূল্যায়ন", href: "/academics#curriculum" },
      { label: "Admissions & FAQ", labelBn: "ভর্তি ও সাধারণ প্রশ্ন", href: "/academics#faq" },
    ],
  },
  { label: "Research", labelBn: "গবেষণা", href: "/research" },
  {
    label: "Labs",
    labelBn: "ল্যাবরেটরি",
    href: "/laboratories",
    children: LABORATORIES.map((lab) => ({
      label: lab.title,
      labelBn: lab.shortTitle,
      href: `/laboratories/${lab.slug}`,
    })),
  },
  {
    label: "Knowledge",
    labelBn: "জ্ঞানকোষ",
    href: "/knowledge-centre",
    children: [
      { label: "Article Library", labelBn: "শিক্ষামূলক প্রবন্ধ", href: "/knowledge-centre#articles" },
      { label: "Interactive Lab Tools", labelBn: "ইন্টারেক্টিভ টুলস", href: "/knowledge-centre#tools" },
      { label: "Scientific Glossary", labelBn: "বৈজ্ঞানিক পরিভাষা", href: "/knowledge-centre#glossary" },
    ],
  },
  { label: "Sustainability", labelBn: "টেকসই উন্নয়ন", href: "/sustainability" },
  { label: "Students", labelBn: "শিক্ষার্থী", href: "/students" },
  { label: "News", labelBn: "সংবাদ ও নোটিশ", href: "/news" },
  { label: "Gallery", labelBn: "গ্যালারি", href: "/gallery" },
  { label: "Contact", labelBn: "যোগাযোগ", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLang, t, cms, searchOpen, setSearchOpen } = useApp();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    } else {
      setQuery("");
    }
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results: { type: string; title: string; subtitle: string; href: string }[] = [];

    cms.research.forEach((r) => {
      if (
        r.title.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        r.keywords.some((k) => k.toLowerCase().includes(q)) ||
        r.authors.some((a) => a.toLowerCase().includes(q))
      ) {
        results.push({ type: "Research", title: r.title, subtitle: `${r.year} · ${r.status}`, href: `/research/${r.slug}` });
      }
    });

    cms.articles.forEach((a) => {
      if (
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q)
      ) {
        results.push({ type: "Knowledge Centre", title: a.title, subtitle: a.category, href: `/knowledge-centre/${a.slug}` });
      }
    });

    cms.faculty.forEach((f) => {
      if (
        f.name.toLowerCase().includes(q) ||
        f.designation.toLowerCase().includes(q) ||
        f.interests.some((i) => i.toLowerCase().includes(q))
      ) {
        results.push({ type: "Faculty & Staff", title: f.name, subtitle: f.designation, href: "/about#faculty" });
      }
    });

    LABORATORIES.forEach((l) => {
      if (l.title.toLowerCase().includes(q) || l.overview.toLowerCase().includes(q)) {
        results.push({ type: "Laboratory", title: l.title, subtitle: l.tagline, href: `/laboratories/${l.slug}` });
      }
    });

    cms.notices.forEach((n) => {
      if (n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q)) {
        results.push({ type: "Notice", title: n.title, subtitle: `${n.category} · ${n.date}`, href: `/news/${n.slug}` });
      }
    });

    GLOSSARY_TERMS.forEach((g) => {
      if (g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q)) {
        results.push({ type: "Glossary", title: g.term, subtitle: g.definition.slice(0, 95) + "…", href: "/knowledge-centre#glossary" });
      }
    });

    return results.slice(0, 20);
  }, [query, cms]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Editorial Ownership Notice Strip */}
      <div className="top-notice-bar">
        <div className="container top-notice-inner">
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <ShieldAlert size={13} color="#E6C6AF" aria-hidden="true" />
            {t(
              "Independent Academic Portal · Compiled from public BUTEX sources · Not an officially authorized university website",
              "স্বতন্ত্র একাডেমিক পোর্টাল · প্রকাশিত সরকারি বুটেক্স সূত্র থেকে সংকলিত · এটি বিশ্ববিদ্যালয়ের আনুষ্ঠানিক ওয়েবসাইট নয়"
            )}
          </span>
          <div className="top-notice-links">
            <a href={SITE_META.officialLinks.dceOfficial} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
              {t("Official DCE Page", "অফিসিয়াল ডিসিই পাতা")} <ArrowUpRight size={12} />
            </a>
            <Link href="/admin" style={{ color: "#E6C6AF" }}>
              {t("Editorial CMS", "সম্পাদনা প্যানেল")}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label="DCE BUTEX Home">
            <BrandMark />
            <div className="brand-text">
              <span className="brand-title">{t("DCE · BUTEX", "ডিসিই · বুটেক্স")}</span>
              <span className="brand-subtitle">{t("Dyes & Chemical Eng.", "ডাইস অ্যান্ড কেমিক্যাল ইঞ্জি.")}</span>
            </div>
          </Link>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.href}
                className="nav-item"
                onMouseEnter={() => item.children && setOpenDropdown(item.href)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`nav-link ${isActive(item.href) ? "nav-link-active" : ""}`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  aria-haspopup={item.children ? "true" : undefined}
                  aria-expanded={item.children ? openDropdown === item.href : undefined}
                  onFocus={() => item.children && setOpenDropdown(item.href)}
                >
                  {t(item.label, item.labelBn)}
                  {item.children && <ChevronDown size={13} aria-hidden="true" />}
                </Link>
                {item.children && openDropdown === item.href && (
                  <div className="dropdown-menu" role="menu">
                    {item.children.map((sub) => (
                      <Link key={sub.href} href={sub.href} className="dropdown-item" role="menuitem" onClick={() => setOpenDropdown(null)}>
                        {t(sub.label, sub.labelBn)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Open site search (Ctrl+K)"
            >
              <Search size={15} />
              <span className="font-mono" style={{ fontSize: "0.7rem", opacity: 0.7 }}>⌘K</span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setLang(lang === "en" ? "bn" : "en")}
              aria-label="Switch language between English and Bangla"
            >
              <Globe size={14} />
              <span>{lang === "en" ? "বাংলা" : "EN"}</span>
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open mobile navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation" onClick={() => setMobileOpen(false)}>
          <div className="mobile-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border-hairline)", paddingBottom: 14 }}>
              <span className="font-serif" style={{ fontSize: "1.1rem", fontWeight: 600 }}>
                {t("Navigation", "মেনু")}
              </span>
              <button type="button" className="icon-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X size={18} />
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {NAV_ITEMS.map((item) => (
                <div key={item.href} style={{ borderBottom: "1px solid var(--border-hairline)", paddingBottom: 6, marginBottom: 4 }}>
                  <Link
                    href={item.href}
                    style={{
                      display: "block",
                      padding: "8px 0",
                      fontWeight: isActive(item.href) ? 600 : 500,
                      color: isActive(item.href) ? "var(--color-copper-dark)" : "var(--color-charcoal)",
                    }}
                  >
                    {t(item.label, item.labelBn)}
                  </Link>
                  {item.children && (
                    <div style={{ paddingLeft: 14, display: "flex", flexDirection: "column", gap: 4 }}>
                      {item.children.map((sub) => (
                        <Link key={sub.href} href={sub.href} style={{ fontSize: "0.84rem", color: "var(--text-muted)", padding: "3px 0" }}>
                          {t(sub.label, sub.labelBn)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link href="/admin" className="btn btn-primary btn-sm" style={{ marginTop: 12 }}>
                {t("Open Editorial CMS", "সম্পাদনা প্যানেল খুলুন")}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Global Search Modal */}
      {searchOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Search DCE Portal" onClick={() => setSearchOpen(false)}>
          <div className="search-modal" onClick={(e) => e.stopPropagation()}>
            <div className="search-input-row">
              <Search size={18} color="#51666B" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                className="search-input-field"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(
                  "Search research, DOIs, faculty, dyes, glossary, labs, notices…",
                  "গবেষণা, শিক্ষক, রঞ্জক, পরিভাষা, ল্যাব বা নোটিশ খুঁজুন…"
                )}
              />
              <button type="button" className="icon-btn" onClick={() => setSearchOpen(false)} aria-label="Close search">
                <X size={16} />
              </button>
            </div>
            <div className="search-results">
              {!query.trim() ? (
                <div style={{ padding: "24px 20px", fontSize: "0.88rem", color: "var(--text-muted)" }}>
                  <p style={{ marginBottom: 10 }}>
                    {t("Suggested searches:", "প্রস্তাবিত অনুসন্ধান:")}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {["Reactive dye", "SMART DYEING", "Water hyacinth", "APEO", "CIELAB", "Tea waste", "Beer-Lambert"].map((term) => (
                      <button
                        key={term}
                        type="button"
                        className="tab-btn"
                        onClick={() => setQuery(term)}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : searchResults.length === 0 ? (
                <div style={{ padding: "28px 20px", textAlign: "center", color: "var(--text-muted)" }}>
                  {t(`No results found for "${query}".`, `"${query}" এর জন্য কোনো ফলাফল পাওয়া যায়নি।`)}
                </div>
              ) : (
                searchResults.map((res, idx) => (
                  <Link
                    key={`${res.href}-${idx}`}
                    href={res.href}
                    className="search-result-row"
                    onClick={() => setSearchOpen(false)}
                  >
                    <span className="font-mono" style={{ fontSize: "0.66rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-copper-dark)" }}>
                      {res.type}
                    </span>
                    <span style={{ fontWeight: 600, fontSize: "0.94rem", color: "var(--color-charcoal)" }}>{res.title}</span>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{res.subtitle}</span>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
