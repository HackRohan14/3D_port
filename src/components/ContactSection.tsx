"use client";

import { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>Contact</div>
          <h2 className="section-title">
            Let&apos;s <span className="gradient-text">Work Together</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: "500px", margin: "0 auto" }}>
            Have a project in mind or just want to say hi? My inbox is always
            open — I&apos;ll get back to you within 24 hours.
          </p>
        </div>

        <div className="contact-inner">
          {/* Info */}
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <p>
              I&apos;m currently available for freelance projects, full-time
              positions, and exciting collaborations. Let&apos;s build something
              amazing together.
            </p>

            <div className="contact-detail" id="contact-email">
              <div className="contact-detail-icon">📧</div>
              <div>
                <div className="contact-detail-label">Email</div>
                <div className="contact-detail-value">raghuvanshmanitiwari1@gmail.com</div>
              </div>
            </div>
            <div className="contact-detail" id="contact-phone">
              <div className="contact-detail-icon">📱</div>
              <div>
                <div className="contact-detail-label">Phone / WhatsApp</div>
                <div className="contact-detail-value">+91 8858054110</div>
              </div>
            </div>
            <div className="contact-detail" id="contact-location">
              <div className="contact-detail-icon">📍</div>
              <div>
                <div className="contact-detail-label">Location</div>
                <div className="contact-detail-value">Amethi, Uttar Pradesh, India</div>
              </div>
            </div>

            <div className="contact-socials">
              <a id="social-github" href="https://github.com/yourusername" target="_blank" rel="noreferrer" className="social-btn" title="GitHub">🐙</a>
              <a id="social-linkedin" href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer" className="social-btn" title="LinkedIn">💼</a>
              <a id="social-twitter" href="https://twitter.com/yourusername" target="_blank" rel="noreferrer" className="social-btn" title="Twitter / X">🐦</a>
              <a id="social-instagram" href="https://instagram.com/tiwari.raghuvanshmani" target="_blank" rel="noreferrer" className="social-btn" title="Instagram">📸</a>
            </div>
          </div>

          {/* Form */}
          <form
            className="contact-form"
            id="contact-form"
            onSubmit={handleSubmit}
          >
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  className="form-input"
                  type="text"
                  placeholder="John Doe"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-email-input">Email Address</label>
                <input
                  id="contact-email-input"
                  className="form-input"
                  type="email"
                  placeholder="john@example.com"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                className="form-input"
                type="text"
                placeholder="Project Collaboration / Job Opportunity"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                className="form-textarea"
                placeholder="Tell me about your project, timeline, and budget..."
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            {status === "sent" ? (
              <div
                style={{
                  padding: "18px 24px",
                  background: "rgba(16,185,129,0.12)",
                  border: "1px solid rgba(16,185,129,0.4)",
                  borderRadius: "12px",
                  color: "#10b981",
                  fontWeight: 600,
                  textAlign: "center",
                }}
              >
                ✅ Message sent! I&apos;ll get back to you soon.
              </div>
            ) : (
              <>
                {status === "error" && (
                  <div
                    style={{
                      padding: "14px 18px",
                      background: "rgba(239,68,68,0.1)",
                      border: "1px solid rgba(239,68,68,0.35)",
                      borderRadius: "10px",
                      color: "#f87171",
                      fontSize: "14px",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <span>⚠️</span>
                    <span style={{ flex: 1 }}>{errorMsg}</span>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      style={{ color: "#f87171", fontWeight: 600, fontSize: "13px", textDecoration: "underline", cursor: "pointer", background: "none", border: "none" }}
                    >
                      Try Again
                    </button>
                  </div>
                )}
                <button
                  id="contact-submit-btn"
                  type="submit"
                  className="btn btn-primary"
                  disabled={status === "sending"}
                  style={{ width: "100%", justifyContent: "center", opacity: status === "sending" ? 0.7 : 1 }}
                >
                  {status === "sending" ? "Sending..." : "Send Message ✦"}
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
