"use client";

import Image from "next/image";
import { useState } from "react";
import { assetUrl } from "@/lib/site-data";

type GalleryItem = {
  src: string;
  title: string;
  tag: string;
  caption: string;
};

const SAI_AASHIYANA_GALLERY: GalleryItem[] = [
  {
    src: "/sai-aashiyana/main-gate-arcade.jpg",
    title: "Grand Entrance Gate & Commercial Arcade",
    tag: "Entry & Shops",
    caption:
      "The signature Sai Aashiyana arched entry gateway with dedicated security cabin and 4 frontage commercial shops.",
  },
  {
    src: "/sai-aashiyana/villa-facade-twin.jpg",
    title: "3 BHK Duplex Villa Elevation",
    tag: "Villa Façade",
    caption:
      "Contemporary stone-clad duplex villa elevations featuring private balconies, gated parking bays, and landscaped front planters.",
  },
  {
    src: "/sai-aashiyana/paver-boulevard-40ft.jpg",
    title: "40' Wide Paver Block Avenue",
    tag: "Internal Roads",
    caption:
      "Spacious 40 ft interlocking paver block spine road flanked by symmetrical rows of East- and West-facing luxury villas.",
  },
  {
    src: "/sai-aashiyana/central-garden-evening.jpg",
    title: "Evening Boulevard & Central Island Garden",
    tag: "Dusk Perspective",
    caption:
      "Palm-lined central landscaped median illuminating the central boulevard between residential rows at dusk.",
  },
  {
    src: "/sai-aashiyana/garden-walkway-morning.jpg",
    title: "Morning Sun Along Palm-Lined Walkway",
    tag: "Green Corridor",
    caption:
      "Golden morning sunlight filtering across trimmed green hedges, pedestrian pathways, and villa frontages.",
  },
  {
    src: "/sai-aashiyana/lush-community-park.jpg",
    title: "North Community Park & Jogging Track",
    tag: "Township Park",
    caption:
      "Expansive manicured lawn with curved perimeter walking tracks, ornamental palms, and children's open play greens.",
  },
  {
    src: "/sai-aashiyana/pergola-aerial-garden.jpg",
    title: "Aerial View · Pergola & Central Median",
    tag: "Aerial Township",
    caption:
      "Bird's-eye architectural perspective of the shaded pergola pavilion anchored inside the central island garden between the 30' and 40' roads.",
  },
];

export function SaiAashiyanaGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SAI_AASHIYANA_GALLERY[activeIndex];

  const prev = () =>
    setActiveIndex((i) => (i - 1 + SAI_AASHIYANA_GALLERY.length) % SAI_AASHIYANA_GALLERY.length);
  const next = () =>
    setActiveIndex((i) => (i + 1) % SAI_AASHIYANA_GALLERY.length);

  return (
    <section className="sa-gallery-section" id="gallery" aria-label="Sai Aashiyana visual gallery">
      <div className="sa-gallery-inner">
        <div className="sa-gallery-head">
          <div>
            <p className="eyebrow">Architectural Walkthrough · Sai Aashiyana</p>
            <h2>Spaces crafted for everyday belonging.</h2>
          </div>
          <div className="sa-gallery-controls">
            <span className="sa-gallery-counter">
              {String(activeIndex + 1).padStart(2, "0")} / {String(SAI_AASHIYANA_GALLERY.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="sa-nav-btn"
              onClick={prev}
              aria-label="Previous render"
            >
              ←
            </button>
            <button
              type="button"
              className="sa-nav-btn"
              onClick={next}
              aria-label="Next render"
            >
              →
            </button>
          </div>
        </div>

        {/* Main Featured Stage */}
        <div className="sa-gallery-stage">
          <div className="sa-gallery-media">
            <Image
              src={assetUrl(current.src)}
              alt={current.title}
              fill
              sizes="(max-width: 760px) 100vw, 1180px"
              priority={activeIndex === 0}
              className="sa-gallery-img"
            />
            <span className="sa-gallery-tag">{current.tag}</span>
          </div>

          <div className="sa-gallery-caption-bar">
            <h3>{current.title}</h3>
            <p>{current.caption}</p>
          </div>
        </div>

        {/* Thumbnail Strip */}
        <div className="sa-gallery-thumbs" role="tablist" aria-label="Select gallery view">
          {SAI_AASHIYANA_GALLERY.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`sa-thumb-btn ${isSelected ? "active" : ""}`}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="sa-thumb-frame">
                  <Image
                    src={assetUrl(item.src)}
                    alt={item.title}
                    fill
                    sizes="180px"
                    className="sa-thumb-img"
                  />
                </span>
                <span className="sa-thumb-label">{item.tag}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
