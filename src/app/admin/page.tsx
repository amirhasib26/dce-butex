"use client";

import React, { useState } from "react";
import { Plus, Trash2, RotateCcw, Download, CheckCircle2, AlertCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useApp } from "@/components/AppProviders";
import type { ResearchDomainId, VerificationStatus } from "@/lib/types";

type Tab = "faculty" | "notices" | "events" | "research";

export default function AdminCMSPage() {
  const { cms, updateCMS, resetCMS } = useApp();
  const [tab, setTab] = useState<Tab>("notices");
  const [toast, setToast] = useState<string | null>(null);

  // Notice form
  const [noticeTitle, setNoticeTitle] = useState("");
  const [noticeCat, setNoticeCat] = useState<"Academic" | "Administrative" | "Research" | "Event">("Academic");
  const [noticeDate, setNoticeDate] = useState("2026-12-22");
  const [noticeUrl, setNoticeUrl] = useState("https://www.butex.edu.bd/ddce/");
  const [noticeSummary, setNoticeSummary] = useState("");

  // Event form
  const [evTitle, setEvTitle] = useState("");
  const [evCat, setEvCat] = useState<"Seminar" | "Workshop" | "Industrial Visit" | "Achievement" | "Exhibition" | "Community">("Seminar");
  const [evDate, setEvDate] = useState("2026");
  const [evLoc, setEvLoc] = useState("BUTEX Campus, Dhaka");
  const [evDesc, setEvDesc] = useState("");

  // Faculty form
  const [facName, setFacName] = useState("");
  const [facDesig, setFacDesig] = useState("Assistant Professor");
  const [facEdu, setFacEdu] = useState("");
  const [facStatus, setFacStatus] = useState<VerificationStatus>("pending_review");

  // Research form
  const [resTitle, setResTitle] = useState("");
  const [resDomain, setResDomain] = useState<ResearchDomainId>("dyes-colour");
  const [resStatus, setResStatus] = useState<"ongoing" | "completed" | "published">("ongoing");
  const [resAuthors, setResAuthors] = useState("");
  const [resYear, setResYear] = useState("2026");
  const [resDoi, setResDoi] = useState("");
  const [resSummary, setResSummary] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(cms, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dce-butex-content.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported CMS JSON backup.");
  };

  return (
    <>
      <PageHero
        eyebrow="Administrative Content System"
        title="Editorial CMS Studio"
        lead="Add, remove, and export faculty profiles, departmental notices, research records, and student events without editing website code. Changes persist locally in your browser and update every page immediately."
        breadcrumbs={[{ label: "Editorial CMS" }]}
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="callout-info" style={{ marginBottom: 24, justifyContent: "space-between", flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <AlertCircle size={16} style={{ marginTop: 3, flexShrink: 0 }} />
              <span>
                <strong>Local Prototype Persistence:</strong> Connect this structured JSON schema to a headless CMS (e.g., Sanity, Strapi, or PostgreSQL API) for multi-user authentication in production deployment.
              </span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" onClick={exportJson} className="btn btn-outline btn-sm">
                <Download size={14} /> Export JSON
              </button>
              <button
                type="button"
                onClick={() => {
                  resetCMS();
                  showToast("Restored verified default dataset.");
                }}
                className="btn btn-outline btn-sm"
              >
                <RotateCcw size={14} /> Reset Defaults
              </button>
            </div>
          </div>

          {toast && (
            <div className="badge badge-verified" style={{ padding: "10px 16px", marginBottom: 20, fontSize: "0.78rem" }}>
              <CheckCircle2 size={14} /> {toast}
            </div>
          )}

          <div className="tab-bar">
            {([
              ["notices", `Notices (${cms.notices.length})`],
              ["events", `Events (${cms.events.length})`],
              ["faculty", `Faculty & Staff (${cms.faculty.length})`],
              ["research", `Research (${cms.research.length})`],
            ] as const).map(([id, label]) => (
              <button key={id} type="button" onClick={() => setTab(id)} className={`tab-btn ${tab === id ? "tab-btn-active" : ""}`}>
                {label}
              </button>
            ))}
          </div>

          {/* Notices Tab */}
          {tab === "notices" && (
            <div className="grid-2" style={{ gap: 28, alignItems: "start" }}>
              <form
                className="editorial-panel"
                style={{ background: "#FFFFFF", display: "flex", flexDirection: "column", gap: 14 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!noticeTitle.trim()) return;
                  const slug = noticeTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 50) + "-" + Date.now();
                  updateCMS((prev) => ({
                    ...prev,
                    notices: [
                      {
                        slug,
                        title: noticeTitle.trim(),
                        category: noticeCat,
                        date: noticeDate,
                        summary: noticeSummary.trim() || "Added via Editorial CMS Studio.",
                        body: [noticeSummary.trim() || "Added via Editorial CMS Studio. Confirm official notice wording before publication."],
                        sourceName: "Editorial CMS Entry",
                        sourceUrl: noticeUrl,
                        verificationStatus: "pending_review",
                      },
                      ...prev.notices,
                    ],
                  }));
                  setNoticeTitle("");
                  setNoticeSummary("");
                  showToast("Notice added (marked Pending Review).");
                }}
              >
                <h2 className="font-serif" style={{ fontSize: "1.35rem" }}>Add Notice</h2>
                <label className="field"><span className="field-label">Title *</span><input className="input" value={noticeTitle} onChange={(e) => setNoticeTitle(e.target.value)} required /></label>
                <div className="grid-2" style={{ gap: 12 }}>
                  <label className="field"><span className="field-label">Category</span><select className="select" value={noticeCat} onChange={(e) => setNoticeCat(e.target.value as typeof noticeCat)}><option>Academic</option><option>Administrative</option><option>Research</option><option>Event</option></select></label>
                  <label className="field"><span className="field-label">Date</span><input type="date" className="input" value={noticeDate} onChange={(e) => setNoticeDate(e.target.value)} /></label>
                </div>
                <label className="field"><span className="field-label">Official Source URL</span><input className="input" value={noticeUrl} onChange={(e) => setNoticeUrl(e.target.value)} /></label>
                <label className="field"><span className="field-label">Summary</span><textarea className="textarea" style={{ minHeight: 80 }} value={noticeSummary} onChange={(e) => setNoticeSummary(e.target.value)} /></label>
                <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: "flex-start" }}><Plus size={14} /> Add Notice</button>
              </form>

              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Notice</th><th>Date</th><th></th></tr></thead>
                  <tbody>
                    {cms.notices.map((n) => (
                      <tr key={n.slug}>
                        <td><div style={{ fontWeight: 500 }}>{n.title}</div><span className="badge" style={{ marginTop: 4 }}>{n.category}</span></td>
                        <td className="font-mono" style={{ fontSize: "0.74rem", whiteSpace: "nowrap" }}>{n.date}</td>
                        <td><button type="button" aria-label={`Delete ${n.title}`} onClick={() => { updateCMS((p) => ({ ...p, notices: p.notices.filter((x) => x.slug !== n.slug) })); showToast("Notice removed."); }}><Trash2 size={15} color="#9F5A2D" /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Events Tab */}
          {tab === "events" && (
            <div className="grid-2" style={{ gap: 28, alignItems: "start" }}>
              <form
                className="editorial-panel"
                style={{ background: "#FFFFFF", display: "flex", flexDirection: "column", gap: 14 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!evTitle.trim()) return;
                  updateCMS((prev) => ({
                    ...prev,
                    events: [
                      {
                        id: "ev-" + Date.now(),
                        title: evTitle.trim(),
                        category: evCat,
                        date: evDate,
                        location: evLoc,
                        description: evDesc.trim() || "Added via Editorial CMS Studio.",
                        sourceNote: "Draft entry — verify official details before publication.",
                        verificationStatus: "pending_review",
                      },
                      ...prev.events,
                    ],
                  }));
                  setEvTitle("");
                  setEvDesc("");
                  showToast("Event added to Students & Community.");
                }}
              >
                <h2 className="font-serif" style={{ fontSize: "1.35rem" }}>Add Student / Dept. Event</h2>
                <label className="field"><span className="field-label">Event Title *</span><input className="input" value={evTitle} onChange={(e) => setEvTitle(e.target.value)} required /></label>
                <div className="grid-2" style={{ gap: 12 }}>
                  <label className="field"><span className="field-label">Category</span><select className="select" value={evCat} onChange={(e) => setEvCat(e.target.value as typeof evCat)}><option>Seminar</option><option>Workshop</option><option>Industrial Visit</option><option>Achievement</option><option>Exhibition</option><option>Community</option></select></label>
                  <label className="field"><span className="field-label">Date / Year</span><input className="input" value={evDate} onChange={(e) => setEvDate(e.target.value)} /></label>
                </div>
                <label className="field"><span className="field-label">Location</span><input className="input" value={evLoc} onChange={(e) => setEvLoc(e.target.value)} /></label>
                <label className="field"><span className="field-label">Description</span><textarea className="textarea" style={{ minHeight: 80 }} value={evDesc} onChange={(e) => setEvDesc(e.target.value)} /></label>
                <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: "flex-start" }}><Plus size={14} /> Add Event</button>
              </form>

              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Event</th><th>Year</th><th></th></tr></thead>
                  <tbody>
                    {cms.events.map((ev) => (
                      <tr key={ev.id}>
                        <td><div style={{ fontWeight: 500 }}>{ev.title}</div><span className="badge" style={{ marginTop: 4 }}>{ev.category}</span></td>
                        <td className="font-mono" style={{ fontSize: "0.74rem" }}>{ev.date}</td>
                        <td><button type="button" aria-label={`Delete ${ev.title}`} onClick={() => { updateCMS((p) => ({ ...p, events: p.events.filter((x) => x.id !== ev.id) })); showToast("Event removed."); }}><Trash2 size={15} color="#9F5A2D" /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Faculty Tab */}
          {tab === "faculty" && (
            <div className="grid-2" style={{ gap: 28, alignItems: "start" }}>
              <form
                className="editorial-panel"
                style={{ background: "#FFFFFF", display: "flex", flexDirection: "column", gap: 14 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!facName.trim()) return;
                  updateCMS((prev) => ({
                    ...prev,
                    faculty: [
                      ...prev.faculty,
                      {
                        id: "fac-" + Date.now(),
                        name: facName.trim(),
                        designation: facDesig.trim(),
                        roleCategory: "academic",
                        education: [facEdu.trim() || "Verify official academic credentials"],
                        interests: ["Dyes & Chemical Engineering"],
                        bio: "Profile added via Editorial CMS Studio — verify against official appointment letter.",
                        profileUrl: "https://www.butex.edu.bd/ddce/",
                        verificationStatus: facStatus,
                      },
                    ],
                  }));
                  setFacName("");
                  setFacEdu("");
                  showToast("Faculty profile added.");
                }}
              >
                <h2 className="font-serif" style={{ fontSize: "1.35rem" }}>Add Faculty / Staff Profile</h2>
                <label className="field"><span className="field-label">Full Name *</span><input className="input" value={facName} onChange={(e) => setFacName(e.target.value)} required /></label>
                <label className="field"><span className="field-label">Designation *</span><input className="input" value={facDesig} onChange={(e) => setFacDesig(e.target.value)} required /></label>
                <label className="field"><span className="field-label">Primary Qualification</span><input className="input" value={facEdu} onChange={(e) => setFacEdu(e.target.value)} placeholder="Verify before marking verified" /></label>
                <label className="field"><span className="field-label">Verification Status</span><select className="select" value={facStatus} onChange={(e) => setFacStatus(e.target.value as VerificationStatus)}><option value="pending_review">Pending Review</option><option value="verified">Verified</option></select></label>
                <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: "flex-start" }}><Plus size={14} /> Add Profile</button>
              </form>

              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Name</th><th>Status</th><th></th></tr></thead>
                  <tbody>
                    {cms.faculty.map((f) => (
                      <tr key={f.id}>
                        <td><div style={{ fontWeight: 500 }}>{f.name}</div><div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{f.designation}</div></td>
                        <td><span className={`badge ${f.verificationStatus === "verified" ? "badge-verified" : "badge-review"}`}>{f.verificationStatus === "verified" ? "Verified" : "Review"}</span></td>
                        <td><button type="button" aria-label={`Delete ${f.name}`} onClick={() => { updateCMS((p) => ({ ...p, faculty: p.faculty.filter((x) => x.id !== f.id) })); showToast("Profile removed."); }}><Trash2 size={15} color="#9F5A2D" /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Research Tab */}
          {tab === "research" && (
            <div className="grid-2" style={{ gap: 28, alignItems: "start" }}>
              <form
                className="editorial-panel"
                style={{ background: "#FFFFFF", display: "flex", flexDirection: "column", gap: 14 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!resTitle.trim()) return;
                  const slug = resTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 50) + "-" + Date.now();
                  updateCMS((prev) => ({
                    ...prev,
                    research: [
                      {
                        slug,
                        title: resTitle.trim(),
                        domain: resDomain,
                        status: resStatus,
                        type: resDoi.trim() ? "publication" : "project",
                        year: resYear,
                        authors: resAuthors.split(",").map((a) => a.trim()).filter(Boolean),
                        venueOrGrant: "Editorial CMS Submission",
                        doi: resDoi.trim() || undefined,
                        summary: resSummary.trim() || "Added via Editorial CMS Studio.",
                        details: [resSummary.trim() || "Confirm full bibliographic metadata and DOI before publication."],
                        keywords: [resDomain],
                        verificationStatus: "pending_review",
                        sourceRef: "https://www.butex.edu.bd/ddce/",
                      },
                      ...prev.research,
                    ],
                  }));
                  setResTitle("");
                  setResAuthors("");
                  setResDoi("");
                  setResSummary("");
                  showToast("Research item added.");
                }}
              >
                <h2 className="font-serif" style={{ fontSize: "1.35rem" }}>Add Research / Publication</h2>
                <label className="field"><span className="field-label">Title *</span><input className="input" value={resTitle} onChange={(e) => setResTitle(e.target.value)} required /></label>
                <div className="grid-2" style={{ gap: 12 }}>
                  <label className="field"><span className="field-label">Domain</span><select className="select" value={resDomain} onChange={(e) => setResDomain(e.target.value as ResearchDomainId)}><option value="dyes-colour">Dyes &amp; Colour Science</option><option value="chemicals-formulation">Chemicals &amp; Formulation</option><option value="materials-polymers">Materials &amp; Polymers</option><option value="process-engineering">Process Engineering</option><option value="sustainability-environment">Environmental &amp; Sustainable</option></select></label>
                  <label className="field"><span className="field-label">Status</span><select className="select" value={resStatus} onChange={(e) => setResStatus(e.target.value as typeof resStatus)}><option value="ongoing">Ongoing</option><option value="completed">Completed</option><option value="published">Published</option></select></label>
                </div>
                <div className="grid-2" style={{ gap: 12 }}>
                  <label className="field"><span className="field-label">Year</span><input className="input" value={resYear} onChange={(e) => setResYear(e.target.value)} /></label>
                  <label className="field"><span className="field-label">DOI (optional)</span><input className="input" value={resDoi} onChange={(e) => setResDoi(e.target.value)} placeholder="10.xxxx/..." /></label>
                </div>
                <label className="field"><span className="field-label">Authors (comma separated)</span><input className="input" value={resAuthors} onChange={(e) => setResAuthors(e.target.value)} /></label>
                <label className="field"><span className="field-label">Summary</span><textarea className="textarea" style={{ minHeight: 80 }} value={resSummary} onChange={(e) => setResSummary(e.target.value)} /></label>
                <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: "flex-start" }}><Plus size={14} /> Add Research</button>
              </form>

              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Title</th><th>Year</th><th></th></tr></thead>
                  <tbody>
                    {cms.research.map((r) => (
                      <tr key={r.slug}>
                        <td><div style={{ fontWeight: 500, fontSize: "0.84rem" }}>{r.title}</div><span className="badge" style={{ marginTop: 4 }}>{r.status}</span></td>
                        <td className="font-mono" style={{ fontSize: "0.74rem", whiteSpace: "nowrap" }}>{r.year}</td>
                        <td><button type="button" aria-label={`Delete ${r.title}`} onClick={() => { updateCMS((p) => ({ ...p, research: p.research.filter((x) => x.slug !== r.slug) })); showToast("Research entry removed."); }}><Trash2 size={15} color="#9F5A2D" /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
