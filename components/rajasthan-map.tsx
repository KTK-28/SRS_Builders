"use client";

import { useState } from "react";
import Link from "next/link";
import { projects, Project, assetUrl } from "@/lib/site-data";
import { StatusTag } from "./status-tag";

type CityKey = "All" | "Jodhpur" | "Kuchaman" | "Ajmer";

interface CityMeta {
  key: "Jodhpur" | "Kuchaman" | "Ajmer";
  name: string;
  region: string;
  tagline: string;
  cx: number;
  cy: number;
  description: string;
}

// Exact coordinates calibrated to the official Rajasthan Mercator district map (790x713)
const CITIES: CityMeta[] = [
  {
    key: "Jodhpur",
    name: "Jodhpur",
    region: "Marwar Region",
    tagline: "The Core Hub of SRS Luxury Communities",
    cx: 329,
    cy: 379,
    description: "Home to our flagship villa project Sai Aashiyana in Shikargarh, alongside established residential landmarks.",
  },
  {
    key: "Kuchaman",
    name: "Kuchaman City",
    region: "Nagaur District",
    tagline: "Rooted Community Living",
    cx: 463,
    cy: 305,
    description: "Home to Sai Vaishali Nagar near Tehsil — thoughtfully planned 3 BHK villas in central Rajasthan.",
  },
  {
    key: "Ajmer",
    name: "Ajmer",
    region: "Central Rajasthan",
    tagline: "Well-Connected Apartment Living",
    cx: 479,
    cy: 391,
    description: "Home to Rangoli Aashiyana on Makadwali Road, offering 1, 2 & 3 BHK apartment residences in Ajmer.",
  },
];

