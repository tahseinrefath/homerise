"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDownRight, ChevronDown, ChevronUp } from "lucide-react";

const testimonials = [
  {
    quote:
      "Excellent coordination, skilled labor, and high safety standards. Our factory construction was a success thanks to them.",
    name: "Tariq Mahmood",
    role: "CEO of Gogonti",
    avatar: "/images/about-left.jpg",
  },
  {
    quote:
      "Professional, honest, and detail-oriented. Every step was clearly communicated, and the results exceeded our expectations.",
    name: "Masirul Brendon",
    role: "CEO of Gogonti",
    avatar: "/images/about-right.jpg",
  },
  {
    quote:
      "From the moment we arrived, every detail was flawless. The staff anticipated our every need.",
    name: "Fatema X Doe",
    role: "CEO of Gogonti",
    avatar: "/images/about-bottom.jpg",
  },
];

export default function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(1);

  const prev = () =>
    setActiveIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () =>
    setActiveIdx((i) => (i + 1) % testimonials.length);

  return (
    <section className="testimonials-section">
      <div className="container testimonials-grid">
        <div>
          <span className="eyebrow-line">Testimonials</span>
          <h2 className="section-title" style={{ marginBottom: 18 }}>
            What Our Customers Says
          </h2>
          <p style={{ color: "var(--text-muted)", marginBottom: 28 }}>
            Praesent non enim sed velit malesuada consectetur id a justo. Fusce
            quis eros sit amet enim eleifend dignissim. Sed auctor massa nec
            arcu posuere, id sodales metus interdum.
          </p>
          <Link href="/testimonials" className="btn-primary">
            ALL REVIEW
            <ArrowDownRight size={16} />
          </Link>

          <div className="slider-controls">
            <button
              type="button"
              className="slider-btn"
              aria-label="Previous testimonial"
              onClick={prev}
            >
              <ChevronUp size={18} />
            </button>
            <button
              type="button"
              className="slider-btn secondary"
              aria-label="Next testimonial"
              onClick={next}
            >
              <ChevronDown size={18} />
            </button>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {testimonials.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <article
                key={item.name}
                className="testimonial-card"
                onClick={() => setActiveIdx(idx)}
                style={{
                  cursor: "pointer",
                  borderColor: isActive ? "var(--orange)" : "var(--border-light)",
                  opacity: isActive ? 1 : 0.78,
                  transform: isActive ? "translateX(-8px)" : "none",
                  transition: "all 0.22s ease",
                }}
              >
                <p style={{ marginBottom: 16, color: "var(--text-main)" }}>
                  {item.quote}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <img
                    src={item.avatar}
                    alt={item.name}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      objectFit: "cover",
                    }}
                  />
                  <div>
                    <strong style={{ display: "block" }}>{item.name}</strong>
                    <span
                      style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}
                    >
                      {item.role}
                    </span>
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
