"use client";

import { useState } from "react";
import Link from "next/link";
import { assetUrl } from "@/lib/site-data";
import { StatusTag } from "./status-tag";
import { JdaApprovedSeal } from "./jda-seal";

const PERSPECTIVES = [
  {
    id: "exterior",
    label: "Villa Façade",
    image: "/sai-aashiyana/villa-facade-twin.jpg",
    caption: "Modern stone-clad 3 BHK duplex villas with balconies and gated parking.",
  },
  {
    id: "gateway",
    label: "Grand Entry Gate",
    image: "/sai-aashiyana/main-gate-arcade.jpg",
    caption: "Signature arched Sai Aashiyana gateway with security cabin and frontage shops.",
  },
  {
    id: "avenue",
    label: "40' Boulevard",
    image: "/sai-aashiyana/paver-boulevard-40ft.jpg",
    caption: "Wide 40 ft interlocking paver block avenues lined with duplex residences.",
  },
  {
    id: "greens",
    label: "Pergola & Park",
    image: "/sai-aashiyana/pergola-aerial-garden.jpg",
    caption: "Shaded central pergola and manicured island garden in Shikargarh, Jodhpur.",
  },
];

const HIGHLIGHTS = [
  {
    icon: "01",
    label: "Configuration",
    val: "3 BHK Luxury Villas",
    desc: "Spacious multi-level residences with private terrace",
  },
  {
    icon: "02",
    label: "Prime Locale",
    val: "Shikargarh, Jodhpur",
    desc: "7 km to Jodhpur Airport · 1 km to Vidhyaashram School",
  },
  {
    icon: "03",
    label: "Community Scale",
    val: "Gated Enclave",
    desc: "24×7 secured entry, wide paved internal avenues",
  },
  {
    icon: "04",
    label: "Design Philosophy",
    val: "Vastu & Natural Light",
    desc: "Cross-ventilated floor plans with curated garden areas",
  },
];

export function FlagshipSpotlight() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="flagship-section" id="flagship-sai-aashiyana">
      <div className="flagship-container">
        {/* Top Header Strip */}
        <div className="flagship-topbar">
          <div className="flagship-badges">
            <span className="flagship-crown-badge">
              <span className="star-sparkle">★</span>
              <span>SRS Flagship Masterpiece</span>
            </span>
            <StatusTag status="Ongoing" />
            <JdaApprovedSeal tone="dark" compact />
            <span className="flagship-rera-pill">RERA: RAJ/P/2024/3127</span>
          </div>
          <div className="flagship-location-tag">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
            <span>Shikargarh, Jodhpur, Rajasthan</span>
          </div>
        </div>

        {/* Main Split Grid */}
        <div className="flagship-grid">
          {/* Left: Narrative & Specifications */}
          <div className="flagship-story">
            <p className="eyebrow">The Signature Address</p>
            <h2 className="flagship-title">Sai Aashiyana</h2>
            <p className="flagship-tagline">A quieter kind of luxury, shaped around light, privacy and warmth.</p>
            
            <p className="flagship-narrative">
              As the flagship residential community of SRS Build Ventures, Sai Aashiyana is conceptualized 
              for those who seek an uncompromising standard of villa living. Every villa is individually 
              crafted with expansive living areas, private rooftop decks, and seamless transitions between 
              indoor comfort and private open greens.
            </p>

            {/* Feature Matrix Grid */}
            <div className="flagship-specs-grid">
              {HIGHLIGHTS.map((h) => (
                <div key={h.label} className="flagship-spec-card">
                  <span className="spec-icon">{h.icon}</span>
                  <div>
                    <small>{h.label}</small>
                    <strong>{h.val}</strong>
                    <p>{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flagship-actions">
              <Link href="/projects/sai-aashiyana" className="button gold">
                Explore Sai Aashiyana <span>↗</span>
              </Link>
              <a href="#enquire" className="button ghost-gold">
                Enquire for Floor Plans
              </a>
              <span className="sample-hint">
                <span className="check-dot">✓</span> Sample layout & site tours available
              </span>
            </div>
          </div>

          {/* Right: Interactive Architectural Visual Showcase */}
          <div className="flagship-visual">
            <div 
              className="flagship-hero-image"
              style={{ backgroundImage: `url(${assetUrl(PERSPECTIVES[activeTab].image)})` }}
            >
              {/* Perspective Selector Pills */}
              <div className="perspective-tabs" role="tablist" aria-label="Select Villa View">
                {PERSPECTIVES.map((item, idx) => (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={activeTab === idx}
                    className={`perspective-btn ${activeTab === idx ? "active" : ""}`}
                    onClick={() => setActiveTab(idx)}
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              {/* Floating Architectural Badge (Top) */}
              <div className="floating-stat-badge top-badge">
                <span className="stat-num">3 BHK</span>
                <span className="stat-text">Independent Luxury Villas</span>
              </div>

              {/* Caption Overlay (Bottom) */}
              <div className="flagship-image-footer">
                <p className="footer-caption">{PERSPECTIVES[activeTab].caption}</p>
                <span className="view-counter">0{activeTab + 1} / 0{PERSPECTIVES.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
