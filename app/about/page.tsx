import type { Metadata } from "next";
import Link from "next/link";
import "../subpages.css";
import { projects } from "@/lib/site-data";
import { SiteFooter } from "@/components/site-footer";
import { JdaApprovedSeal } from "@/components/jda-seal";

export const metadata: Metadata = {
  title: "About Us | SRS Build Ventures LLP",
  description:
    "Learn about SRS Build Ventures LLP, our founder Mr. Rajesh Panwar, architectural philosophy, RERA-registered residential enclaves, and developments across Jodhpur, Kuchaman, and Ajmer.",
};

const PILLARS = [
  {
    num: "01",
    title: "Thoughtful Site Planning",
    copy: "Wide paved 30 ft & 40 ft internal avenues, underground cabling, landscaped gardens, and balanced residential zoning.",
  },
  {
    num: "02",
    title: "Vastu & Natural Light",
    copy: "Purpose-designed East- and West-facing floor plans that respect sunlight, Agni Kon kitchen placement, and cross-ventilation.",
  },
  {
    num: "03",
    title: "RERA Clarity",
    copy: "Clear documentation and registered developments across Jodhpur, Kuchaman, and Ajmer so families buy with confidence.",
  },
  {
    num: "04",
    title: "Enduring Communities",
    copy: "Shared amenities for every generation—kids play areas, jogging tracks, elders seating, temples, and 24×7 gated safety.",
  },
];

export default function AboutPage() {
  return (
    <main className="subpage-shell">
      <header className="project-nav subpage-nav">
        <Link href="/" className="brand">
          SRS <span>Build Ventures</span>
        </Link>
        <nav className="subpage-links" aria-label="Primary navigation">
          <Link href="/#projects">Projects</Link>
          <Link href="/about" className="active">About</Link>
          <Link href="/#presence">Locations</Link>
          <Link href="/blogs">Blogs</Link>
          <Link href="/#enquire" className="subpage-cta-link">Enquire now</Link>
        </nav>
      </header>

      <section className="subpage-hero">
        <div className="subpage-container">
          <p className="eyebrow">About SRS Build Ventures LLP</p>
          <h1>Homes made with care, for lives well lived.</h1>
          <p className="subpage-lead">
            Across Jodhpur, Kuchaman, and Ajmer, SRS Build Ventures crafts residential villa enclaves and apartment communities shaped around light, privacy, and lasting neighborhood belonging.
          </p>
        </div>
      </section>

      {/* Founder & Philosophy */}
      <section className="leadership">
        <div className="portrait">
          <div className="portrait-ring">R</div>
        </div>
        <div>
          <p className="eyebrow">Leadership & Philosophy</p>
          <h2>The people behind the places.</h2>
          <p>
            At SRS Build Ventures, we believe a home is more than concrete and boundaries. It is where routines become
            rituals, multi-generational families grow together, and a neighborhood begins to feel unmistakably your own.
          </p>
          <p>
            Every parcel we plan—from flagship 25 × 50 luxury villas in Shikargarh to well-connected apartments on
            Makadwali Road and Nayapura Mandore—is guided by honest layouts, clear RERA compliance, and open green spaces.
          </p>
          <p>
            <strong>Mr. Rajesh Panwar</strong>
            <br />
            <span>Founder · SRS Build Ventures LLP</span>
          </p>
        </div>
      </section>

      {/* 4 Guiding Pillars */}
      <section className="about-pillars">
        <div className="subpage-container">
          <p className="eyebrow">Our Approach</p>
          <h2>Built on four quiet commitments.</h2>
          <div className="about-pillars-grid">
            {PILLARS.map((pillar) => (
              <article key={pillar.num} className="about-pillar-card">
                <span className="about-pillar-num">{pillar.num}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Directory Snapshot */}
      <section className="about-portfolio">
        <div className="subpage-container">
          <div className="about-portfolio-head">
            <div>
              <p className="eyebrow">Across Rajasthan</p>
              <h2>Our Communities & Registrations</h2>
            </div>
            <Link href="/#projects" className="button">
              Explore portfolio ↗
            </Link>
          </div>

          <div className="about-project-rows">
            {projects.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="about-project-row">
                <div>
                  <strong>{p.name}</strong>
                  <span>{p.configuration} · {p.location}</span>
                </div>
                <div className="about-row-meta">
                  {p.approval && <JdaApprovedSeal tone="light" compact />}
                  <span>{p.rera ? `RERA: ${p.rera}` : "Shikargarh Flagship"}</span>
                  <small>{p.status} →</small>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="project-cta">
        <h2>Let’s find the right address for your family.</h2>
        <Link href="/#enquire">Schedule a conversation →</Link>
      </section>

      <SiteFooter />
    </main>
  );
}
