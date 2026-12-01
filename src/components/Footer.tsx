"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowDownLeft,
  ArrowDownRight,
  Building2,
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

const galleryImages = [
  "/images/hero-construction.jpg",
  "/images/about-top.jpg",
  "/images/about-left.jpg",
  "/images/about-right.jpg",
  "/images/about-bottom.jpg",
  "/images/hero-construction.jpg",
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="footer">
      <div className="container">
        {/* Top Row: Address, Phones, Logo, Follow Us */}
        <div className="footer-top-strip">
          <div className="footer-contact-pill">
            <span className="footer-icon-box">
              <MapPin size={20} />
            </span>
            <div>
              <div>3891 Ranchview Dr.</div>
              <div>Richardson, California 6263</div>
            </div>
          </div>

          <div className="footer-contact-pill">
            <span className="footer-icon-box">
              <Phone size={20} />
            </span>
            <div>
              <div>(951) 468 - 4326</div>
              <div>(438) 222 - 5612</div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <Link href="/" className="brand-logo light">
              <span className="brand-mark">
                <Building2 size={21} strokeWidth={2.2} />
              </span>
              <span>HomeRise</span>
            </Link>
          </div>

          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "#ffffff",
                marginBottom: 10,
              }}
            >
              FOLLOW US
            </div>
            <div
              style={{
                display: "inline-flex",
                gap: 10,
              }}
            >
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#contact"
                  aria-label="Social Link"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 4,
                    background: "rgba(255,255,255,0.08)",
                    display: "grid",
                    placeItems: "center",
                    color: "#ffffff",
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Row: Quick Links, Services, Gallery Posts, Newsletter */}
        <div className="footer-grid">
          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/blog-grid">Articles &amp; Blog</Link>
              </li>
              <li>
                <Link href="/customer-ideas">Customer Ideas</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul className="footer-links">
              <li>
                <Link href="/services">Residential Construction</Link>
              </li>
              <li>
                <Link href="/services">Industrial Construction</Link>
              </li>
              <li>
                <Link href="/services">Renovation &amp; Remodeling</Link>
              </li>
              <li>
                <Link href="/services/details">Civil Infrastructure</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Gallery Posts</h4>
            <div className="footer-gallery">
              {galleryImages.map((src, i) => (
                <Link key={i} href="/projects">
                  <img src={src} alt={`HomeRise gallery project ${i + 1}`} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4>Our Newsletter</h4>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                className="newsletter-input"
                placeholder="Your Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">
                SUBSCRIBE NOW
              </button>
            </form>
            {subscribed && (
              <p
                style={{
                  color: "var(--orange)",
                  fontSize: "0.84rem",
                  marginBottom: 8,
                }}
              >
                Thank you for subscribing to HomeRise updates!
              </p>
            )}
            <p style={{ fontSize: "0.84rem", color: "rgba(255,255,255,0.6)" }}>
              Copyright©2026 All Rights Reserved HomeRise
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Oversized Display Banner */}
      <Link href="/contact" className="lets-talk-bar">
        <ArrowDownRight size={44} color="#ff5a1f" strokeWidth={3} />
        <span className="lets-talk-text">LET&apos;S TALK!</span>
        <ArrowDownLeft size={44} color="#ff5a1f" strokeWidth={3} />
      </Link>
    </footer>
  );
}
