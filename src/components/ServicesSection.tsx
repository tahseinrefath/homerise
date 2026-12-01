import Link from "next/link";
import { ArrowDownRight, Home } from "lucide-react";

const services = [
  {
    title: "Residential Construction",
    description:
      "Custom homes, duplexes, and multi-family housing built with care and precision.",
    image: "/images/hero-construction.jpg",
  },
  {
    title: "Renovation & Remodeling",
    description:
      "Upgrade existing spaces with modern designs, smart layouts, and premium materials.",
    image: "/images/about-left.jpg",
  },
  {
    title: "Roofing & Waterproofing",
    description:
      "Durable roofing systems and water protection tailored to your building type.",
    image: "/images/about-top.jpg",
  },
  {
    title: "Home Office Renovation",
    description:
      "Functional, stylish work-from-home setups with acoustic and ergonomic features.",
    image: "/images/about-right.jpg",
  },
  {
    title: "Flooring Replacement",
    description:
      "Installation of hardwood, laminate, tile, vinyl, or luxury flooring.",
    image: "/images/about-bottom.jpg",
  },
  {
    title: "Bathroom Renovation",
    description:
      "New fittings, tiling, vanities, showers, bathtubs, and smart upgrades.",
    image: "/images/hero-construction.jpg",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-light">
      <div className="container">
        <div className="services-grid">
          {services.map((service) => (
            <article key={service.title} className="service-image-card">
              <div className="service-card-body">
                <h3 style={{ fontSize: "1.22rem", marginBottom: 10 }}>
                  {service.title}
                </h3>
                <p
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "0.92rem",
                    marginBottom: 16,
                  }}
                >
                  {service.description}
                </p>
                <Link
                  href="/services/details"
                  style={{
                    color: "var(--orange)",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  READ MORE <ArrowDownRight size={14} />
                </Link>
              </div>
              <div className="service-card-thumb">
                <img src={service.image} alt={service.title} />
                <span className="service-float-icon">
                  <Home size={20} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
