import type { Metadata } from "next";
import Link from "next/link";
import "../subpages.css";
import { BlogsView } from "@/components/blogs-view";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Journal & Blogs | SRS Build Ventures LLP",
  description:
    "Practical guides on home buying, East- and West-facing 25×50 Vastu villa layouts, RERA clarity, and residential neighborhoods across Jodhpur, Kuchaman, and Ajmer.",
};

export default function BlogsPage() {
  return (
    <main className="subpage-shell">
      <header className="project-nav subpage-nav">
        <Link href="/" className="brand">
          SRS <span>Build Ventures</span>
        </Link>
        <nav className="subpage-links" aria-label="Primary navigation">
          <Link href="/#projects">Projects</Link>
          <Link href="/about">About</Link>
          <Link href="/#presence">Locations</Link>
          <Link href="/blogs" className="active">Blogs</Link>
          <Link href="/#enquire" className="subpage-cta-link">Enquire now</Link>
        </nav>
      </header>

      <section className="subpage-hero">
        <div className="subpage-container">
          <p className="eyebrow">The SRS Journal</p>
          <h1>Notes on home, architecture & place.</h1>
          <p className="subpage-lead">
            Practical guides for homebuyers exploring East- and West-facing villas, RERA clarity, and connected residential living across Jodhpur, Kuchaman, and Ajmer.
          </p>
        </div>
      </section>

      <BlogsView />

      <section className="project-cta">
        <h2>Have questions about a plot or villa floor plan?</h2>
        <Link href="/#enquire">Connect with SRS Build Ventures →</Link>
      </section>

      <SiteFooter />
    </main>
  );
}
