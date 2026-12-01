import { ClipboardList, HardHat, Rocket } from "lucide-react";

const steps = [
  {
    step: "STEP - 01",
    title: "Request Booking",
    description:
      "Customers submit project requirements and receive a tailored quote.",
    icon: ClipboardList,
  },
  {
    step: "STEP - 02",
    title: "Finished Work",
    description:
      "Getting on for web iterate process before meta services.",
    icon: HardHat,
  },
  {
    step: "STEP - 03",
    title: "Starting Work",
    description:
      "Of setting for web iterate process before meta services.",
    icon: Rocket,
  },
];

export default function ProcessSection() {
  return (
    <section className="process-section">
      <div className="container">
        <span className="eyebrow-center">HOW IT WORKS</span>
        <h2 className="section-title">Our Construction Process</h2>

        <div className="process-grid">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="process-card">
                <div className="process-icon-circle">
                  <Icon size={40} strokeWidth={1.8} />
                </div>
                <div className="process-step-tag">{item.step}</div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: 10 }}>
                  {item.title}
                </h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.93rem" }}>
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
