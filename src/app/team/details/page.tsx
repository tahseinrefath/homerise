import PageBanner from "@/components/PageBanner";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const infoRows = [
  { label: "Phone Number", value: "+00 302 (834) 3290" },
  { label: "Email", value: "infotrokings@gmail.com" },
  { label: "Website", value: "http://example.com/example" },
  { label: "Experience", value: "16+ Years" },
  { label: "Availability", value: "Full Time Employee" },
];

export default function TeamDetailsPage() {
  return (
    <>
      <PageBanner title="Team Details" breadcrumb="Team Details" />
      <section className="section-white">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "300px 320px 1fr",
              gap: 32,
              alignItems: "start",
              marginBottom: 48,
            }}
            className="team-details-top"
          >
            <div className="sidebar-box" style={{ marginBottom: 0 }}>
              <div style={{ display: "grid", gap: 16 }}>
                {infoRows.map((row) => (
                  <div
                    key={row.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      fontSize: "0.9rem",
                      borderBottom: "1px solid var(--border-light)",
                      paddingBottom: 10,
                    }}
                  >
                    <strong>{row.label}</strong>
                    <span style={{ color: "var(--text-muted)" }}>{row.value}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                  <span
                    key={i}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 4,
                      background: "#ffffff",
                      border: "1px solid var(--border-light)",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <Icon size={15} />
                  </span>
                ))}
              </div>
            </div>

            <div style={{ borderRadius: 6, overflow: "hidden", height: 340 }}>
              <img
                src="/images/about-right.jpg"
                alt="James Hartley"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <div>
              <h2 style={{ fontSize: "2rem", marginBottom: 6 }}>James Hartley</h2>
              <p
                style={{
                  color: "var(--orange)",
                  fontWeight: 700,
                  marginBottom: 16,
                }}
              >
                CEO, Founder
              </p>
              <p style={{ color: "var(--text-muted)", marginBottom: 16 }}>
                Over 20 years in international logistics and structural
                engineering. Specializes in route optimization, compliance, and
                large-volume commercial operations.
              </p>
              <p style={{ color: "var(--text-muted)" }}>
                Planning, designing, organizing, and supervising building
                projects are the responsibilities of a construction engineer.
                They are essential in guaranteeing that projects are carried out
                effectively, securely, and in accordance with engineering
                standards and laws.
              </p>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 40,
            }}
          >
            <div>
              <h3 style={{ fontSize: "1.5rem", marginBottom: 14 }}>About Me</h3>
              <p style={{ color: "var(--text-muted)", marginBottom: 12 }}>
                Numerous building projects have an impact on the environment.
                Where feasible, construction engineers reduce their
                environmental impact and integrate sustainable building
                approaches.
              </p>
              <p style={{ color: "var(--text-muted)" }}>
                When feasible, construction engineers reduce their negative
                effects on the environment and implement sustainable techniques.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: "1.5rem", marginBottom: 14 }}>
                Professional Skills
              </h3>
              <p style={{ color: "var(--text-muted)", marginBottom: 20 }}>
                Proficiency in communication is essential for working with
                interdisciplinary teams and explaining intricate technical
                concepts to stakeholders.
              </p>

              {[
                { label: "Construction", pct: 90 },
                { label: "Interior Design", pct: 82 },
              ].map((skill) => (
                <div key={skill.label} style={{ marginBottom: 18 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontWeight: 700,
                      marginBottom: 8,
                    }}
                  >
                    <span>{skill.label}</span>
                    <span>{skill.pct}%</span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      background: "var(--border-light)",
                      borderRadius: 99,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${skill.pct}%`,
                        height: "100%",
                        background: "var(--orange)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
