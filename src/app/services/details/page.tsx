"use client";

import { useState } from "react";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import {
  ArrowDownRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  PhoneCall,
  Search,
} from "lucide-react";

const categories = [
  { name: "Buildings", count: "04" },
  { name: "Construction", count: "08" },
  { name: "Roofing and waterproofing", count: "02" },
  { name: "Structural safety audits", count: "00" },
  { name: "Emergency repair services", count: "06" },
];

const includedServices = [
  {
    title: "Custom Home Building",
    desc: "Tailor-made homes designed to reflect your lifestyle, preferences, and long-term needs.",
  },
  {
    title: "Renovations & Remodeling",
    desc: "Transform outdated spaces into functional, stylish, and energy-efficient living environments.",
  },
  {
    title: "Multi-Family & Duplex Construction",
    desc: "From duplexes to townhomes, we develop smart residential units that balance form and function.",
  },
  {
    title: "Interior & Exterior Finishing",
    desc: "High-quality materials and craftsmanship, from flooring and kitchens to roofing and landscaping.",
  },
];

const faqs = [
  {
    q: "How often should I get my building inspected?",
    a: "We recommend an annual structural and waterproofing inspection, plus post-storm checks for roofing and exterior facades.",
  },
  {
    q: "Do you handle permits and architectural blueprints?",
    a: "Yes. Our design-build team manages architectural drawings, municipal permits, and structural engineering approvals end-to-end.",
  },
  {
    q: "What is the typical timeline for residential construction?",
    a: "Most custom homes and major renovations take 6 to 12 months depending on square footage, permits, and material selections.",
  },
];

export default function ServiceDetailsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [query, setQuery] = useState("");

  return (
    <>
      <PageBanner title="Service Details" breadcrumb="Service Details" />

      <section className="section-white">
        <div className="container details-layout">
          {/* Left Main Content */}
          <div>
            <div
              style={{
                borderRadius: 6,
                overflow: "hidden",
                marginBottom: 28,
                maxHeight: 420,
              }}
            >
              <img
                src="/images/about-right.jpg"
                alt="Building Homes with Precision"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <h2 style={{ fontSize: "2rem", marginBottom: 14 }}>
              Building Homes with Precision, Passion &amp; Purpose
            </h2>
            <p style={{ color: "var(--text-muted)", marginBottom: 24 }}>
              We specialize in crafting high-quality residential spaces that
              combine modern design, structural integrity, and long-lasting
              value. Whether it&apos;s a custom home, multi-family complex, or
              renovation, our expert team delivers every project with attention
              to detail, on time and on budget.
            </p>

            <blockquote
              style={{
                background: "var(--bg-light)",
                borderLeft: "4px solid var(--orange)",
                padding: "24px 28px",
                marginBottom: 32,
              }}
            >
              <p style={{ fontStyle: "italic", marginBottom: 14 }}>
                Our team of UI/UX experts conducts a thorough evaluation of the
                submitted element, analyzing its usability, functionality
              </p>
              <span className="btn-primary" style={{ padding: "8px 16px" }}>
                Jenny Wilson
              </span>
            </blockquote>

            <h3 style={{ fontSize: "1.45rem", marginBottom: 20 }}>
              Our Residential Construction Services Include:
            </h3>
            <div style={{ display: "grid", gap: 18, marginBottom: 32 }}>
              {includedServices.map((item) => (
                <div
                  key={item.title}
                  style={{ display: "flex", gap: 14, alignItems: "flex-start" }}
                >
                  <CheckCircle2
                    size={22}
                    color="#ff5a1f"
                    style={{ flexShrink: 0, marginTop: 2 }}
                  />
                  <div>
                    <strong style={{ display: "block", marginBottom: 4 }}>
                      {item.title}
                    </strong>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.93rem" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 20,
                marginBottom: 36,
              }}
            >
              <img
                src="/images/about-left.jpg"
                alt="Construction engineers"
                style={{ borderRadius: 6, height: 210, width: "100%", objectFit: "cover" }}
              />
              <img
                src="/images/about-bottom.jpg"
                alt="Project planning"
                style={{ borderRadius: 6, height: 210, width: "100%", objectFit: "cover" }}
              />
            </div>

            <h3 style={{ fontSize: "1.45rem", marginBottom: 18 }}>
              Frequently Asked Questions
            </h3>
            <div style={{ display: "grid", gap: 12 }}>
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    style={{
                      border: "1px solid var(--border-light)",
                      borderRadius: 6,
                      overflow: "hidden",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={{
                        width: "100%",
                        padding: "16px 20px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontWeight: 700,
                        textAlign: "left",
                        background: isOpen ? "var(--orange-soft)" : "#ffffff",
                      }}
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp size={18} color="#ff5a1f" />
                      ) : (
                        <ChevronDown size={18} />
                      )}
                    </button>
                    {isOpen && (
                      <div
                        style={{
                          padding: "14px 20px 18px",
                          color: "var(--text-muted)",
                          fontSize: "0.93rem",
                        }}
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Sidebar */}
          <aside>
            <div className="sidebar-box">
              <h4 style={{ marginBottom: 14 }}>Search Services</h4>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Search Services"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  style={{ background: "#ffffff" }}
                />
                <button
                  type="button"
                  className="btn-primary"
                  style={{ padding: "0 16px" }}
                  aria-label="Search services"
                >
                  <Search size={18} />
                </button>
              </div>
            </div>

            <div className="sidebar-box">
              <h4 style={{ marginBottom: 16 }}>Categories</h4>
              <div style={{ display: "grid", gap: 12 }}>
                {categories
                  .filter((c) =>
                    c.name.toLowerCase().includes(query.toLowerCase())
                  )
                  .map((cat) => (
                    <Link
                      key={cat.name}
                      href="/services"
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "10px 14px",
                        background: "#ffffff",
                        borderRadius: 4,
                        fontSize: "0.92rem",
                        fontWeight: 600,
                      }}
                    >
                      <span>{cat.name}</span>
                      <span style={{ color: "var(--orange)" }}>{cat.count}</span>
                    </Link>
                  ))}
              </div>
            </div>

            <div className="sidebar-box">
              <h4 style={{ marginBottom: 16 }}>Download</h4>
              <div style={{ display: "grid", gap: 12 }}>
                <a
                  href="#brochure"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "14px 16px",
                    background: "#ffffff",
                    borderRadius: 4,
                    fontWeight: 700,
                  }}
                >
                  <span>Our Brochures</span>
                  <span className="btn-primary" style={{ padding: "8px 12px" }}>
                    <Download size={15} />
                  </span>
                </a>
                <a
                  href="#company-details"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "14px 16px",
                    background: "#ffffff",
                    borderRadius: 4,
                    fontWeight: 700,
                  }}
                >
                  <span>Company Details</span>
                  <span className="btn-primary" style={{ padding: "8px 12px" }}>
                    <Download size={15} />
                  </span>
                </a>
              </div>
            </div>

            <div
              style={{
                background: "var(--dark)",
                color: "#ffffff",
                borderRadius: 6,
                padding: 32,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "var(--orange)",
                  display: "grid",
                  placeItems: "center",
                  margin: "0 auto 16px",
                }}
              >
                <PhoneCall size={24} />
              </div>
              <p style={{ color: "rgba(255,255,255,0.75)", marginBottom: 8 }}>
                Need Help? We Are Here To Help You
              </p>
              <strong style={{ fontSize: "1.25rem", display: "block", marginBottom: 18 }}>
                +009 (438) 222 9540
              </strong>
              <Link href="/contact" className="btn-primary">
                Contact Us <ArrowDownRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
