"use client";
import { useEffect, useRef, useState } from "react";
import {
  Award,
  Wrench,
  Apple,
  CalendarCheck,
  HeartPulse,
  Users,
} from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Expert Coaches",
    description:
      "Nationally certified, internationally experienced. Our coaches bring 10+ years of competitive and coaching expertise.",
  },
  {
    icon: Wrench,
    title: "Modern Equipment",
    description:
      "Rogue, Eleiko, Hammer Strength — we invest in the world's finest equipment. Updated annually.",
  },
  {
    icon: Apple,
    title: "Nutrition Guidance",
    description:
      "In-house nutritionists craft personalized meal plans, macros, and supplement protocols for your goals.",
  },
  {
    icon: CalendarCheck,
    title: "Flexible Memberships",
    description:
      "No lock-in contracts. Pause, upgrade, or downgrade anytime. Membership that adapts to your life.",
  },
  {
    icon: HeartPulse,
    title: "Recovery Facilities",
    description:
      "Ice baths, infrared saunas, compression therapy, and massage — recovery is part of the process.",
  },
  {
    icon: Users,
    title: "Community Support",
    description:
      "Join 5,000+ like-minded individuals. Monthly socials, challenges, and a private member network.",
  },
];

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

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

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="section-pad"
      style={{ background: "var(--bg)", position: "relative" }}
    >
      <div className="container-xl">
        {/* Header */}
        <div
          className="why-header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "64px",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div style={{ maxWidth: "520px" }}>
            <div className="overline" style={{ marginBottom: "16px" }}>
              Why IronVault
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(48px, 6vw, 80px)",
                lineHeight: 0.95,
                letterSpacing: "0.02em",
              }}
            >
              THE IRONVAULT{" "}
              <span className="text-gold-gradient">DIFFERENCE</span>
            </h2>
          </div>
          <p
            style={{
              maxWidth: "380px",
              fontSize: "0.9rem",
              lineHeight: 1.7,
              color: "var(--text-secondary)",
            }}
          >
            Every detail is intentional. From the air quality to the coaching
            philosophy — we obsess over the things others overlook.
          </p>
        </div>

        {/* Feature Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1px",
            background: "var(--border)",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
          }}
          className="why-grid"
        >
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                style={{
                  background: "var(--surface)",
                  padding: "clamp(28px, 3vw, 48px)",
                  position: "relative",
                  cursor: "default",
                  transition: `background 0.3s ease, opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.06}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.06}s`,
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(20px)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--surface-2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--surface)";
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "var(--gold-subtle)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "24px",
                    color: "var(--gold)",
                    transition: "all 0.3s ease",
                  }}
                >
                  <Icon size={22} />
                </div>

                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    marginBottom: "10px",
                    letterSpacing: "0.02em",
                  }}
                >
                  {feat.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.84rem",
                    lineHeight: 1.65,
                    color: "var(--text-secondary)",
                  }}
                >
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .why-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .why-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          .why-header {
            flex-direction: column !important;
            align-items: flex-start !important;
            margin-bottom: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
