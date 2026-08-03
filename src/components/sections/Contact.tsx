"use client";
import { useEffect, useRef, useState, FormEvent } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  ArrowUpRight,
} from "lucide-react";

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+1 (305) 847-0192", href: "tel:+13058470192" },
  { icon: Mail, label: "Email", value: "hello@ironvault.fit", href: "mailto:hello@ironvault.fit" },
  { icon: MapPin, label: "Location", value: "1420 Brickell Ave, Miami, FL 33131", href: "#" },
  { icon: Clock, label: "Hours", value: "Mon-Fri 6AM-10PM · Weekends 8AM-6PM", href: "#" },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "16px 20px",
    background: "var(--surface-2)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    fontSize: "0.9rem",
    color: "var(--text-primary)",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-pad"
      style={{ background: "var(--bg-secondary)", position: "relative" }}
    >
      <div className="container-xl">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="overline" style={{ marginBottom: "16px" }}>
            Get In Touch
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(48px, 6vw, 80px)",
              lineHeight: 0.95,
              letterSpacing: "0.02em",
              marginBottom: "16px",
            }}
          >
            LET&apos;S <span className="text-gold-gradient">CONNECT</span>
          </h2>
          <p
            style={{
              maxWidth: "460px",
              margin: "0 auto",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              color: "var(--text-secondary)",
            }}
          >
            Ready to start your fitness journey? Reach out and our team will
            get back to you within 2 hours.
          </p>
        </div>

        {/* Content Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(24px, 3vw, 40px)",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
          className="contact-grid"
        >
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="glass"
            style={{
              padding: "clamp(28px, 4vw, 48px)",
              borderRadius: "var(--radius-lg)",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div
              className="contact-name-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: "8px",
                    color: "var(--text-secondary)",
                  }}
                >
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="John"
                  style={inputStyle}
                  required
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "var(--gold)";
                    e.currentTarget.style.boxShadow = "0 0 0 3px var(--gold-glow)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: "8px",
                    color: "var(--text-secondary)",
                  }}
                >
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Doe"
                  style={inputStyle}
                  required
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "var(--gold)";
                    e.currentTarget.style.boxShadow = "0 0 0 3px var(--gold-glow)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "8px",
                  color: "var(--text-secondary)",
                }}
              >
                Email
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                style={inputStyle}
                required
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "var(--gold)";
                  e.currentTarget.style.boxShadow = "0 0 0 3px var(--gold-glow)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "8px",
                  color: "var(--text-secondary)",
                }}
              >
                Message
              </label>
              <textarea
                placeholder="Tell us about your fitness goals..."
                rows={4}
                style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }}
                required
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "var(--gold)";
                  e.currentTarget.style.boxShadow = "0 0 0 3px var(--gold-glow)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>

            <button
              type="submit"
              className="btn-gold"
              style={{ width: "100%", padding: "16px", marginTop: "8px" }}
            >
              {submitted ? (
                <>Message Sent ✓</>
              ) : (
                <>
                  Send Message <Send size={16} />
                </>
              )}
            </button>
          </form>

          {/* Info Panel */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {contactInfo.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "20px",
                    padding: "24px",
                    background: "var(--surface)",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid var(--border)",
                    textDecoration: "none",
                    color: "inherit",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--gold)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "var(--shadow-md)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: "var(--gold-subtle)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--gold)",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "var(--text-muted)",
                        marginBottom: "4px",
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontSize: "0.9rem",
                        fontWeight: 500,
                        lineHeight: 1.5,
                        color: "var(--text-primary)",
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                </a>
              );
            })}

            {/* Map placeholder */}
            <div
              style={{
                flex: 1,
                minHeight: "160px",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                position: "relative",
                border: "1px solid var(--border)",
                background: "var(--surface-2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  textAlign: "center",
                  color: "var(--text-muted)",
                }}
              >
                <MapPin
                  size={32}
                  style={{ marginBottom: "8px", color: "var(--gold)" }}
                />
                <div
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    letterSpacing: "0.05em",
                  }}
                >
                  1420 Brickell Ave
                </div>
                <div style={{ fontSize: "0.75rem", marginTop: "2px" }}>
                  Miami, FL 33131
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
          .contact-name-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
