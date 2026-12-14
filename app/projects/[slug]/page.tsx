import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import "../../subpages.css";
import { projects } from "@/lib/site-data";
import { MasterPlanExplorer } from "@/components/master-plan-explorer";
import { VillaFloorPlanExplorer } from "@/components/villa-floor-plan-explorer";
import { AmenitiesMarquee } from "@/components/amenities-marquee";
import { SiteFooter } from "@/components/site-footer";
import { JdaApprovedSeal } from "@/components/jda-seal";
import { SaiAashiyanaGallery } from "@/components/sai-aashiyana-gallery";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

const SAI_AASHIYANA_DISTANCES = [
  { landmark: "Vidhyaashram School", distance: "1 km", kind: "Education" },
  { landmark: "Shikargarh Mini Market", distance: "2 km", kind: "Daily Essentials" },
  { landmark: "Jodhpur Airport", distance: "7 km", kind: "Air Transit" },
  { landmark: "Ratanada Circle", distance: "7.5 km", kind: "City Hub" },
  { landmark: "Bus Stand", distance: "8 km", kind: "Road Transit" },
  { landmark: "Railway Station", distance: "11 km", kind: "Rail Transit" },
];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return { title: "Project Not Found | SRS Build Ventures LLP" };
  }
  return {
    title: `${project.name} · ${project.city} | SRS Build Ventures LLP`,
    description: `${project.configuration} at ${project.location}. ${project.description}${project.rera ? ` RERA: ${project.rera}.` : ""}`,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const isSaiAashiyana = slug === "sai-aashiyana";

  return (
    <main className="project-page">
      <header className="project-nav subpage-nav">
        <Link href="/" className="brand">
          SRS <span>Build Ventures</span>
        </Link>
        <nav className="subpage-links" aria-label="Primary navigation">
          <Link href="/#projects" className="active">Projects</Link>
          <Link href="/about">About</Link>
          <Link href="/#presence">Locations</Link>
          <Link href="/blogs">Blogs</Link>
          <Link href="/#enquire" className="subpage-cta-link">Enquire now</Link>
        </nav>
      </header>

      <section
        className="project-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(32,37,35,.76), rgba(32,37,35,.18)), url(${project.image})`,
        }}
      >
        <div>
          <p className="eyebrow">{project.city} · Rajasthan</p>
          <h1>{project.name}</h1>
          <p>{project.tagline}</p>
          {isSaiAashiyana && (
            <div style={{ marginTop: "20px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href="#master-plan" className="button gold small">
                Explore Master Plan & Plots ↓
              </a>
              <Link href="/#enquire" className="button small">
                Enquire Now
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="project-detail">
        <div>
          <p className="eyebrow">A considered address</p>
          <h2>{project.configuration}</h2>
          <p>{project.description}</p>
        </div>
        <aside>
          <span>Location</span>
          <strong>{project.location}</strong>
          <span>RERA Reg. No.</span>
          <strong>{project.rera || "Details coming soon"}</strong>
          {project.approval && (
            <>
              <span>Authority Approval</span>
              <div className="project-approval-seal">
                <JdaApprovedSeal tone="light" />
              </div>
            </>
          )}
          <span>Price</span>
          <strong>On request</strong>
        </aside>
      </section>

      {/* Flagship Gallery, Interactive Master Plan & Villa Floor Plans for Sai Aashiyana */}
      {isSaiAashiyana && (
        <>
          <SaiAashiyanaGallery />
          <MasterPlanExplorer />
          <VillaFloorPlanExplorer />
          <AmenitiesMarquee headingsOnly />

          <section className="sa-distance-section" id="connectivity" aria-label="Connectivity and distances">
            <div className="sa-distance-inner">
              <div className="sa-distance-head">
                <p className="eyebrow">Connected Living · Shikargarh, Jodhpur</p>
                <h2>Distance From Key Landmarks</h2>
                <p>
                  Everyday essentials, leading schools, and major Jodhpur transit hubs are a short, smooth drive from Sai Aashiyana.
                </p>
              </div>

              <div className="sa-distance-grid">
                {SAI_AASHIYANA_DISTANCES.map((item) => (
                  <article key={item.landmark} className="sa-distance-card">
                    <div className="sa-distance-top">
                      <span className="sa-distance-kind">{item.kind}</span>
                      <strong className="sa-distance-km">{item.distance}</strong>
                    </div>
                    <h3>{item.landmark}</h3>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <section className="amenity-grid">
        {["Thoughtful planning", "Quality specifications", "Lifestyle amenities", "Easy connectivity"].map((item) => (
          <article key={item}>
            <span>✦</span>
            <h3>{item}</h3>
            <p>Explore complete project information and availability with our sales team.</p>
          </article>
        ))}
      </section>

      <section className="project-cta">
        <h2>Find your place here.</h2>
        <Link href="/#enquire">Enquire about this project</Link>
      </section>

      {isSaiAashiyana && (
        <section className="sa-closing-statement" aria-label="Sai Aashiyana closing statement">
          <div className="sa-closing-inner">
            <span className="sa-closing-kicker">Sai Aashiyana · Shikargarh, Jodhpur</span>
            <h2>
              “This villa is not just a home, it’s your story, your pride, your statement.”
            </h2>
          </div>
        </section>
      )}

      <SiteFooter />
    </main>
  );
}
