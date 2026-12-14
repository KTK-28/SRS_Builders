import React from "react";

type SealProps = {
  tone?: "light" | "dark";
  compact?: boolean;
};

export function JdaSealEmblem({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="jda-seal-svg"
    >
      <defs>
        <linearGradient id="jda-gold-ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff1a8" />
          <stop offset="45%" stopColor="#d4a23f" />
          <stop offset="100%" stopColor="#8a5a0c" />
        </linearGradient>
      </defs>
      {/* Serrated / rosette outer approval stamp */}
      <circle cx="32" cy="32" r="29" fill="#1d3b2b" stroke="url(#jda-gold-ring)" strokeWidth="2.4" />
      <circle cx="32" cy="32" r="24" fill="none" stroke="url(#jda-gold-ring)" strokeWidth="1.1" strokeDasharray="3 2.5" />
      <circle cx="32" cy="32" r="18" fill="#152b1f" stroke="url(#jda-gold-ring)" strokeWidth="1" />
      {/* Verified Check Emblem */}
      <path
        d="M23.5 32.5L29.5 38.5L41.5 25.5"
        stroke="#fce7b0"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function JdaApprovedSeal({ tone = "light", compact = false }: SealProps) {
  return (
    <span
      className={`jda-seal-badge ${tone === "dark" ? "is-dark" : "is-light"} ${compact ? "is-compact" : ""}`}
      title="Approved by Jodhpur Development Authority (JDA)"
    >
      <JdaSealEmblem size={compact ? 20 : 28} />
      <span className="jda-seal-copy">
        <strong>JDA Approved</strong>
        {!compact && <small>Jodhpur Development Authority</small>}
      </span>
    </span>
  );
}
