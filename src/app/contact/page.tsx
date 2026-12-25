"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE_META } from "@/data/site-data";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Academic Inquiry");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes("@") || !message.trim()) {
      setError("Please fill in your name, a valid email address, and your message.");
      return;
    }
    if (!consent) {
      setError("Please acknowledge the privacy & independent-portal notice before submitting.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact & Location"
        title="Department of Dyes and Chemical Engineering"
        lead="Published institutional contact details for DCE, Bangladesh University of Textiles, Tejgaon Industrial Area, Dhaka-1208, Bangladesh."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="grid-2" style={{ gap: 36, alignItems: "start" }}>
            {/* Left: Contact details & Map */}
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div className="editorial-panel" style={{ background: "#FFFFFF" }}>
                <span className="font-mono" style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-copper-dark)" }}>
                  Published Department Details
                </span>
                <dl style={{ marginTop: 18, display: "grid", gap: 18, fontSize: "0.94rem" }}>
                  <div style={{ display: "flex", gap: 12 }}>
                    <MapPin size={18} color="#9F5A2D" style={{ marginTop: 3, flexShrink: 0 }} />
                    <div>
                      <dt className="font-mono" style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "var(--text-muted)" }}>Address</dt>
                      <dd style={{ marginTop: 3 }}>
                        {SITE_META.address.map((line) => <div key={line}>{line}</div>)}
                      </dd>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    <Phone size={18} color="#9F5A2D" style={{ marginTop: 3, flexShrink: 0 }} />
                    <div>
                      <dt className="font-mono" style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "var(--text-muted)" }}>Telephone</dt>
                      <dd style={{ marginTop: 3 }}>
                        <a href="tel:+880258151788" style={{ textDecoration: "underline" }}>{SITE_META.phone}</a>
                      </dd>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    <Mail size={18} color="#9F5A2D" style={{ marginTop: 3, flexShrink: 0 }} />
                    <div>
                      <dt className="font-mono" style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "var(--text-muted)" }}>Official Email</dt>
                      <dd style={{ marginTop: 3, display: "flex", flexDirection: "column", gap: 4 }}>
                        <a href={`mailto:${SITE_META.emailPrimary}`} style={{ textDecoration: "underline" }}>{SITE_META.emailPrimary}</a>
                        <a href={`mailto:${SITE_META.emailSecondary}`} style={{ textDecoration: "underline", fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                          Additional: {SITE_META.emailSecondary}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
                <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid var(--border-hairline)", display: "flex", flexWrap: "wrap", gap: 16 }}>
                  <a href={SITE_META.facebook} target="_blank" rel="noopener noreferrer" className="text-link">
                    Department Facebook <ArrowUpRight size={13} />
                  </a>
                  <a href={SITE_META.officialLinks.dceOfficial} target="_blank" rel="noopener noreferrer" className="text-link">
                    Official DCE Webpage <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              {/* Embedded Responsive Map centered on BUTEX, Tejgaon */}
              <div style={{ border: "1px solid var(--border-strong)", background: "#FFFFFF" }}>
                <div style={{ aspectRatio: "16 / 10", width: "100%" }}>
                  <iframe
                    title="Map showing Bangladesh University of Textiles (BUTEX), Tejgaon Industrial Area, Dhaka"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=90.3940%2C23.7545%2C90.4090%2C23.7660&layer=mapnik&marker=23.7602%2C90.4015"
                    style={{ width: "100%", height: "100%", border: 0 }}
                    loading="lazy"
                  />
                </div>
                <div className="figure-caption" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                  <span>Tejgaon Industrial Area, Dhaka-1208 (approx. 23.7602° N, 90.4015° E)</span>
                  <a
                    href="https://www.openstreetmap.org/?mlat=23.7602&mlon=90.4015#map=16/23.7602/90.4015"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "underline" }}
                  >
                    Open Larger Map
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Validated Contact Form */}
            <div className="editorial-panel" style={{ background: "#FFFFFF", padding: "32px" }}>
              <span className="eyebrow" style={{ marginBottom: 10 }}>Send an Inquiry</span>
              <h2 className="font-serif" style={{ fontSize: "1.65rem", marginBottom: 8 }}>Portal Inquiry Form</h2>
              <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", marginBottom: 22 }}>
                This prototype validates submissions client-side and drafts a ready-to-send email message. For urgent official matters, email <strong>{SITE_META.emailPrimary}</strong> directly.
              </p>

              {submitted ? (
                <div className="callout-info" style={{ flexDirection: "column", gap: 12, padding: "24px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
                    <CheckCircle2 size={20} color="#1C4435" /> Inquiry Draft Validated
                  </div>
                  <p style={{ fontSize: "0.9rem" }}>
                    Thank you, <strong>{name}</strong>. Because this is a front-end independent academic portal with no live mail server attached, please click below to launch your mail client directly or copy your message to <strong>{SITE_META.emailPrimary}</strong>.
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    <a
                      href={`mailto:${SITE_META.emailPrimary}?subject=${encodeURIComponent(`[DCE Portal] ${subject}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
                      className="btn btn-primary btn-sm"
                    >
                      Open in Mail Client <ArrowUpRight size={14} />
                    </a>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setMessage("");
                        setConsent(false);
                      }}
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {error && (
                    <div className="callout-review" role="alert">
                      <span>{error}</span>
                    </div>
                  )}
                  <label className="field">
                    <span className="field-label">Full Name *</span>
                    <input type="text" className="input" value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g., Tanvir Ahmed" />
                  </label>
                  <label className="field">
                    <span className="field-label">Email Address *</span>
                    <input type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
                  </label>
                  <label className="field">
                    <span className="field-label">Subject Category</span>
                    <select className="select" value={subject} onChange={(e) => setSubject(e.target.value)}>
                      <option>Academic Inquiry</option>
                      <option>Research Collaboration</option>
                      <option>Laboratory / Testing Query</option>
                      <option>Industry Partnership</option>
                      <option>Editorial Correction / Verification</option>
                    </select>
                  </label>
                  <label className="field">
                    <span className="field-label">Message *</span>
                    <textarea className="textarea" value={message} onChange={(e) => setMessage(e.target.value)} required placeholder="Write your inquiry or editorial correction note…" />
                  </label>
                  <label style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: "0.82rem", color: "var(--text-secondary)", cursor: "pointer" }}>
                    <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ marginTop: 4 }} />
                    <span>
                      I understand this form performs client-side validation without storing personal data on third-party servers, and that this site is an independent academic initiative.
                    </span>
                  </label>
                  <button type="submit" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>
                    <ShieldCheck size={16} /> Validate &amp; Prepare Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
