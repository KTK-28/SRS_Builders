"use client";

import { FormEvent, useState } from "react";
import { projects } from "@/lib/site-data";

const ENQUIRY_TYPES = [
  { id: "site-visit", label: "Book Site Visit" },
  { id: "floor-plans", label: "Floor Plans & Layout" },
  { id: "callback", label: "Request Callback" },
] as const;

type EnquiryType = (typeof ENQUIRY_TYPES)[number]["id"];

export function EnquirySection() {
  const [enquiryType, setEnquiryType] = useState<EnquiryType>("site-visit");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedProject, setSelectedProject] = useState("");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  function handleReset() {
    setName("");
    setPhone("");
    setEmail("");
    setSelectedProject("");
    setNotes("");
    setSent(false);
  }

  const activeTypeLabel =
    ENQUIRY_TYPES.find((item) => item.id === enquiryType)?.label ?? "Enquiry";

  return (
    <section id="enquire" className="enquiry-modern">
      <div className="enquiry-modern-inner">
        {/* Left Editorial Column */}
        <div className="enquiry-editorial">
          <span className="enquiry-eyebrow">Private Consultation · Site Visits</span>
          <h2>Let’s find the right address.</h2>
          <p className="enquiry-lead">
            Share your requirements for a guided site tour, East- or West-facing villa floor plans, or clear RERA project details across Rajasthan.
          </p>

          <div className="enquiry-highlights">
            <div className="enquiry-highlight-item">
              <span className="enquiry-highlight-icon" aria-hidden="true">01</span>
              <div>
                <strong>Guided Site Walkthroughs</strong>
                <span>Personalized tours in Jodhpur, Kuchaman &amp; Ajmer</span>
              </div>
            </div>
            <div className="enquiry-highlight-item">
              <span className="enquiry-highlight-icon" aria-hidden="true">02</span>
              <div>
                <strong>25×50 Villa &amp; Plot Briefings</strong>
                <span>East &amp; West Vastu floor plans and plot availability</span>
              </div>
            </div>
            <div className="enquiry-highlight-item">
              <span className="enquiry-highlight-icon" aria-hidden="true">03</span>
              <div>
                <strong>Clear RERA &amp; Loan Support</strong>
                <span>Verified documentation &amp; bank financing guidance</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Modern Card Form */}
        <div className="enquiry-card">
          {sent ? (
            <div className="enquiry-success-card" role="status">
              <span className="enquiry-success-badge" aria-hidden="true">✓</span>
              <p className="enquiry-success-kicker">Enquiry Recorded</p>
              <h3>Thank you{name.trim() ? `, ${name.trim()}` : ""}.</h3>
              <p className="enquiry-success-copy">
                Your <strong>{activeTypeLabel}</strong> request
                {selectedProject ? ` for ${selectedProject}` : ""} has been noted.
                Our team will reach out once direct contact channels are connected.
              </p>

              <div className="enquiry-success-meta">
                <div>
                  <span>Request Type</span>
                  <strong>{activeTypeLabel}</strong>
                </div>
                {selectedProject && (
                  <div>
                    <span>Community</span>
                    <strong>{selectedProject}</strong>
                  </div>
                )}
              </div>

              <button
                type="button"
                className="enquiry-reset-btn"
                onClick={handleReset}
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="enquiry-form-body">
              <div className="enquiry-card-head">
                <div>
                  <h3>Request a Consultation</h3>
                  <p>Select your interest and leave your details below.</p>
                </div>
              </div>

              {/* Enquiry Mode Chips */}
              <div className="enquiry-type-pills" role="group" aria-label="Enquiry type">
                {ENQUIRY_TYPES.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    className={`enquiry-pill ${enquiryType === type.id ? "active" : ""}`}
                    onClick={() => setEnquiryType(type.id)}
                  >
                    {type.label}
                  </button>
                ))}
              </div>

              <div className="enquiry-fields-grid">
                <label className="enquiry-field">
                  <span>Full Name <em>*</em></span>
                  <input
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Rathore"
                    autoComplete="name"
                  />
                </label>

                <label className="enquiry-field">
                  <span>Phone Number <em>*</em></span>
                  <input
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    pattern="[0-9+\-\s()]{10,16}"
                    title="Enter a valid phone number (at least 10 digits)"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    autoComplete="tel"
                  />
                </label>
              </div>

              <div className="enquiry-fields-grid">
                <label className="enquiry-field">
                  <span>Email Address</span>
                  <input
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </label>

                <label className="enquiry-field">
                  <span>Interested Community <em>*</em></span>
                  <select
                    name="project"
                    required
                    value={selectedProject}
                    onChange={(e) => setSelectedProject(e.target.value)}
                  >
                    <option value="" disabled>
                      Select a project
                    </option>
                    {projects.map((p) => (
                      <option key={p.slug} value={p.name}>
                        {p.name} ({p.city})
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="enquiry-field">
                <span>Preferences or Message</span>
                <textarea
                  name="notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred plot facing (East/West), villa or apartment configuration, or convenient visit day..."
                />
              </label>

              <button type="submit" className="enquiry-submit-btn">
                <span>{activeTypeLabel}</span>
                <span aria-hidden="true">→</span>
              </button>

              <p className="enquiry-privacy-note">
                Your enquiry details are kept private and used solely to respond to your request.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
