import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { ArrowDownRight } from "lucide-react";

export default function Error404Page() {
  return (
    <>
      <PageBanner title="Error Page" breadcrumb="Error Page" />
      <section className="section-white" style={{ textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 640 }}>
          <div
            style={{
              fontSize: "clamp(5rem, 12vw, 9rem)",
              fontWeight: 900,
              color: "var(--orange)",
              lineHeight: 1,
              marginBottom: 18,
            }}
          >
            404
          </div>
          <h2 style={{ fontSize: "2rem", marginBottom: 12 }}>
            Oops! We Built Over This Page
          </h2>
          <p style={{ color: "var(--text-muted)", marginBottom: 28 }}>
            Oops! We built over this page or it never existed. Let&apos;s get
            you back on track — head home or explore our latest construction
            projects and updates.
          </p>
          <Link href="/" className="btn-primary">
            BACK TO HOME <ArrowDownRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
