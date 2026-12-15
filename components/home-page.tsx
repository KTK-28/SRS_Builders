"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { blogs, projects, Status } from "@/lib/site-data";
import { RajasthanMapSection } from "./rajasthan-map";
import { AmenitiesMarquee } from "./amenities-marquee";
import { FlagshipSpotlight } from "./flagship-spotlight";
import { StatusTag } from "./status-tag";
import { SiteFooter } from "./site-footer";
import { EnquirySection } from "./enquiry-section";
import { JdaApprovedSeal } from "./jda-seal";

const slides = projects.slice(0, 3);
const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

function SectionHead({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function EmiCalculator() {
  const [amount, setAmount] = useState(6500000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const emi = useMemo(() => {
    const r = rate / 1200;
    const months = years * 12;
    return (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  }, [amount, rate, years]);

  return (
    <div className="calculator">
      <div className="calc-fields">
        <label>
          Loan amount <output>{formatINR(amount)}</output>
          <input
            aria-label="Loan amount"
            type="range"
            min="1000000"
            max="30000000"
            step="100000"
            value={amount}
            onChange={(e) => setAmount(+e.target.value)}
          />
        </label>
        <label>
          Interest rate <output>{rate}%</output>
          <input
            aria-label="Interest rate"
            type="range"
            min="6"
            max="15"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(+e.target.value)}
          />
        </label>
        <label>
          Loan tenure <output>{years} years</output>
          <input
            aria-label="Loan tenure"
            type="range"
            min="5"
            max="30"
            value={years}
            onChange={(e) => setYears(+e.target.value)}
          />
        </label>
      </div>
      <div className="emi-result">
        <span>Estimated monthly EMI</span>
        <strong>{formatINR(emi)}</strong>
        <small>Indicative estimate only. Interest rates and approvals are decided by your lender.</small>
      </div>
    </div>
  );
}

export function HomePage() {
  const [slide, setSlide] = useState(0);
  const [filter, setFilter] = useState<"All" | Status>("All");
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    if (heroPaused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => setSlide((s) => (s + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [heroPaused]);

  const visibleProjects = filter === "All" ? projects : projects.filter((p) => p.status === filter);

  return (
    <main>
      <header className="nav">
        <a href="#top" className="brand">
          SRS <span>Build Ventures</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#projects">Projects</a>
          <Link href="/about">About</Link>
          <a href="#presence">Locations</a>
          <Link href="/blogs">Blogs</Link>
        </nav>
        <a className="button small" href="#enquire">
          Enquire now
        </a>
      </header>

      {/* Hero Showcase Slider */}
      <section
        id="top"
        className="hero"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        onFocusCapture={() => setHeroPaused(true)}
        onBlurCapture={() => setHeroPaused(false)}
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(25,29,27,.73), rgba(25,29,27,.18)), url(${slides[slide].image})`,
        }}
      >
        <div className="hero-copy">
          <p className="eyebrow">SRS Build Ventures · Rajasthan</p>
          <h1>{slides[slide].name}</h1>
          <p>
            {slides[slide].configuration} · {slides[slide].location}
          </p>
          <Link className="button gold" href={`/projects/${slides[slide].slug}`}>
            Explore project <span>↗</span>
          </Link>
        </div>
        <div className="slider-controls">
          <span>
            0{slide + 1} / 0{slides.length}
          </span>
          <div>
            {slides.map((item, i) => (
              <button
                key={item.slug}
                aria-label={`Show ${item.name}`}
                className={i === slide ? "active" : ""}
                onClick={() => setSlide(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section id="about" className="leadership">
        <div className="portrait">
          <div className="portrait-ring">R</div>
        </div>
        <div>
          <SectionHead
            eyebrow="The people behind the places"
            title="Homes made with care, for lives well lived."
          />
          <p>
            At SRS Build Ventures, we believe a home is more than a structure. It is where routines become rituals,
            families grow and a neighbourhood begins to feel like your own.
          </p>
          <p>
            <strong>Mr. Rajesh Panwar</strong>
            <br />
            <span>Founder · SRS Build Ventures</span>
          </p>
          <div style={{ marginTop: "18px" }}>
            <Link href="/about" className="button">
              Read more about us →
            </Link>
          </div>
        </div>
      </section>

      {/* Dedicated Flagship Showcase: Sai Aashiyana */}
      <FlagshipSpotlight />

      {/* Projects Portfolio Section */}
      <section id="projects" className="projects">
        <SectionHead
          eyebrow="Our portfolio"
          title="Spaces with a sense of place."
          copy="Explore our completed communities, current work and the addresses yet to come."
        />

        {/* Filter Pills with status dots */}
        <div className="filters" role="group" aria-label="Filter projects">
          {(["All", "Ongoing", "Completed"] as const).map((item) => (
            <button
              key={item}
              className={filter === item ? "selected" : ""}
              onClick={() => setFilter(item)}
            >
              {item === "Ongoing" && <span className="status-dot dot-ongoing" aria-hidden="true" />}
              {item === "Completed" && <span className="status-dot dot-completed" aria-hidden="true" />}
              <span>{item}</span>
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.slug}>
              <div className="card-image" style={{ backgroundImage: `url(${project.image})` }}>
                <StatusTag status={project.status} />
              </div>
              <div>
                <p className="eyebrow">{project.city}</p>
                <h3>{project.name}</h3>
                <p>{project.configuration}</p>
                {(project.approval || project.rera) && (
                  <div className="project-card-reg">
                    {project.approval && <JdaApprovedSeal tone="light" compact />}
                    {project.rera && (
                      <span className="project-card-rera">RERA: {project.rera}</span>
                    )}
                  </div>
                )}
                <Link href={`/projects/${project.slug}`}>
                  View project <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Auto-scrolling Amenities Marquee */}
      <AmenitiesMarquee headingsOnly />

      {/* Finance / Loan Calculator */}
      <section className="finance">
        <SectionHead
          eyebrow="Plan with clarity"
          title="Make room for your next move."
          copy="Use our simple calculator to explore a possible monthly payment."
        />
        <EmiCalculator />
        <div className="lender-note">
          <strong>Home financing</strong>
          <p>
            We can share project documentation to support your home-loan enquiry. Lender availability, terms and approval
            are subject to each bank’s review; confirmed lender partners can be added here.
          </p>
        </div>
      </section>

      {/* Interactive Rajasthan Regional Map */}
      <RajasthanMapSection />

      {/* Journal Section */}
      <section id="journal" className="journal">
        <SectionHead eyebrow="The SRS journal" title="Notes on home and place." />
        <div className="blog-grid">
          {blogs.slice(0, 3).map((post, i) => (
            <article key={post.slug}>
              <span>0{i + 1}</span>
              <p className="eyebrow">
                {post.category} · {post.date}
              </p>
              <h3>{post.title}</h3>
              <Link href={`/blogs#${post.slug}`}>Read article →</Link>
            </article>
          ))}
        </div>
        <div style={{ marginTop: "28px" }}>
          <Link href="/blogs" className="button">
            View all blogs →
          </Link>
        </div>
      </section>

      {/* Lead Enquiry Form */}
      <EnquirySection />

      {/* Floating WhatsApp Action */}
      <a href="#enquire" className="whatsapp" aria-label="Contact us on WhatsApp">
        ◔<span>WhatsApp</span>
      </a>

      {/* Footer */}
      <SiteFooter />
    </main>
  );
}
