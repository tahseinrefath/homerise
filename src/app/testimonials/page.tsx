"use client";

import { useState } from "react";
import PageBanner from "@/components/PageBanner";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const reviews = [
  {
    name: "Marvin McKinney",
    role: "Lead Developer",
    quote:
      "Luctus dignissim ornare suscipit penatibus suspendisse facily placera eleifend duise quam enimes egeter platea consectetuer malesuada an hack blandit proin suscipit porta.",
    avatar: "/images/about-right.jpg",
  },
  {
    name: "Tariq Mahmood",
    role: "CEO of Gogonti",
    quote:
      "Excellent coordination, skilled labor, and high safety standards. Our factory construction was delivered ahead of schedule with complete transparency.",
    avatar: "/images/about-left.jpg",
  },
  {
    name: "Fatema X Doe",
    role: "Operations Director",
    quote:
      "From the architectural blueprint phase to final handover, every detail was handled with care and precision.",
    avatar: "/images/about-bottom.jpg",
  },
];

const partners = ["BUILDCO", "ACS GROUP", "Mareks", "CONSTRUCTOR"];

export default function TestimonialsPage() {
  const [index, setIndex] = useState(0);
  const current = reviews[index];

  return (
    <>
      <PageBanner title="Testimonials" breadcrumb="Testimonials" />
      <section className="section-white">
        <div className="container">
          <div className="testimonials-grid">
            <div>
              <span className="eyebrow-line">CUSTOMER REVIEWS</span>
              <h2 className="section-title" style={{ marginBottom: 18 }}>
                What Our Clients Say
              </h2>
              <div style={{ display: "flex", gap: 6, marginBottom: 18 }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill="#ffb400" color="#ffb400" />
                ))}
              </div>
              <p
                style={{
                  fontStyle: "italic",
                  fontSize: "1.06rem",
                  color: "var(--text-muted)",
                  marginBottom: 22,
                }}
              >
                {current.quote}
              </p>
              <strong style={{ display: "block", fontSize: "1.1rem" }}>
                {current.name}
              </strong>
              <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                {current.role}
              </span>

              <div className="slider-controls">
                <button
                  type="button"
                  className="slider-btn"
                  aria-label="Previous review"
                  onClick={() =>
                    setIndex((i) => (i - 1 + reviews.length) % reviews.length)
                  }
                >
                  <ArrowLeft size={17} />
                </button>
                <button
                  type="button"
                  className="slider-btn secondary"
                  aria-label="Next review"
                  onClick={() => setIndex((i) => (i + 1) % reviews.length)}
                >
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 20,
                flexWrap: "wrap",
              }}
            >
              {reviews.map((rev, i) => (
                <button
                  key={rev.name}
                  type="button"
                  onClick={() => setIndex(i)}
                  style={{
                    width: i === index ? 150 : 110,
                    height: i === index ? 150 : 110,
                    borderRadius: "50%",
                    overflow: "hidden",
                    border:
                      i === index
                        ? "4px solid var(--orange)"
                        : "3px solid var(--border-light)",
                    transition: "all 0.25s ease",
                  }}
                >
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="partners-strip">
            {partners.map((p) => (
              <div key={p} className="partner-box">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
