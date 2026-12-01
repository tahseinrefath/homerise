import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { ArrowDownRight, Check } from "lucide-react";

const plans = [
  {
    name: "Basic Plan",
    price: "৳2,200 - ৳2,500/sqft",
    subtitle: "Small Homes, Simple Structures, Budget Projects",
    featured: false,
    features: [
      "Standard Architectural Design",
      "Basic Foundation & Structural Work",
      "Brick walls, plaster, and paint",
      "Basic electrical & plumbing setup",
      "Economy-grade fittings and finishes",
    ],
  },
  {
    name: "Standard Plan",
    price: "৳2,800 - ৳3,200/sqft",
    subtitle: "Mid-sized homes, duplexes, or renovation projects",
    featured: true,
    features: [
      "Custom Architectural",
      "Quality Foundation & RCC Frame",
      "Mid-range Kitchen Setup",
      "Concealed Wiring, Modular",
      "Timeline: 6-8 months",
    ],
  },
  {
    name: "Premium Plan",
    price: "৳3,500 - ৳4,200/sqft",
    subtitle: "Luxury Villas, Custom Architectural Homes",
    featured: false,
    features: [
      "Premium-grade materials & finishes",
      "Full-service architectural",
      "High-end flooring, fixtures",
      "Smart home integration (optional)",
      "Timeline: 8-12 months",
    ],
  },
];

const partners = ["BUILDCO", "ACS GROUP", "Mareks", "CONSTRUCTOR"];

export default function PricingPage() {
  return (
    <>
      <PageBanner title="Pricing" breadcrumb="Pricing" />
      <section className="section-light">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="eyebrow-center">OUR PRICING PLANS</span>
            <h2 className="section-title">
              Construction Packages &amp; Pricing
            </h2>
          </div>

          <div className="services-grid">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`pricing-card ${plan.featured ? "featured" : ""}`}
              >
                <div>
                  <h3 style={{ fontSize: "1.35rem" }}>{plan.name}</h3>
                  <div className="pricing-amount">{plan.price}</div>
                  <p
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "0.88rem",
                      paddingBottom: 20,
                      marginBottom: 20,
                      borderBottom: "1px solid var(--border-light)",
                    }}
                  >
                    {plan.subtitle}
                  </p>
                  <ul
                    className="orange-dot-list"
                    style={{ marginBottom: 28 }}
                  >
                    {plan.features.map((feat) => (
                      <li key={feat}>
                        <span className="orange-dot-badge">
                          <Check size={11} strokeWidth={3} />
                        </span>
                        <span style={{ fontWeight: 500 }}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={plan.featured ? "btn-primary" : "btn-dark"}
                  style={{ justifyContent: "center" }}
                >
                  GET STARTED <ArrowDownRight size={16} />
                </Link>
              </article>
            ))}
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