export function RajasthanMapSection() {
  const [selectedCity, setSelectedCity] = useState<CityKey>("Jodhpur");
  const [hoveredCity, setHoveredCity] = useState<CityKey | null>(null);

  const displayedProjects: Project[] =
    selectedCity === "All"
      ? projects
      : projects.filter((p) => p.city === selectedCity);

  const activeMeta = CITIES.find((c) => c.key === selectedCity);

  return (
    <section className="presence-section" id="presence">
      <div className="presence-header">
        <p className="eyebrow">Footprint Across Rajasthan</p>
        <h2>Built with belonging in Rajasthan’s finest locales.</h2>
        <p className="presence-sub">
          Explore our completed communities, flagship ongoing villas, and future expansion addresses across Rajasthan.
        </p>

        {/* City Filter Pills */}
        <div className="city-filter-bar" role="tablist" aria-label="Select city">
          <button
            role="tab"
            aria-selected={selectedCity === "All"}
            className={`city-pill ${selectedCity === "All" ? "active" : ""}`}
            onClick={() => setSelectedCity("All")}
          >
            <span>All Rajasthan</span>
            <span className="pill-count">{projects.length}</span>
          </button>
          {CITIES.map((c) => {
            const count = projects.filter((p) => p.city === c.key).length;
            return (
              <button
                key={c.key}
                role="tab"
                aria-selected={selectedCity === c.key}
                className={`city-pill ${selectedCity === c.key ? "active" : ""}`}
                onClick={() => setSelectedCity(c.key)}
              >
                <span>{c.name}</span>
                <span className="pill-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="presence-grid">
        {/* Left Column: Interactive Authentic Rajasthan District Map */}
        <div className="map-panel">
          <div className="map-frame">
            <div className="map-compass" aria-hidden="true">
              <span className="compass-n">N</span>
              <div className="compass-diamond" />
            </div>

            <svg
              className="rajasthan-vector-svg"
              viewBox="0 0 790 713"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Official Map of Rajasthan displaying SRS Build Ventures projects"
            >
              <defs>
                {/* Glow and Drop Shadow filters */}
                <filter id="svg-glow" x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="map-shadow" x="-5%" y="-5%" width="110%" height="110%">
                  <feDropShadow dx="0" dy="16" stdDeviation="22" floodColor="#202523" floodOpacity="0.12" />
                </filter>
                <linearGradient id="corridor-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c9a96b" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#725947" stopOpacity="0.5" />
                </linearGradient>
                <pattern id="arch-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                  <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#725947" strokeWidth="0.5" strokeOpacity="0.1" />
                </pattern>
              </defs>

              {/* Background Architectural Coordinate Grid */}
              <rect x="15" y="15" width="760" height="683" fill="url(#arch-grid)" rx="16" />

              {/* Authentic Rajasthan Districts Map (Clean, high-fidelity Mercator projection) */}
              <image
                href={assetUrl("/rajasthan-districts.png")}
                x="0"
                y="0"
                width="790"
                height="713"
                preserveAspectRatio="xMidYMid meet"
                className="rajasthan-landmass"
                filter="url(#map-shadow)"
              />

              {/* SRS Development Corridor (Jodhpur <-> Ajmer <-> Kuchaman) */}
              <path
                className="corridor-path"
                d="M 329,379 Q 410,405 479,391 Q 482,345 463,305"
                fill="none"
                stroke="url(#corridor-gradient)"
                strokeWidth="2.4"
                strokeDasharray="6 6"
              />

              {/* Reference Landmark Cities (Subtle Context Markers) */}
              <g className="ref-marker" opacity="0.45">
                <circle cx="535" cy="345" r="3.5" fill="#725947" />
                <text x="544" y="349" fontSize="10" fontFamily="'DM Sans', sans-serif" fill="#725947" letterSpacing="0.08em" fontWeight="500">
                  JAIPUR
                </text>
              </g>
              <g className="ref-marker" opacity="0.45">
                <circle cx="375" cy="555" r="3.5" fill="#725947" />
                <text x="384" y="559" fontSize="10" fontFamily="'DM Sans', sans-serif" fill="#725947" letterSpacing="0.08em" fontWeight="500">
                  UDAIPUR
                </text>
              </g>

              {/* SRS Interactive Glowing City Pins */}
              {CITIES.map((c) => {
                const isSelected = selectedCity === c.key || selectedCity === "All";
                const isHovered = hoveredCity === c.key;
                const projectCount = projects.filter((p) => p.city === c.key).length;

                return (
                  <g
                    key={c.key}
                    className={`svg-pin-group ${selectedCity === c.key ? "active" : ""}`}
                    onClick={() => setSelectedCity(c.key)}
                    onMouseEnter={() => setHoveredCity(c.key)}
                    onMouseLeave={() => setHoveredCity(null)}
                    style={{ cursor: "pointer" }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${c.name} (${projectCount} projects)`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setSelectedCity(c.key);
                    }}
                  >
                    {/* Steady invisible hit target so hover never jitters */}
                    <circle cx={c.cx} cy={c.cy} r="18" fill="transparent" />

                    {/* Animated Radar Pulse Waves */}
                    {isSelected && (
                      <>
                        <circle
                          cx={c.cx}
                          cy={c.cy}
                          r="16"
                          className="pulse-wave wave-1"
                          fill="none"
                          stroke="#c9a96b"
                          strokeWidth="2"
                          pointerEvents="none"
                        />
                        <circle
                          cx={c.cx}
                          cy={c.cy}
                          r="30"
                          className="pulse-wave wave-2"
                          fill="none"
                          stroke="#725947"
                          strokeWidth="1.2"
                          pointerEvents="none"
                        />
                      </>
                    )}

                    {/* Outer Glowing Pin Circle */}
                    <circle
                      cx={c.cx}
                      cy={c.cy}
                      r={selectedCity === c.key ? 10 : 8}
                      fill={selectedCity === c.key ? "#c9a96b" : "#725947"}
                      stroke="#ffffff"
                      strokeWidth="2.8"
                      filter="url(#svg-glow)"
                      className="pin-core"
                    />

                    {/* Center Core Dot */}
                    <circle cx={c.cx} cy={c.cy} r={selectedCity === c.key ? 4 : 3} fill="#202523" pointerEvents="none" />

                    {/* City Callout Label */}
                    <g
                      transform={`translate(${c.cx}, ${c.cy - 18})`}
                      className={`pin-label ${selectedCity === c.key || isHovered ? "highlighted" : ""}`}
                    >
                      <rect
                        x="-52"
                        y="-24"
                        width="104"
                        height="22"
                        rx="11"
                        fill="#202523"
                        stroke={selectedCity === c.key ? "#c9a96b" : "#cfc6b7"}
                        strokeWidth="1.2"
                        filter="url(#svg-glow)"
                      />
                      <text
                        x="0"
                        y="-9"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="10"
                        fontWeight="600"
                        fontFamily="'DM Sans', sans-serif"
                        letterSpacing="0.04em"
                      >
                        {c.name.toUpperCase()} · {projectCount}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>

            {/* Bottom Map Legend */}
            <div className="map-legend">
              <div className="legend-item">
                <span className="legend-beacon" />
                <span>SRS Project Hubs</span>
              </div>
              <div className="legend-item">
                <span className="legend-corridor" />
                <span>Expansion Axis</span>
              </div>
              <div className="legend-hint">Click any pin or pill to view addresses</div>
            </div>
          </div>
        </div>

        {/* Right Column: Rich Project Showcase Cards */}
        <div className="cards-panel">
          {activeMeta && selectedCity !== "All" && (
            <div className="region-meta-banner">
              <div>
                <span className="region-eyebrow">{activeMeta.region}</span>
                <h3>{activeMeta.name}</h3>
                <p className="region-tagline">{activeMeta.tagline}</p>
              </div>
              <p className="region-desc">{activeMeta.description}</p>
            </div>
          )}

          {selectedCity === "All" && (
            <div className="region-meta-banner">
              <div>
                <span className="region-eyebrow">Rajasthan Portfolio</span>
                <h3>All Locations</h3>
                <p className="region-tagline">Communities shaped with purpose</p>
              </div>
              <p className="region-desc">
                From luxury villa & apartment enclaves in Jodhpur to 3 BHK villas in Kuchaman and apartment residences in Ajmer.
              </p>
            </div>
          )}

          <div className="projects-collection" role="region" aria-live="polite">
            {displayedProjects.map((project, idx) => (
              <article key={project.slug} className="regional-card">
                <div
                  className="regional-card-img"
                  style={{ backgroundImage: `url(${project.image})` }}
                >
                  <StatusTag status={project.status} />
                  <span className="card-counter">0{idx + 1}</span>
                </div>

                <div className="regional-card-body">
                  <div className="card-top-info">
                    <span className="city-tag">{project.city}</span>
                    <span className="config-tag">{project.configuration}</span>
                  </div>

                  <h4>{project.name}</h4>
                  <p className="project-loc">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    {project.location}
                  </p>

                  <p className="project-tagline">{project.tagline}</p>
                  <p className="project-desc">{project.description}</p>

                  <div className="card-actions">
                    <Link href={`/projects/${project.slug}`} className="button-link">
                      View Project Details <span>→</span>
                    </Link>
                    <a href="#enquire" className="enquire-quick">
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
