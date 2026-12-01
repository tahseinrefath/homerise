"use client";

import { useEffect, useRef, useState } from "react";
import PageBanner from "@/components/PageBanner";
import {
  ArrowDownRight,
  CheckCircle2,
  ImagePlus,
  Sparkles,
  Upload,
  X,
} from "lucide-react";

type UploadedImage = {
  id: string;
  name: string;
  sizeLabel: string;
  previewUrl: string;
};

const executionSteps = [
  {
    num: "01",
    title: "Share Your Idea & Sketches",
    desc: "Type your project requirements or upload photos, floor plans, and hand-drawn sketches.",
  },
  {
    num: "02",
    title: "Engineering & Cost Review",
    desc: "Our architects and engineers review feasibility, materials, and budget within 24 hours.",
  },
  {
    num: "03",
    title: "Project Execution",
    desc: "Once you approve the roadmap, our construction team executes your plan on schedule.",
  },
];

const sampleIdeas = [
  {
    label: "3-Bedroom Modern Home",
    category: "Residential Construction",
    text: "Looking to build a 2-story modern 3-bedroom home (~2,400 sqft) with an open-concept kitchen, large glass windows for natural light, a covered patio, and energy-efficient roofing.",
  },
  {
    label: "Office Interior Remodel",
    category: "Renovation & Remodeling",
    text: "We want to remodel a 1,800 sqft commercial office space into a modern co-working layout with acoustic glass meeting rooms, ergonomic workstations, and updated MEP lighting.",
  },
  {
    label: "Duplex Villa Plan",
    category: "Interior & Structural Design",
    text: "Planning a contemporary duplex villa with separate entrances, 2-car garage, rooftop terrace garden, and premium hardwood and stone finishes.",
  },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function CustomerIdeasPage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("Residential Construction");
  const [budget, setBudget] = useState("$50,000 - $150,000");
  const [timeline, setTimeline] = useState("3 - 6 Months");
  const [requirements, setRequirements] = useState("");
  const [activeSample, setActiveSample] = useState<string | null>(null);
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      images.forEach((img) => URL.revokeObjectURL(img.previewUrl));
    };
  }, [images]);

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    const nextImages: UploadedImage[] = [];
    Array.from(fileList).forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      nextImages.push({
        id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        sizeLabel: formatBytes(file.size),
        previewUrl: URL.createObjectURL(file),
      });
    });
    if (nextImages.length > 0) {
      setImages((prev) => [...prev, ...nextImages]);
    }
  };

  const removeImage = (id: string) => {
    setImages((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
  };

  const applySample = (sample: (typeof sampleIdeas)[number]) => {
    setActiveSample(sample.label);
    setCategory(sample.category);
    setRequirements(sample.text);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(100 + Math.random() * 900);
    setSubmittedRefId(`HR-IDEA-2026-${randomCode}`);
  };

  const resetForm = () => {
    images.forEach((img) => URL.revokeObjectURL(img.previewUrl));
    setName("");
    setPhone("");
    setEmail("");
    setLocation("");
    setCategory("Residential Construction");
    setBudget("$50,000 - $150,000");
    setTimeline("3 - 6 Months");
    setRequirements("");
    setActiveSample(null);
    setImages([]);
    setSubmittedRefId(null);
  };

  return (
    <>
      <PageBanner title="Customer Ideas" breadcrumb="Customer Ideas" />

      <section className="section-white">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 42 }}>
            <span className="eyebrow-center">HOW WE EXECUTE YOUR PLAN</span>
            <h2 className="section-title">
              Share Your Construction Plan With Us
            </h2>
            <p
              style={{
                color: "var(--text-muted)",
                maxWidth: 640,
                margin: "12px auto 0",
              }}
            >
              Have a custom floor plan, renovation idea, or site sketch? Tell us
              your requirements or upload your images and our engineering team
              will turn your plan into reality.
            </p>
          </div>

          <div className="ideas-steps-grid">
            {executionSteps.map((step) => (
              <div key={step.num} className="ideas-step-card">
                <span className="ideas-step-badge">{step.num}</span>
                <h3 style={{ fontSize: "1.18rem", marginBottom: 8 }}>
                  {step.title}
                </h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.93rem" }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ maxWidth: 920, margin: "0 auto" }}>
            {submittedRefId ? (
              <div className="ideas-form-card">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 16,
                  }}
                >
                  <CheckCircle2 size={32} color="#ff5a1f" />
                  <div>
                    <span
                      style={{
                        color: "var(--orange)",
                        fontSize: "0.82rem",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                      }}
                    >
                      PLAN RECEIVED • {submittedRefId}
                    </span>
                    <h3 style={{ fontSize: "1.6rem" }}>
                      Thank You, {name || "Valued Customer"}!
                    </h3>
                  </div>
                </div>

                <p style={{ color: "var(--text-muted)", marginBottom: 24 }}>
                  Our engineering team has received your plan and will contact
                  you at <strong>{email}</strong> or <strong>{phone}</strong>{" "}
                  within 24 hours with a feasibility review and estimate.
                </p>

                <div
                  style={{
                    background: "var(--bg-light)",
                    border: "1px solid var(--border-light)",
                    borderRadius: 6,
                    padding: 22,
                    marginBottom: 24,
                  }}
                >
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                      gap: 14,
                      marginBottom: 16,
                    }}
                  >
                    <div>
                      <small style={{ color: "var(--text-muted)" }}>
                        Project Category
                      </small>
                      <strong style={{ display: "block" }}>{category}</strong>
                    </div>
                    <div>
                      <small style={{ color: "var(--text-muted)" }}>
                        Estimated Budget
                      </small>
                      <strong style={{ display: "block" }}>{budget}</strong>
                    </div>
                    <div>
                      <small style={{ color: "var(--text-muted)" }}>
                        Target Timeline
                      </small>
                      <strong style={{ display: "block" }}>{timeline}</strong>
                    </div>
                    <div>
                      <small style={{ color: "var(--text-muted)" }}>
                        Location
                      </small>
                      <strong style={{ display: "block" }}>
                        {location || "Not specified"}
                      </strong>
                    </div>
                  </div>

                  <div>
                    <small style={{ color: "var(--text-muted)" }}>
                      Submitted Requirements
                    </small>
                    <p style={{ marginTop: 4 }}>{requirements}</p>
                  </div>

                  {images.length > 0 && (
                    <div style={{ marginTop: 18 }}>
                      <small style={{ color: "var(--text-muted)" }}>
                        Attached Plan Images ({images.length})
                      </small>
                      <div className="upload-previews-grid">
                        {images.map((img) => (
                          <div key={img.id} className="upload-preview-card">
                            <img src={img.previewUrl} alt={img.name} />
                            <div style={{ padding: "8px 10px", fontSize: "0.78rem" }}>
                              <strong
                                style={{
                                  display: "block",
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                }}
                              >
                                {img.name}
                              </strong>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="btn-primary"
                  onClick={resetForm}
                >
                  SUBMIT ANOTHER PLAN <ArrowDownRight size={16} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="ideas-form-card">
                <h3 style={{ fontSize: "1.55rem", marginBottom: 6 }}>
                  Submit Your Plan &amp; Requirements
                </h3>
                <p style={{ color: "var(--text-muted)", marginBottom: 24 }}>
                  Fill in your details below, describe what you want built, and
                  attach any reference images or sketches.
                </p>

                <div
                  className="contact-form-grid"
                  style={{ marginBottom: 18 }}
                >
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Your Full Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="Phone Number *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Email Address *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Project Location (City / Address)"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: 18,
                    marginBottom: 24,
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.84rem",
                        fontWeight: 700,
                        marginBottom: 6,
                      }}
                    >
                      Project Category
                    </label>
                    <select
                      className="form-input"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      <option>Residential Construction</option>
                      <option>Commercial Building</option>
                      <option>Renovation &amp; Remodeling</option>
                      <option>Interior &amp; Structural Design</option>
                    </select>
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.84rem",
                        fontWeight: 700,
                        marginBottom: 6,
                      }}
                    >
                      Estimated Budget
                    </label>
                    <select
                      className="form-input"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                    >
                      <option>Under $50,000</option>
                      <option>$50,000 - $150,000</option>
                      <option>$150,000 - $400,000</option>
                      <option>$400,000+</option>
                    </select>
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.84rem",
                        fontWeight: 700,
                        marginBottom: 6,
                      }}
                    >
                      Preferred Timeline
                    </label>
                    <select
                      className="form-input"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                    >
                      <option>1 - 3 Months</option>
                      <option>3 - 6 Months</option>
                      <option>6 - 12 Months</option>
                      <option>Flexible</option>
                    </select>
                  </div>
                </div>

                {/* Sample Idea Templates */}
                <div style={{ marginBottom: 18 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontSize: "0.86rem",
                      fontWeight: 700,
                      marginBottom: 10,
                    }}
                  >
                    <Sparkles size={16} color="#ff5a1f" />
                    <span>Need inspiration? Try a sample idea:</span>
                  </div>
                  <div className="sample-chips-row">
                    {sampleIdeas.map((sample) => (
                      <button
                        key={sample.label}
                        type="button"
                        className={`sample-chip-btn ${
                          activeSample === sample.label ? "active" : ""
                        }`}
                        onClick={() => applySample(sample)}
                      >
                        {sample.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Requirements Textarea */}
                <div style={{ marginBottom: 24 }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.86rem",
                      fontWeight: 700,
                      marginBottom: 8,
                    }}
                  >
                    Your Plan &amp; Requirements *
                  </label>
                  <textarea
                    rows={5}
                    className="form-input"
                    placeholder="Describe your building idea, dimensions, number of rooms, preferred materials, or any special requirements..."
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    required
                  />
                </div>

                {/* Image Upload Dropzone */}
                <div style={{ marginBottom: 28 }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.86rem",
                      fontWeight: 700,
                      marginBottom: 8,
                    }}
                  >
                    Upload Plan Images, Blueprints, or Site Photos (Optional)
                  </label>

                  <div
                    role="button"
                    tabIndex={0}
                    className={`upload-dropzone ${isDragging ? "dragging" : ""}`}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      handleFiles(e.dataTransfer.files);
                    }}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      style={{ display: "none" }}
                      onChange={(e) => handleFiles(e.target.files)}
                    />
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: "50%",
                        background: "var(--orange)",
                        color: "#ffffff",
                        display: "grid",
                        placeItems: "center",
                        margin: "0 auto 12px",
                      }}
                    >
                      {isDragging ? <Upload size={22} /> : <ImagePlus size={22} />}
                    </div>
                    <strong style={{ display: "block", marginBottom: 4 }}>
                      Click to upload or drag and drop images here
                    </strong>
                    <span style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
                      Supports JPG, PNG, and WEBP floor plans, sketches, or site photos
                    </span>
                  </div>

                  {images.length > 0 && (
                    <div className="upload-previews-grid">
                      {images.map((img) => (
                        <div key={img.id} className="upload-preview-card">
                          <img src={img.previewUrl} alt={img.name} />
                          <button
                            type="button"
                            className="upload-remove-btn"
                            aria-label={`Remove ${img.name}`}
                            onClick={() => removeImage(img.id)}
                          >
                            <X size={14} />
                          </button>
                          <div style={{ padding: "8px 10px", fontSize: "0.78rem" }}>
                            <strong
                              style={{
                                display: "block",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {img.name}
                            </strong>
                            <span style={{ color: "var(--text-muted)" }}>
                              {img.sizeLabel}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  SUBMIT MY PLAN <ArrowDownRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
