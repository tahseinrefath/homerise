"use client";

import { useState } from "react";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { ArrowDownRight, MessageSquare, User } from "lucide-react";

const allPosts = [
  {
    title: "Sustainable Building Practices for Modern Projects",
    image: "/images/hero-construction.jpg",
  },
  {
    title: "The Role of Architects in Building Design",
    image: "/images/about-right.jpg",
  },
  {
    title: "Best Materials for Long-Lasting Structures",
    image: "/images/about-left.jpg",
  },
  {
    title: "Latest Technologies Revolutionizing Construction",
    image: "/images/about-top.jpg",
  },
  {
    title: "From Blueprint to Reality A Builder's Journey",
    image: "/images/about-bottom.jpg",
  },
  {
    title: "Green Construction Eco-Friendly Building Tips",
    image: "/images/hero-construction.jpg",
  },
  {
    title: "What to Expect During the Construction Phase",
    image: "/images/about-right.jpg",
  },
  {
    title: "Understanding the Construction Bidding Process",
    image: "/images/about-left.jpg",
  },
  {
    title: "Why Foundation Work is the Key to Strong Structures",
    image: "/images/about-top.jpg",
  },
];

export default function BlogGridPage() {
  const [page, setPage] = useState(1);

  return (
    <>
      <PageBanner title="Blog Post" breadcrumb="Blog Post" />
      <section className="section-white">
        <div className="container">
          <div className="blog-grid">
            {allPosts.map((post) => (
              <article key={post.title} className="blog-card">
                <div className="blog-thumb">
                  <img src={post.image} alt={post.title} />
                  <div className="blog-date-badge">
                    <div>28</div>
                    <div>June</div>
                  </div>
                </div>
                <div className="blog-body">
                  <h3 style={{ fontSize: "1.15rem", marginBottom: 14 }}>
                    {post.title}
                  </h3>
                  <Link
                    href="/services/details"
                    style={{
                      color: "var(--orange)",
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    READ MORE <ArrowDownRight size={14} />
                  </Link>
                  <div className="blog-meta">
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                      <User size={14} color="#ff5a1f" /> By John Doe
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                      <MessageSquare size={14} color="#ff5a1f" /> Comments (04)
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="pagination-bar">
            <button
              type="button"
              className="page-btn"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Prev
            </button>
            {[1, 2, 3].map((num) => (
              <button
                key={num}
                type="button"
                className={`page-btn ${page === num ? "active" : ""}`}
                onClick={() => setPage(num)}
              >
                0{num}
              </button>
            ))}
            <span style={{ padding: "0 6px" }}>...</span>
            <button
              type="button"
              className={`page-btn ${page === 10 ? "active" : ""}`}
              onClick={() => setPage(10)}
            >
              10
            </button>
            <button
              type="button"
              className="page-btn"
              onClick={() => setPage((p) => (p < 3 ? p + 1 : 1))}
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
