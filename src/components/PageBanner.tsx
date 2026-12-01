import Link from "next/link";

interface PageBannerProps {
  title: string;
  breadcrumb: string;
}

export default function PageBanner({ title, breadcrumb }: PageBannerProps) {
  return (
    <section className="page-banner">
      <img
        src="/images/hero-construction.jpg"
        alt={title}
        className="page-banner-bg"
      />
      <div className="page-banner-overlay" />
      <div className="page-banner-accent" aria-hidden="true" />
      <div className="container page-banner-content">
        <h1>{title}</h1>
        <div className="breadcrumb">
          <Link href="/">Home</Link>
          <span>&gt;</span>
          <span className="current">{breadcrumb}</span>
        </div>
      </div>
    </section>
  );
}
