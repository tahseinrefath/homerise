"use client";

import { useState } from "react";
import PageBanner from "@/components/PageBanner";
import { ArrowDownRight, Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageBanner title="Contact Us" breadcrumb="Contact Us" />
      <section className="section-white">
        <div className="container">
          {/* Map Embed */}
          <div
            style={{
              borderRadius: 6,
              overflow: "hidden",
              border: "1px solid var(--border-light)",
              height: 360,
            }}
          >
            <iframe
              title="HomeRise Office Location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-79.42%2C43.63%2C-79.35%2C43.68&layer=mapnik"
              style={{ width: "100%", height: "100%", border: 0 }}
              loading="lazy"
            />
          </div>

          {/* 3 Info Cards */}
          <div className="contact-cards-grid">
            <div className="contact-info-card">
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "var(--orange)",
                  color: "#ffffff",
                  display: "grid",
                  placeItems: "center",
                  margin: "0 auto 16px",
                }}
              >
                <MapPin size={24} />
              </div>
              <p style={{ color: "var(--text-muted)" }}>
                612-7 Roanoke Rd, Toronto, ON M4D 23, UK
              </p>
            </div>

            <div className="contact-info-card">
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "var(--orange)",
                  color: "#ffffff",
                  display: "grid",
                  placeItems: "center",
                  margin: "0 auto 16px",
                }}
              >
                <Mail size={24} />
              </div>
              <p style={{ color: "var(--text-muted)" }}>
                hello@homerise.com
                <br />
                support@homerise.com
              </p>
            </div>

            <div className="contact-info-card">
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "var(--orange)",
                  color: "#ffffff",
                  display: "grid",
                  placeItems: "center",
                  margin: "0 auto 16px",
                }}
              >
                <Phone size={24} />
              </div>
              <p style={{ color: "var(--text-muted)" }}>
                +208-6666-0112
                <br />
                (808) 235-2354
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div style={{ maxWidth: 880, margin: "0 auto" }}>
            <h2
              style={{
                textAlign: "center",
                fontSize: "2rem",
                marginBottom: 28,
              }}
            >
              Send Your Message To Us
            </h2>

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: 18 }}>
              <div className="contact-form-grid">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter Your Name"
                  required
                />
                <input
                  type="tel"
                  className="form-input"
                  placeholder="Enter Your Number"
                  required
                />
                <select className="form-input" defaultValue="Residential Construction">
                  <option>Residential Construction</option>
                  <option>Commercial Construction</option>
                  <option>Renovation &amp; Remodeling</option>
                  <option>Design &amp; Build</option>
                </select>
                <input
                  type="email"
                  className="form-input"
                  placeholder="Your Email Address"
                  required
                />
              </div>

              <textarea
                rows={5}
                className="form-input"
                placeholder="Write your project details..."
                required
              />

              <button
                type="submit"
                className="btn-primary"
                style={{ justifyContent: "center" }}
              >
                SEND MESSAGE <ArrowDownRight size={16} />
              </button>

              {submitted && (
                <p
                  style={{
                    textAlign: "center",
                    color: "var(--orange)",
                    fontWeight: 600,
                  }}
                >
                  Thank you! Your message has been received. Our team will
                  contact you shortly.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
