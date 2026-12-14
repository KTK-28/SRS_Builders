import Image from "next/image";
import Link from "next/link";
import { projects, assetUrl } from "@/lib/site-data";

function SrsVectorLogo() {
  return (
    <svg
      viewBox="0 0 220 205"
      className="srs-vector-logo"
      role="img"
      aria-label="SRS Build Ventures LLP"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Multi-stop Brushed Gold Metal Shine */}
        <linearGradient id="srs-gold-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5e3703" />
          <stop offset="24%" stopColor="#9e6208" />
          <stop offset="46%" stopColor="#e8ae2b" />
          <stop offset="58%" stopColor="#fff1a8" />
          <stop offset="72%" stopColor="#d19015" />
          <stop offset="100%" stopColor="#633a03" />
        </linearGradient>

        {/* Bright Vertical Gold Rim / Highlight */}
        <linearGradient id="srs-gold-rim" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff4b8" />
          <stop offset="35%" stopColor="#ebaf2c" />
          <stop offset="75%" stopColor="#b3750c" />
          <stop offset="100%" stopColor="#693e03" />
        </linearGradient>

        {/* Deep Burnished Gold Shadow Face */}
        <linearGradient id="srs-gold-deep" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3d2102" />
          <stop offset="45%" stopColor="#854e05" />
          <stop offset="80%" stopColor="#c78714" />
          <stop offset="100%" stopColor="#4f2d02" />
        </linearGradient>

        {/* Metallic Silver / Chrome-Grey Shine */}
        <linearGradient id="srs-silver-chrome" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3e454d" />
          <stop offset="28%" stopColor="#87919c" />
          <stop offset="48%" stopColor="#e2e7ec" />
          <stop offset="56%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#b0b8c0" />
          <stop offset="100%" stopColor="#485058" />
        </linearGradient>

        {/* Silver-White Letter Metallic Fill */}
        <linearGradient id="srs-letter-silver" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#e8edf2" />
          <stop offset="100%" stopColor="#b6bfc9" />
        </linearGradient>

        {/* Gold Center Letter Metallic Fill */}
        <linearGradient id="srs-letter-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5d167" />
          <stop offset="45%" stopColor="#d4961c" />
          <stop offset="100%" stopColor="#946108" />
        </linearGradient>

        {/* Dark Gunmetal / Chrome Roof Bevel */}
        <linearGradient id="srs-roof-dark" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1b2024" />
          <stop offset="48%" stopColor="#3a434a" />
          <stop offset="100%" stopColor="#181c20" />
        </linearGradient>

        <linearGradient id="srs-roof-silver" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9aa3ad" />
          <stop offset="45%" stopColor="#f5f8fa" />
          <stop offset="70%" stopColor="#adb5bd" />
          <stop offset="100%" stopColor="#3c434a" />
        </linearGradient>

        <filter id="srs-logo-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="3" stdDeviation="3.2" floodColor="#181c1a" floodOpacity="0.28" />
        </filter>
      </defs>

      {/* Architectural Metallic Skyscraper Cluster */}
      <g filter="url(#srs-logo-shadow)">
        {/* Left Tall Gold Tower (slants UP toward center-right peak) */}
        <polygon points="72,30 101,15 101,106 72,106" fill="url(#srs-gold-sheen)" />
        {/* Bright extruded gold right edge of Tall Gold Tower */}
        <polygon points="96,18 101,15 101,106 96,106" fill="url(#srs-gold-rim)" />
        {/* Deep dark gold left-side recessed strip */}
        <polygon points="101,15 106,19 106,105 101,106" fill="#2e1a03" />

        {/* Left-Front Gold Stepped Frame + Inner Silver Tower */}
        <polygon points="55,60 72,51 89,61 89,106 55,112" fill="url(#srs-gold-deep)" />
        <polygon points="55,60 61,57 61,111 55,112" fill="url(#srs-gold-rim)" />
        <polygon points="55,60 72,51 74,54 58,62" fill="#ffe999" />
        {/* Inner Silver-Grey Metallic Tower */}
        <polygon points="69,70 84,61 84,108 69,110" fill="url(#srs-silver-chrome)" />
        <polygon points="82,62 85,61 85,108 82,108" fill="#ffffff" opacity="0.7" />

        {/* Center Tallest Silver / Chrome-Grey Tower (slants DOWN from left to right) */}
        <polygon points="106,16 135,30 135,104 106,104" fill="url(#srs-silver-chrome)" />
        {/* Gunmetal left bevel strip */}
        <polygon points="106,16 111,18 111,104 106,104" fill="#2c3238" />
        {/* Crisp bright chrome top & right rim */}
        <polyline points="109,17 135,30 135,88" fill="none" stroke="#ffffff" strokeWidth="1.8" opacity="0.9" />
        {/* Crisp 4-Point Specular Star Glint at Top-Right */}
        <path
          d="M 124,20 L 125.6,24.4 L 130,26 L 125.6,27.6 L 124,32 L 122.4,27.6 L 118,26 L 122.4,24.4 Z"
          fill="#ffffff"
        />

        {/* Right Gold Stepped Towers */}
        {/* Back taller right-side gold tower */}
        <polygon points="140,48 159,36 168,42 168,112 140,104" fill="url(#srs-gold-deep)" />
        <polygon points="158,37 168,42 168,112 158,108" fill="url(#srs-gold-sheen)" />
        <polyline points="140,48 159,36 168,42" fill="none" stroke="#ffe999" strokeWidth="1.5" />
        {/* Front-inner smaller gold wing */}
        <polygon points="136,56 151,64 151,106 136,104" fill="url(#srs-gold-sheen)" />
        <polygon points="136,56 140,58 140,104 136,104" fill="url(#srs-gold-rim)" />
        {/* Subtle Gold Glint on Right Tower */}
        <path
          d="M 166,94 L 167,97 L 170,98 L 167,99 L 166,102 L 165,99 L 162,98 L 165,97 Z"
          fill="#fff6c4"
        />
      </g>

      {/* Dual Interlocking Metallic Gable Roofs */}
      <g filter="url(#srs-logo-shadow)">
        {/* Main Right Gable Roof (Dark Gunmetal Upper Ridge + Gleaming Silver Lower Trim) */}
        <polygon points="79,122 133,73 190,122 183,122 133,80 86,122" fill="url(#srs-roof-dark)" />
        <polygon points="86,122 133,80 183,122 177,122 133,85 92,122" fill="url(#srs-roof-silver)" />
        <polygon points="92,122 133,85 177,122" fill="#e5e9ed" opacity="0.92" />
        {/* 4-Pane Burnished Gold Window under Main Gable */}
        <rect x="125" y="102" width="15" height="15" fill="url(#srs-gold-sheen)" stroke="#383e42" strokeWidth="0.9" />
        <line x1="132.5" y1="102" x2="132.5" y2="117" stroke="#2c3136" strokeWidth="1.3" />
        <line x1="125" y1="109.5" x2="140" y2="109.5" stroke="#2c3136" strokeWidth="1.3" />

        {/* Left Foreground Gable Roof */}
        <polygon points="35,122 76,87 113,122 106,122 76,94 42,122" fill="url(#srs-roof-dark)" />
        <polygon points="42,122 76,94 106,122 100,122 76,99 48,122" fill="url(#srs-roof-silver)" />
        {/* Inner Glowing Gold Triangle + 4-Pane Dark Window */}
        <polygon points="48,122 76,99 100,122" fill="url(#srs-gold-sheen)" />
        <rect x="71" y="110" width="9" height="9" fill="#231807" />
        <line x1="75.5" y1="110" x2="75.5" y2="119" stroke="#854e05" strokeWidth="0.8" />
        <line x1="71" y1="114.5" x2="80" y2="114.5" stroke="#854e05" strokeWidth="0.8" />
      </g>

      {/* Bold 3D Metallic Brand Initials: S R S */}
      <g fontFamily="'Arial Black', 'DM Sans', sans-serif" fontWeight="900" fontSize="42" textAnchor="middle">
        {/* Deep 3D black extruded shadow */}
        <g transform="translate(-2.5, 2.5)" fill="#101214" fontStyle="italic">
          <text x="51" y="165">S</text>
          <text x="112" y="165">R</text>
          <text x="172" y="165">S</text>
        </g>
        {/* Main metallic letters with crisp dark outline */}
        <g fontStyle="italic" stroke="#101214" strokeWidth="2.2" paintOrder="stroke fill">
          <text x="51" y="165" fill="url(#srs-letter-silver)">S</text>
          <text x="112" y="165" fill="url(#srs-letter-gold)">R</text>
          <text x="172" y="165" fill="url(#srs-letter-silver)">S</text>
        </g>
      </g>

      {/* Brand Wordmark */}
      <text
        x="110"
        y="194"
        textAnchor="middle"
        fontFamily="'Playfair Display', Georgia, serif"
        fontStyle="italic"
        fontWeight="600"
        fontSize="19.5"
        fill="#1a1e20"
        letterSpacing="0.4"
      >
        Build Ventures LLP
      </text>
    </svg>
  );
}

