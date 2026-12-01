import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { Share2 } from "lucide-react";

const members = [
  { name: "Jessica Brown", role: "Founder", image: "/images/about-right.jpg" },
  { name: "Masirul", role: "Project Manager", image: "/images/about-left.jpg" },
  { name: "Albert Asker", role: "Sub asst", image: "/images/about-bottom.jpg" },
  { name: "Concord Brown", role: "CTO, Engineer", image: "/images/hero-construction.jpg" },
  { name: "Robert Hook", role: "Site Manager", image: "/images/about-top.jpg" },
  { name: "John Doe", role: "Architecture", image: "/images/about-right.jpg" },
];

export default function TeamPage() {
  return (
    <>
      <PageBanner title="Team Member" breadcrumb="Team Member" />
      <section className="section-light">
        <div className="container">
          <div className="services-grid">
            {members.map((member) => (
              <article key={member.name} className="team-card">
                <Link href="/team/details">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="team-avatar"
                  />
                </Link>
                <div className="team-foot">
                  <div>
                    <h3 style={{ fontSize: "1.15rem", marginBottom: 4 }}>
                      <Link href="/team/details">{member.name}</Link>
                    </h3>
                    <span
                      style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}
                    >
                      {member.role}
                    </span>
                  </div>
                  <Link
                    href="/team/details"
                    aria-label={`View ${member.name} profile`}
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 4,
                      background: "var(--orange)",
                      color: "#ffffff",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <Share2 size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
