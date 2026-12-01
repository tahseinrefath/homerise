"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDownRight, Check, Play, X } from "lucide-react";

const highlights = [
  "Project Management",
  "25 Years Experience",
  "We provide 24/7 Service",
  "Greate Technology",
];

export default function AboutCompanySection() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="about-company-section">
      <div className="container about-company-grid">
        {/* Left Angled Two-Photo Collage */}
        <div className="angled-collage">
          <div className="angled-photo">
            <img
              src="/images/about-left.jpg"
              alt="Construction workers hoisting materials on site"
            />
          </div>
          <div className="angled-photo offset-down">
            <img
              src="/images/about-right.jpg"
              alt="Site engineer in safety vest and hard hat"
            />
          </div>
        </div>

        {/* Right Content */}
        <div>
          <span className="eyebrow-line">About Company</span>
          <h2 className="about-company-heading">
            Meet the Team That Builds Your Dreams
          </h2>
          <p className="about-company-text">
            Our skilled architects, engineers, and project managers work with
            passion and precision to bring your vision to life — ensuring
            quality, safety, and excellence in every structure we build.
          </p>

          <div className="about-checklist-row">
            <ul className="orange-dot-list">
              {highlights.map((item) => (
                <li key={item}>
                  <span className="orange-dot-badge">
                    <Check size={11} strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="mini-video-box"
              aria-label="Play company video"
              onClick={() => setVideoOpen(true)}
            >
              <img
                src="/images/hero-construction.jpg"
                alt="Construction site preview"
              />
              <span className="mini-video-play">
                <span className="mini-play-circle">
                  <Play size={14} fill="#ffffff" strokeWidth={0} />
                  <span>PLAY</span>
                </span>
              </span>
            </button>
          </div>

          <div className="ceo-row">
            <div className="ceo-profile">
              <img
                src="/images/about-bottom.jpg"
                alt="John Richard CEO"
                className="ceo-avatar"
              />
              <div>
                <strong style={{ display: "block" }}>John Richard</strong>
                <span style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
                  CEO Company
                </span>
              </div>
            </div>

            <Link href="/about" className="btn-primary">
              MORE ABOUT US
              <ArrowDownRight size={16} />
            </Link>

            <span className="ceo-signature">Masirul Doe</span>
          </div>
        </div>
      </div>

      {videoOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setVideoOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <strong>HomeRise — Meet the Team</strong>
              <button
                type="button"
                className="modal-close"
                aria-label="Close video modal"
                onClick={() => setVideoOpen(false)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="modal-video-box">
              <div>
                <h3 style={{ marginBottom: 10 }}>
                  25 Years of Construction Excellence
                </h3>
                <p style={{ color: "rgba(255,255,255,0.72)", maxWidth: 460 }}>
                  Watch how our architects, structural engineers, and project
                  managers deliver landmarks on schedule.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
