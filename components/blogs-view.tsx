"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { blogs, BlogPost } from "@/lib/site-data";

const CATEGORIES: Array<"All" | BlogPost["category"]> = [
  "All",
  "Home buying",
  "Living well",
  "Insights",
  "Architecture",
];

export function BlogsView() {
  const [activeCategory, setActiveCategory] = useState<"All" | BlogPost["category"]>("All");
  const [expandedSlug, setExpandedSlug] = useState<string>(blogs[0].slug);

  useEffect(() => {
    const syncHash = () => {
      const hashSlug = window.location.hash.replace(/^#/, "");
      if (!hashSlug) return;
      const matched = blogs.find((post) => post.slug === hashSlug);
      if (matched) {
        setActiveCategory("All");
        setExpandedSlug(matched.slug);
      }
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const visiblePosts =
    activeCategory === "All"
      ? blogs
      : blogs.filter((post) => post.category === activeCategory);

  const handleCategoryChange = (category: "All" | BlogPost["category"]) => {
    setActiveCategory(category);
    const nextPosts =
      category === "All" ? blogs : blogs.filter((post) => post.category === category);
    if (!nextPosts.some((post) => post.slug === expandedSlug)) {
      setExpandedSlug(nextPosts[0]?.slug ?? "");
    }
  };

  return (
    <section className="subpage-content">
      <div className="subpage-container">
        {/* Category Filters & Article Count */}
        <div className="blogs-toolbar">
          <div className="filters" role="group" aria-label="Filter journal articles">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={activeCategory === category ? "selected" : ""}
                onClick={() => handleCategoryChange(category)}
              >
                <span>{category}</span>
              </button>
            ))}
          </div>
          <p className="blogs-count">
            Showing {visiblePosts.length} of {blogs.length} articles
          </p>
        </div>

        {/* Articles Stack */}
        <div className="blogs-list">
          {visiblePosts.map((post) => {
            const isOpen = expandedSlug === post.slug;
            const globalIndex = blogs.findIndex((b) => b.slug === post.slug);
            return (
              <article
                key={post.slug}
                id={post.slug}
                className={`blog-feature-card ${isOpen ? "is-open" : ""}`}
              >
                <div
                  className="blog-feature-media"
                  style={{ backgroundImage: `url(${post.image})` }}
                >
                  <span className="blog-num-badge">
                    {String(globalIndex + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="blog-feature-body">
                  <div className="blog-meta-row">
                    <span className="eyebrow">{post.category}</span>
                    <span className="blog-meta-sep">·</span>
                    <span className="blog-meta-time">{post.date} · {post.readTime}</span>
                  </div>

                  <h2>{post.title}</h2>
                  <p className="blog-excerpt">{post.excerpt}</p>

                  {isOpen && (
                    <div className="blog-full-copy">
                      <ul className="blog-highlights">
                        {post.highlights.map((item) => (
                          <li key={item}>
                            <span>✦</span> {item}
                          </li>
                        ))}
                      </ul>
                      {post.body.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>
                  )}

                  <div className="blog-card-actions">
                    <button
                      type="button"
                      className="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpandedSlug(isOpen ? "" : post.slug)}
                    >
                      {isOpen ? "Show summary ↑" : "Read full article →"}
                    </button>
                    <Link href="/#enquire" className="blog-enquire-link">
                      Speak with our team →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
