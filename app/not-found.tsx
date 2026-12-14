import Link from "next/link";
import "./subpages.css";
import { SiteFooter } from "@/components/site-footer";

export default function NotFound() {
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
          <Link href="/blogs">Blogs</Link>
          <Link href="/#enquire" className="subpage-cta-link">Enquire now</Link>
        </nav>
      </header>

      <section className="not-found" style={{ minHeight: "55vh" }}>
        <h1>That address is not on our map.</h1>
        <p style={{ color: "var(--muted)", marginBottom: "22px" }}>
          The page you requested could not be found. Return to our homepage to explore SRS Build Ventures communities.
        </p>
        <Link href="/">Return home →</Link>
      </section>

      <SiteFooter />
    </main>
  );
}
