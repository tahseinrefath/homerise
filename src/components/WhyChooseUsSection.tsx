import Link from "next/link";
import { ArrowDownRight } from "lucide-react";

const reasons = [
  {
    num: "01",
    title: "Experienced Professionals",
    description:
      "A skilled team with years of industry experience in residential and commercial construction.",
    featured: false,
  },
  {
    num: "02",
    title: "High-Quality Workmanship",
    description:
      "We use premium materials and proven techniques to ensure long-lasting structures.",
    featured: true,
  },
  {
    num: "03",
    title: "Reliable Support",
    description:
      "We provide ongoing support even after project completion.",
    featured: false,
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="why-choose-section">
      <div className="container why-choose-grid">
        <div className="about-vertical-rail" aria-hidden="true">
          <span className="about-vertical-label">WHY CHOOSE US</span>
          <span className="about-rail-line" />
          <span className="about-rail-dot" />
        </div>

        <div>
          <h2
            style={{
              fontSize: "clamp(2rem, 3.4vw, 2.75rem)",
              fontWeight: 800,
              marginBottom: 14,
            }}
          >
            Your Reliable Construction Partner
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.72)",
              marginBottom: 24,
              maxWidth: 540,
            }}
          >
            We deliver quality construction with integrity, on-time execution,
            and expert craftsmanship—making us the trusted choice.
          </p>

          <div>
            {reasons.map((item) => (
              <div
                key={item.num}
                className={`why-item ${item.featured ? "featured" : ""}`}
              >
                <span className="why-num">{item.num}</span>
                <div>
                  <h3 style={{ fontSize: "1.1rem", marginBottom: 6 }}>
                    {item.title}
                  </h3>
                  <p style={{ color: "rgba(255,255,255,0.68)", fontSize: "0.92rem" }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 28 }}>
            <Link href="/about" className="btn-primary">
              MORE ABOUT US
              <ArrowDownRight size={16} />
            </Link>
          </div>
        </div>

        <div className="since-box">
          <span
            style={{
              fontSize: "0.85rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "var(--orange)",
            }}
          >
            SINCE
          </span>
          <div className="since-year">2003</div>
          <p
            style={{
              color: "rgba(255,255,255,0.72)",
              fontSize: "0.94rem",
              marginBottom: 16,
            }}
          >
            Power of choice is untrammelled and when nothing prevent our being
            able to do what we like best every pleasure.
          </p>
          <Link
            href="/about"
            style={{
              color: "var(--orange)",
              fontWeight: 700,
              fontSize: "0.9rem",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            Read Our History <ArrowDownRight size={15} />
          </Link>

          <blockquote className="since-quote">
            &ldquo;Excellent service, on-time delivery, and top-quality work—our
            dream home became a reality!&rdquo;
            <footer
              style={{
                marginTop: 12,
                color: "var(--orange)",
                fontSize: "0.86rem",
                fontWeight: 600,
              }}
            >
              [ Lucas Theodore, Founder ]
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
