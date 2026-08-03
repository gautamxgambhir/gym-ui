"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { InstagramIcon, XIcon, YoutubeIcon, FacebookIcon } from "@/components/ui/SocialIcons";

const navLinks = [
  { label: "Programs", href: "#programs" },
  { label: "Trainers", href: "#trainers" },
  { label: "Facility", href: "#facility" },
  { label: "Membership", href: "#membership" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: scrolled ? "12px" : "24px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1000,
          width: scrolled ? "calc(100% - 40px)" : "calc(100% - 80px)",
          maxWidth: "1280px",
          transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
          borderRadius: scrolled ? "20px" : "100px",
          padding: scrolled ? "12px 24px" : "14px 32px",
          background: scrolled
            ? "rgba(8, 8, 8, 0.85)"
            : "transparent",
          backdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
          border: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
          boxShadow: scrolled ? "0 8px 40px rgba(0,0,0,0.4)" : "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          style={{ textDecoration: "none" }}
        >
          <div
            className="font-display"
            style={{
              fontSize: "1.4rem",
              letterSpacing: "0.12em",
              color: "#f5f5f5",
              lineHeight: 1,
            }}
          >
            IRON<span style={{ color: "#e19700" }}>VAULT</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div
          className="desktop-nav"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              style={{
                padding: "8px 16px",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "rgba(245,245,245,0.65)",
                textDecoration: "none",
                borderRadius: "100px",
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = "#f5f5f5";
                (e.target as HTMLElement).style.background = "rgba(255,255,255,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "rgba(245,245,245,0.65)";
                (e.target as HTMLElement).style.background = "transparent";
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right controls */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <ThemeToggle />
          <Link
            href="/login"
            className="desktop-nav-link"
            style={{
              padding: "8px 16px",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "rgba(245,245,245,0.65)",
              textDecoration: "none",
              borderRadius: "100px",
              transition: "all 0.2s ease",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#f5f5f5";
              e.currentTarget.style.background = "rgba(255,255,255,0.06)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(245,245,245,0.65)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="btn-gold nav-join"
            style={{ padding: "10px 24px", fontSize: "0.75rem", textDecoration: "none" }}
          >
            Join Now
          </Link>
          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="mobile-menu-btn"
            style={{
              display: "none",
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              border: "1px solid var(--border-strong)",
              background: "var(--surface-2)",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "var(--text-primary)",
              flexShrink: 0,
            }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 999,
          background: "rgba(5,5,5,0.98)",
          backdropFilter: "blur(32px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transition: "opacity 0.4s ease, visibility 0.4s ease",
          opacity: menuOpen ? 1 : 0,
          visibility: menuOpen ? "visible" : "hidden",
          pointerEvents: menuOpen ? "auto" : "none",
          overflow: "hidden",
        }}
      >
        {/* Subtle gold accent glowing meshes */}
        <div style={{
          position: "absolute",
          top: "-10%",
          right: "-10%",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(225,151,0,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute",
          bottom: "-10%",
          left: "-10%",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(225,151,0,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        {/* Menu Links */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", width: "100%", maxWidth: "320px", padding: "0 24px", position: "relative", zIndex: 3, marginTop: "64px" }}>
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-display"
              style={{
                fontSize: "clamp(32px, 7vw, 48px)",
                letterSpacing: "0.08em",
                color: "rgba(245,245,245,0.75)",
                textDecoration: "none",
                transition: "all 0.3s ease",
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateX(0)" : "translateX(-24px)",
                transitionDelay: `${i * 0.08}s`,
                display: "flex",
                alignItems: "baseline",
                gap: "14px",
                borderBottom: "1px solid rgba(255,255,255,0.04)",
                paddingBottom: "8px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#e19700";
                e.currentTarget.style.transform = "translateX(6px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(245,245,245,0.75)";
                e.currentTarget.style.transform = "translateX(0)";
              }}
            >
              <span style={{ fontSize: "0.75rem", fontFamily: "system-ui, sans-serif", fontWeight: 700, color: "var(--gold)", width: "24px" }}>
                0{i + 1}
              </span>
              {link.label.toUpperCase()}
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%", maxWidth: "320px", padding: "0 24px", marginTop: "32px", position: "relative", zIndex: 3 }}>
          <a
            href="/login"
            style={{
              padding: "14px",
              fontSize: "0.82rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#f5f5f5",
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "100px",
              textAlign: "center",
              transition: "all 0.3s ease",
              background: "rgba(255,255,255,0.03)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.08)";
              e.currentTarget.style.borderColor = "#f5f5f5";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.03)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
            }}
          >
            Login
          </a>
          <a
            href="/signup"
            className="btn-gold"
            style={{ textDecoration: "none", width: "100%", padding: "14px", textAlign: "center" }}
          >
            Sign Up
          </a>
        </div>

        {/* Social Links */}
        <div style={{ display: "flex", gap: "18px", marginTop: "40px", position: "relative", zIndex: 3 }}>
          <a href="#" style={{ color: "rgba(245,245,245,0.4)", transition: "color 0.2s ease" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--gold)"} onMouseLeave={(e) => e.currentTarget.style.color = "rgba(245,245,245,0.4)"} aria-label="Instagram"><InstagramIcon size={18} /></a>
          <a href="#" style={{ color: "rgba(245,245,245,0.4)", transition: "color 0.2s ease" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--gold)"} onMouseLeave={(e) => e.currentTarget.style.color = "rgba(245,245,245,0.4)"} aria-label="X"><XIcon size={18} /></a>
          <a href="#" style={{ color: "rgba(245,245,245,0.4)", transition: "color 0.2s ease" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--gold)"} onMouseLeave={(e) => e.currentTarget.style.color = "rgba(245,245,245,0.4)"} aria-label="YouTube"><YoutubeIcon size={18} /></a>
          <a href="#" style={{ color: "rgba(245,245,245,0.4)", transition: "color 0.2s ease" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--gold)"} onMouseLeave={(e) => e.currentTarget.style.color = "rgba(245,245,245,0.4)"} aria-label="Facebook"><FacebookIcon size={18} /></a>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .desktop-nav { display: none !important; }
          .desktop-nav-link { display: none !important; }
          .btn-gold.nav-join { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          nav {
            width: calc(100% - 24px) !important;
            padding: 10px 16px !important;
            top: 10px !important;
          }
        }
      `}</style>
    </>
  );
}
