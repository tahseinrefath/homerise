import Link from "next/link";
import { ArrowDownRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="home-hero">
      <div className="home-hero-orange-shape" aria-hidden="true" />
      <div className="container home-hero-grid">
        <div className="home-hero-card">
          <span className="eyebrow-line">
            Crafting Landmarks. Building Trust.
          </span>
          <h1>Quality Construction You Can Trust</h1>
          <p>
            Shot Time Care offers quick, efficient, and professional building
            services. Experience fast, reliable construction with minimal wait —
            your project quality is our top priority every time.
          </p>
          <Link href="/about" className="btn-primary">
            DISCOVER MORE
            <ArrowDownRight size={16} />
          </Link>
        </div>

        <div className="home-hero-visual">
          <img
            src="/images/about-right.jpg"
            alt="Construction engineers inspecting project site"
          />
        </div>
      </div>
    </section>
  );
}
