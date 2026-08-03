"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronUp,
} from "lucide-react";
import { InstagramIcon, XIcon, YoutubeIcon, FacebookIcon } from "@/components/ui/SocialIcons";

const footerLinks = [
  {
    title: "Programs",
    links: [
      { label: "Strength Training", href: "#programs" },
      { label: "Weight Loss", href: "#programs" },
      { label: "Bodybuilding", href: "#programs" },
      { label: "Personal Training", href: "#programs" },
      { label: "Cross Training", href: "#programs" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#why-us" },
      { label: "Our Trainers", href: "#trainers" },
      { label: "Facility", href: "#facility" },
      { label: "Transformations", href: "#transformations" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", href: "#contact" },
      { label: "FAQ", href: "#faq" },
      { label: "Membership", href: "#membership" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];

const socials = [
  { icon: InstagramIcon, href: "#", label: "Instagram" },
  { icon: XIcon, href: "#", label: "X" },
  { icon: YoutubeIcon, href: "#", label: "YouTube" },
  { icon: FacebookIcon, href: "#", label: "Facebook" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{
        background: "var(--surface)",
        borderTop: "1px solid var(--border)",
        position: "relative",
      }}
    >
      {/* CTA Banner */}
      <div
        style={{
          background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
          padding: "clamp(48px, 6vw, 80px) clamp(20px, 5vw, 80px)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle gold accent */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(225,151,0,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <h2
          className="font-display"
          style={{
            fontSize: "clamp(40px, 5vw, 72px)",
            color: "#f5f5f5",
            lineHeight: 0.95,
            letterSpacing: "0.02em",
            marginBottom: "20px",
            position: "relative",
          }}
        >
          READY TO START YOUR{" "}
          <span className="shimmer-text" style={{ fontFamily: "inherit" }}>
            TRANSFORMATION?
          </span>
        </h2>
        <p
          style={{
            fontSize: "1rem",
            color: "rgba(245,245,245,0.5)",
            maxWidth: "460px",
            margin: "0 auto 32px",
            lineHeight: 1.6,
            position: "relative",
          }}
        >
          Join 5,000+ members who chose to invest in themselves. Start with a
          free 3-day trial.
        </p>
        <a
          href="#membership"
          onClick={(e) => {
            e.preventDefault();
            document
              .querySelector("#membership")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="btn-gold"
          style={{
            padding: "18px 48px",
            fontSize: "0.9rem",
            textDecoration: "none",
            position: "relative",
          }}
        >
          Claim Your Free Trial
          <ArrowUpRight size={18} />
        </a>
      </div>

      {/* Main Footer */}
      <div
        id="footer-grid"
        className="container-xl"
        style={{
          padding: "64px clamp(20px, 5vw, 80px)",
          display: "grid",
          gridTemplateColumns: "1.5fr repeat(3, 1fr)",
          gap: "clamp(32px, 4vw, 64px)",
        }}
      >
        {/* Brand Column */}
        <div>
          <div
            className="font-display"
            style={{
              fontSize: "1.8rem",
              letterSpacing: "0.12em",
              marginBottom: "16px",
              lineHeight: 1,
            }}
          >
            IRON<span style={{ color: "#e19700" }}>VAULT</span>
          </div>
          <p
            style={{
              fontSize: "0.85rem",
              lineHeight: 1.7,
              color: "var(--text-secondary)",
              marginBottom: "24px",
              maxWidth: "300px",
            }}
          >
            An elite fitness experience. World-class coaching, cutting-edge
            equipment, and a community that pushes boundaries.
          </p>

          {/* Social Icons */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "32px" }}>
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    border: "1px solid var(--border-strong)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text-muted)",
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--gold)";
                    e.currentTarget.style.color = "var(--gold)";
                    e.currentTarget.style.background = "var(--gold-subtle)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border-strong)";
                    e.currentTarget.style.color = "var(--text-muted)";
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>

          {/* Newsletter */}
          <form
            onSubmit={handleSubscribe}
            style={{ display: "flex", gap: "8px", maxWidth: "320px" }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                flex: 1,
                padding: "12px 16px",
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                borderRadius: "100px",
                fontSize: "0.82rem",
                color: "var(--text-primary)",
                outline: "none",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: "border-color 0.2s ease",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "var(--gold)")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
            />
            <button
              type="submit"
              className="btn-gold"
              style={{ padding: "12px 20px", fontSize: "0.75rem" }}
            >
              {subscribed ? "✓" : "Subscribe"}
            </button>
          </form>
        </div>

        {/* Link Columns */}
        {footerLinks.map((col) => (
          <div key={col.title}>
            <div
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--text-muted)",
                marginBottom: "20px",
              }}
            >
              {col.title}
            </div>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-secondary)",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--gold)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--text-secondary)")
                    }
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Copyright Bar */}
      <div
        style={{
          borderTop: "1px solid var(--border)",
          padding: "24px clamp(20px, 5vw, 80px)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
        className="container-xl"
      >
        <div
          style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}
        >
          © {new Date().getFullYear()} IronVault Fitness. All rights reserved.
        </div>
        <button
          onClick={scrollToTop}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.72rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
        >
          Back to top <ChevronUp size={14} />
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #footer-grid {
            grid-template-columns: 1fr 1fr !important;
            padding: 40px 20px !important;
          }
        }
        @media (max-width: 500px) {
          #footer-grid {
            grid-template-columns: 1fr !important;
            padding: 32px 16px !important;
          }
        }
      `}</style>
    </footer>
  );
}
