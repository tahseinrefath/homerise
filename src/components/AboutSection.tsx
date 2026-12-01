"use client";

import { useState } from "react";
import { ArrowDownRight, ClipboardCheck, Lightbulb, Play, X } from "lucide-react";

const aboutFeatures = [
  {
    icon: Lightbulb,
    title: "Design & Build",
    description:
      "Integrated architectural design and construction for seamless.",
  },
  {
    icon: ClipboardCheck,
    title: "General Contracting",
    description:
      "Full-service project management and execution from start to finish",
  },
];

export default function AboutSection() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section id="about" className="about-section">
      {/* Subtle architectural construction watermark */}
      <svg
        className="about-watermark"
        viewBox="0 0 600 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M40 320V140L150 90V320M150 180H280V320M280 120L410 70V320M410 190H540V320"
          stroke="#111418"
          strokeWidth="3"
        />
        <path
          d="M340 70V20M340 32H490M460 32V95"
          stroke="#111418"
          strokeWidth="2.5"
        />
        <line x1="0" y1="320" x2="600" y2="320" stroke="#111418" strokeWidth="3" />
      </svg>

      <div className="container">
        <div className="about-layout">
          {/* Left Vertical "ABOUT US" Rail */}
          <div className="about-vertical-rail" aria-hidden="true">
            <span className="about-vertical-label">ABOUT US</span>
            <span className="about-rail-line" />
            <span className="about-rail-dot" />
          </div>

          {/* Left Content Column */}
          <div className="about-content">
            <h2 className="about-heading">
              Who We Are in the World of Construction
            </h2>
            <p className="about-description">
              We are a dedicated team of builders, engineers, and visionaries
              committed to delivering exceptional construction solutions that
              combine quality, innovation, and trust—building homes that stand
              the test of time.
            </p>

            <div className="about-features">
              {aboutFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="about-feature-card">
                    <div className="about-feature-head">
                      <span className="about-feature-icon">
                        <Icon size={22} strokeWidth={2} />
                      </span>
                      <h3 className="about-feature-title">{feature.title}</h3>
                    </div>
                    <p className="about-feature-text">{feature.description}</p>
                  </div>
                );
              })}
            </div>

            <a href="#services" className="btn-primary">
              MORE ABOUT US
              <ArrowDownRight size={16} />
            </a>
          </div>

          {/* Right Circular 4-Quadrant Collage + Orange Accent + Play Video */}
          <div className="about-visual-wrap">
            <div className="about-orange-frame" aria-hidden="true" />

            <div className="about-collage-circle">
              <div className="collage-slice slice-top">
                <img
                  src="/images/about-top.jpg"
                  alt="Construction excavator and concrete bucket at sunset"
                />
              </div>
              <div className="collage-slice slice-left">
                <img
                  src="/images/about-left.jpg"
                  alt="Construction engineers inspecting building site"
                />
              </div>
              <div className="collage-slice slice-right">
                <img
                  src="/images/about-right.jpg"
                  alt="Contractors collaborating over structural plans"
                />
              </div>
              <div className="collage-slice slice-bottom">
                <img
                  src="/images/about-bottom.jpg"
                  alt="Architects and supervisors reviewing blueprints"
                />
              </div>
            </div>

            <button
              type="button"
              className="play-video-btn"
              aria-label="Play company overview video"
              onClick={() => setVideoOpen(true)}
            >
              <svg
                className="play-ring-svg"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="playTextCircle"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="#ffffff"
                  fontSize="8.6"
                  fontWeight="700"
                  letterSpacing="2.4"
                >
                  <textPath href="#playTextCircle" startOffset="0%">
                    VIDEO • PLAY • VIDEO • PLAY •
                  </textPath>
                </text>
              </svg>
              <span className="play-center-dot">
                <Play size={18} fill="#ffffff" strokeWidth={0} />
              </span>
            </button>
          </div>
        </div>
      </div>

      {videoOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="HomeRise Company Overview Video"
          onClick={() => setVideoOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <strong>HomeRise — Building Excellence</strong>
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
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: "50%",
                    background: "var(--orange)",
                    display: "grid",
                    placeItems: "center",
                    margin: "0 auto 18px",
                  }}
                >
                  <Play size={28} fill="#ffffff" strokeWidth={0} />
                </div>
                <h3 style={{ marginBottom: 10 }}>
                  25 Years of Construction Innovation
                </h3>
                <p style={{ color: "rgba(255,255,255,0.72)", maxWidth: 460 }}>
                  Take a behind-the-scenes tour of our design-build workflow,
                  safety standards, and structural engineering teams in action.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