const DISCLAIMER_TEXT =
  "Note: All information, images & specifications on this website are indicative and subject to change.";

export function SiteFooter() {
  return (
    <footer className="srs-footer">
      {/* Continuous Website Disclaimer Marquee */}
      <div className="srs-disclaimer-marquee" role="note" aria-label="Website disclaimer">
        <div className="srs-disclaimer-track">
          {[0, 1, 2, 3].map((idx) => (
            <span key={idx} className="srs-disclaimer-item" aria-hidden={idx > 0}>
              <em>✦</em> {DISCLAIMER_TEXT}
            </span>
          ))}
        </div>
      </div>

      <div className="srs-footer-inner">
        <div className="srs-footer-columns">
          {/* Column 1: Company Info & Quick Links */}
          <div className="srs-footer-col">
            <span className="srs-footer-heading">SRS Build Ventures LLP</span>
            <p className="srs-footer-tagline">Thoughtfully built in Rajasthan.</p>
            <ul className="srs-footer-list">
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/blogs">Journal &amp; Blogs</Link>
              </li>
              <li>
                <Link href="/#projects">Featured Portfolio</Link>
              </li>
              <li>
                <Link href="/#presence">Rajasthan Presence (Jodhpur · Kuchaman · Ajmer)</Link>
              </li>
              <li>
                <Link href="/#enquire">Schedule a Site Visit / Enquire</Link>
              </li>
            </ul>
            <p className="srs-footer-fine">
              Contact details, project pricing, RERA and lender information are subject to verification and update.
            </p>
          </div>

          {/* Column 2: All Projects & RERA */}
          <div className="srs-footer-col">
            <span className="srs-footer-heading">Our Communities</span>
            <ul className="srs-footer-list">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/projects/${p.slug}`}>
                    <strong>{p.name}</strong>
                    <span>
                      {p.location}
                      {p.rera ? ` · RERA: ${p.rera}` : ""}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Top-Right Custom Vector Company Logo */}
        <Link href="/#top" className="srs-footer-logo-wrap" aria-label="SRS Build Ventures LLP Home">
          <SrsVectorLogo />
        </Link>
      </div>

      {/* Full-Width Blended Architectural Sketch Skyline */}
      <div className="srs-footer-skyline" aria-hidden="true">
        <Image
          src={assetUrl("/srs-footer-skyline.png")}
          width={1024}
          height={204}
          alt=""
          className="srs-skyline-img"
        />
      </div>
    </footer>
  );
}
