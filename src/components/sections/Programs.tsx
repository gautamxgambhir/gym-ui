"use client";
import { useEffect, useRef, useState } from "react";
import { Dumbbell, Flame, Trophy, Zap, User, Repeat } from "lucide-react";

const programs = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    tag: "Build Power",
    description: "Olympic lifting, powerlifting, and progressive overload programs designed to maximize raw strength.",
    color: "#e19700",
  },
  {
    icon: Flame,
    title: "Weight Loss",
    tag: "Burn Fat",
    description: "High-intensity metabolic conditioning combined with nutrition coaching for sustainable fat loss.",
    color: "#ef4444",
  },
  {
    icon: Trophy,
    title: "Bodybuilding",
    tag: "Sculpt",
    description: "Hypertrophy-focused training with periodization and posing guidance for competition or aesthetics.",
    color: "#8b5cf6",
  },
  {
    icon: Zap,
    title: "Functional Fitness",
    tag: "Perform",
    description: "Movement-based training improving mobility, stability, and real-world athletic performance.",
    color: "#06b6d4",
  },
  {
    icon: User,
    title: "Personal Training",
    tag: "1-on-1",
    description: "Bespoke programming with a dedicated elite coach. Full assessment, tracking, and accountability.",
    color: "#e19700",
  },
  {
    icon: Repeat,
    title: "Cross Training",
    tag: "All-Round",
    description: "High-intensity mixed-modal workouts combining gymnastics, lifting, and cardio in one session.",
    color: "#22c55e",
  },
];

export default function Programs() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="section-pad"
      style={{ background: "var(--bg-secondary)", position: "relative" }}
    >
      <div className="container-xl">
        {/* Header */}
        <div style={{ marginBottom: "64px", maxWidth: "560px" }}>
          <div className="overline" style={{ marginBottom: "16px" }}>
            Training Programs
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(48px, 6vw, 80px)",
              lineHeight: 0.95,
              marginBottom: "20px",
              letterSpacing: "0.02em",
            }}
          >
            FIND YOUR <span className="text-gold-gradient">PATH</span>
          </h2>
          <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "var(--text-secondary)" }}>
            Six precision-crafted programs. Zero compromises. Every program is built on science, guided by experience, and tailored to your ambition.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
          className="programs-grid"
        >
          {programs.map((prog, i) => {
            const Icon = prog.icon;
            return (
              <div
                key={prog.title}
                className="card-hover"
                style={{
                  background: "var(--surface)",
                  borderRadius: "var(--radius-lg)",
                  padding: "36px 32px",
                  border: "1px solid var(--border)",
                  cursor: "pointer",
                  position: "relative",
                  overflow: "hidden",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(30px)",
                  transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s, box-shadow 0.3s ease, border-color 0.3s ease`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget.style.borderColor) = prog.color + "40";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget.style.borderColor) = "var(--border)";
                }}
              >
                {/* Top glow on hover - CSS only */}
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background: `linear-gradient(90deg, transparent, ${prog.color}, transparent)`,
                  opacity: 0,
                  transition: "opacity 0.3s ease",
                }}
                className="card-top-glow"
                />

                {/* Tag */}
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "6px 14px",
                  borderRadius: "100px",
                  background: prog.color + "12",
                  marginBottom: "24px",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: prog.color,
                }}>
                  <Icon size={12} />
                  {prog.tag}
                </div>

                <h3 className="font-display" style={{ fontSize: "clamp(28px, 3vw, 36px)", lineHeight: 1, letterSpacing: "0.04em", marginBottom: "14px" }}>
                  {prog.title.toUpperCase()}
                </h3>

                <p style={{ fontSize: "0.85rem", lineHeight: 1.65, color: "var(--text-secondary)" }}>
                  {prog.description}
                </p>

                {/* Arrow */}
                <div style={{
                  marginTop: "24px",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "1px solid var(--border-strong)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text-muted)",
                  transition: "all 0.3s ease",
                }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ transition: "transform 0.3s ease" }}>
                    <path d="M1 13L13 1M13 1H3M13 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .card-hover:hover .card-top-glow { opacity: 1 !important; }
        .card-hover:hover div:last-child {
          border-color: var(--gold) !important;
          color: var(--gold) !important;
        }
        .card-hover:hover div:last-child svg { transform: translate(2px, -2px); }
        @media (max-width: 900px) {
          .programs-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .programs-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
