import Link from "next/link";
import { ArrowDownRight } from "lucide-react";

const projects = [
  {
    category: "Co-Working Space",
    title: "Office",
    image: "/images/hero-construction.jpg",
  },
  {
    category: "Co-Working Space",
    title: "Parlax Bold Luxurious Office",
    image: "/images/about-top.jpg",
  },
  {
    category: "Co-Working Space",
    title: "Parlax Bold Luxurious Office",
    image: "/images/about-left.jpg",
  },
  {
    category: "Co-Working Space",
    title: "Office",
    image: "/images/about-right.jpg",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-white">
      <div className="container">
        <div className="projects-2col-grid">
          {projects.map((project, idx) => (
            <article key={idx} className="project-showcase-card">
              <div className="project-showcase-img">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-showcase-foot">
                <div>
                  <span
                    className="eyebrow-line"
                    style={{ marginBottom: 4, fontSize: "0.78rem" }}
                  >
                    {project.category}
                  </span>
                  <h3 style={{ fontSize: "1.22rem" }}>{project.title}</h3>
                </div>
                <Link
                  href="/services/details"
                  aria-label={`View ${project.title}`}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 4,
                    background: "var(--orange)",
                    color: "#ffffff",
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <ArrowDownRight size={18} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
