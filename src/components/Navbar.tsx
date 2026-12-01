"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ArrowDownRight,
  Building2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
} from "lucide-react";

type NavDropdownItem = { label: string; href: string };
type NavItem = {
  label: string;
  href: string;
  dropdown?: NavDropdownItem[];
};

const navItems: NavItem[] = [
  {
    label: "Home",
    href: "/",
    dropdown: [
      { label: "Building Construction", href: "/" },
      { label: "Renovation", href: "/services" },
      { label: "Industry Construction", href: "/projects" },
    ],
  },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    dropdown: [
      { label: "Services", href: "/services" },
      { label: "Services Details", href: "/services/details" },
    ],
  },
  {
    label: "Pages",
    href: "/projects",
    dropdown: [
      { label: "Projects", href: "/projects" },
      { label: "Project Details", href: "/services/details" },
      { label: "Team", href: "/team" },
      { label: "Team Details", href: "/team/details" },
      { label: "Pricing", href: "/pricing" },
      { label: "Testimonial", href: "/testimonials" },
      { label: "Error Page", href: "/404" },
    ],
  },
  {
    label: "Blog",
    href: "/blog-grid",
    dropdown: [
      { label: "Blog Grid", href: "/blog-grid" },
      { label: "Blog Standard", href: "/blog-grid" },
      { label: "Blog Details", href: "/blog-grid" },
    ],
  },
  { label: "Customer Ideas", href: "/customer-ideas" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      {/* Top Utility Bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <span className="top-bar-helpline">
              <Phone size={14} />
              HELP LINE: +208-6666-0112
            </span>
            <span className="top-bar-item">
              <Clock size={14} color="#ff5a1f" />
              Open Hours: Mon-Fri: 8:00 am - 6:00 pm
            </span>
          </div>
          <div className="top-bar-right">
            <span className="top-bar-item">
              <MapPin size={14} color="#ff5a1f" />
              612-7 Roanoke Rd, Toronto, ON M4D 23, UK
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="navbar">
        <div className="container navbar-inner">
          <Link href="/" className="brand-logo">
            <span className="brand-mark">
              <Building2 size={21} strokeWidth={2.2} />
            </span>
            <span>
              Home<span style={{ color: "var(--orange)" }}>Rise</span>
            </span>
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.label} className="nav-item">
                    <Link
                      href={item.href}
                      className={`nav-link-btn ${isActive ? "active" : ""}`}
                    >
                      {item.label}
                      {item.dropdown && <ChevronDown size={14} />}
                    </Link>
                    {item.dropdown && (
                      <div className="nav-dropdown">
                        {item.dropdown.map((sub) => (
                          <Link key={sub.label} href={sub.href}>
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-icon-btn"
              aria-label="Open search"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={19} />
            </button>

            <div className="nav-quote-wrap">
              <button
                type="button"
                className="nav-drawer-btn"
                aria-label="Open contact drawer"
                onClick={() => setDrawerOpen(true)}
              >
                <Menu size={20} />
              </button>
              <Link href="/contact" className="btn-primary">
                Get A Quote
                <ArrowDownRight size={16} />
              </Link>
            </div>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {mobileOpen && (
          <div
            style={{
              background: "var(--dark)",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              padding: "18px 24px 24px",
            }}
          >
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginBottom: "18px",
              }}
            >
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    style={{ color: "#ffffff", fontWeight: 600 }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="btn-primary"
              onClick={() => setMobileOpen(false)}
            >
              Get A Quote
              <ArrowDownRight size={16} />
            </Link>
          </div>
        )}
      </header>

      {/* Right Slide-Over Contact Drawer */}
      {drawerOpen && (
        <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <aside
            className="contact-drawer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Quick Contact Drawer"
          >
            <div className="drawer-header">
              <Link
                href="/"
                className="brand-logo light"
                onClick={() => setDrawerOpen(false)}
              >
                <span className="brand-mark">
                  <Building2 size={20} />
                </span>
                <span>HomeRise</span>
              </Link>
              <button
                type="button"
                className="drawer-close"
                aria-label="Close drawer"
                onClick={() => setDrawerOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <h3 style={{ fontSize: "1.35rem", marginBottom: 12 }}>
              Contact US
            </h3>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.92rem" }}>
              Reach out to our construction consultants for residential,
              commercial, and industrial project estimates.
            </p>

            <div className="drawer-info-list">
              <div className="drawer-info-item">
                <MapPin size={18} color="#ff5a1f" />
                <span>612-7 Roanoke Rd, Toronto, ON M4D 23, UK</span>
              </div>
              <div className="drawer-info-item">
                <Mail size={18} color="#ff5a1f" />
                <span>hello@homerise.com</span>
              </div>
              <div className="drawer-info-item">
                <Phone size={18} color="#ff5a1f" />
                <span>(808) 2352354</span>
              </div>
            </div>

            <div style={{ marginTop: 32 }}>
              <Link
                href="/contact"
                className="btn-primary"
                onClick={() => setDrawerOpen(false)}
              >
                Get A Quote <ArrowDownRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div className="modal-backdrop" onClick={() => setSearchOpen(false)}>
          <div
            className="modal-card"
            style={{ maxWidth: 560, padding: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 18,
              }}
            >
              <strong>Search HomeRise</strong>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSearchOpen(false)}
              >
                <X size={20} />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearchOpen(false);
              }}
              style={{ display: "flex", gap: 10 }}
            >
              <input
                type="text"
                className="newsletter-input"
                placeholder="Search services, projects, or articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Link
                href="/services"
                className="btn-primary"
                onClick={() => setSearchOpen(false)}
              >
                Search
              </Link>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
