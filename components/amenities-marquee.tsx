"use client";

import { assetUrl } from "@/lib/site-data";

interface AmenityItem {
  num: string;
  title: string;
  line: string;
  copy: string;
  image: string;
}

const AMENITIES_LIST: AmenityItem[] = [
  {
    num: "01",
    title: "Jogging Track",
    line: "Take morning walks on landscaped tracks.",
    copy: "Dedicated, paved running and walking tracks built alongside lush greenery for your daily fitness routine.",
    image: "/amenities/jogging.jpg",
  },
  {
    num: "02",
    title: "Security 24×7",
    line: "With gated security, CCTV and round-the-clock safety.",
    copy: "24×7 guarded entrance, boom barrier checkpoints, and trained personnel for multi-tier family security.",
    image: "/amenities/security-24x7.jpg",
  },
  {
    num: "03",
    title: "Temple",
    line: "A temple within the township for daily peace.",
    copy: "A traditional hand-carved stone temple dedicated to daily worship, spiritual tranquility, and festive gatherings.",
    image: "/amenities/temple.jpg",
  },
  {
    num: "04",
    title: "Wi-Fi Zone",
    line: "And a Wi-Fi zone across community parks.",
    copy: "Seamless high-speed wireless connectivity throughout garden sit-outs and public gathering areas.",
    image: "/amenities/wifi-zone.jpg",
  },
  {
    num: "05",
    title: "Commercial Store",
    line: "Commercial shops right within the township.",
    copy: "Cafés, fresh markets, pharmacy and daily convenience stores just steps from your doorstep.",
    image: "/amenities/commercial-store.jpg",
  },
  {
    num: "06",
    title: "Elders Seating",
    line: "Elders can enjoy dedicated seating spaces.",
    copy: "Peaceful shaded benches and gathering spots designed for our seniors to relax and converse.",
    image: "/amenities/elders-seating.jpg",
  },
  {
    num: "07",
    title: "Ladies Corner",
    line: "Ladies have their own corner for socializing.",
    copy: "A welcoming, comfortable space tailored for ladies to meet, bond, and celebrate community moments.",
    image: "/amenities/ladies-corner.jpg",
  },
  {
    num: "08",
    title: "Lush Gardens",
    line: "Relax in the lush gardens.",
    copy: "Verdant green lawns, native flora, and water fountains creating a peaceful natural escape.",
    image: "/amenities/lush-gardens.jpg",
  },
  {
    num: "09",
    title: "CCTV Surveillance",
    line: "CCTV monitoring across every street and corner.",
    copy: "Comprehensive high-definition surveillance coverage throughout the township perimeter.",
    image: "/amenities/cctv-surveillance.jpg",
  },
  {
    num: "10",
    title: "Underground Cabling",
    line: "Underground cabling for uncluttered streetscapes.",
    copy: "Modern, safe underground electrical and utility conduit networks preserving open blue skies.",
    image: "/amenities/underground-cabling.jpg",
  },
  {
    num: "11",
    title: "Utility Infrastructure",
    line: "Underground cabling executed with precision.",
    copy: "Heavy-duty underground conduit trenches and cabling laid to high civil safety standards.",
    image: "/amenities/underground-work.jpg",
  },
  {
    num: "12",
    title: "Kids Play Area",
    line: "Kids have their play area.",
    copy: "Safe, open-air dedicated play zones for children with swings and recreational turf.",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=900&q=85",
  },
  {
    num: "13",
    title: "Swimming Pool",
    line: "Swim in the pool.",
    copy: "A pristine community swimming pool for fitness, leisure, and beating the summer heat.",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=900&q=85",
  },
];

export function AmenitiesMarquee({ headingsOnly = true }: { headingsOnly?: boolean }) {
  // Duplicate array for seamless infinite auto-scroll
  const marqueeItems = [...AMENITIES_LIST, ...AMENITIES_LIST];

  return (
    <section className="amenity-marquee-section" id="amenities">
      <div className="amenity-marquee-header">
        <p className="eyebrow">Township Lifestyle · SRS Group</p>
        <h2>
          Amenities Crafted for <em>Every Generation.</em>
        </h2>
      </div>

      <div className="marquee-wrapper" aria-label="Auto-scrolling community amenities">
        <div className="marquee-track">
          {marqueeItems.map((item, index) => (
            <article
              key={`${item.num}-${index}`}
              className={`marquee-card ${headingsOnly ? "headings-only" : ""}`}
              style={{ backgroundImage: `url(${assetUrl(item.image)})` }}
            >
              <div className="marquee-card-top">
                <span className="marquee-num">{item.num}</span>
                {!headingsOnly && <span className="marquee-tag">{item.title}</span>}
              </div>
              <div className="marquee-card-content">
                {headingsOnly ? (
                  <h3 className="marquee-card-heading">{item.title}</h3>
                ) : (
                  <>
                    <p className="marquee-highlight-line">“{item.line}”</p>
                    <p className="marquee-desc">{item.copy}</p>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
