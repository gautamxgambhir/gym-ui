"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const transformations = [
  {
    name: "David K.",
    duration: "16 Weeks",
    weightLoss: "22 kg lost",
    before: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&h=800&fit=crop&crop=top",
    after: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=800&fit=crop",
    aspect: "3 / 4",
  },
  {
    name: "Sarah M.",
    duration: "12 Weeks",
    weightLoss: "15 kg lost",
    before: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=600&fit=crop",
    after: "https://images.unsplash.com/photo-1550345332-09e3ac987658?w=600&h=600&fit=crop",
    aspect: "1 / 1",
  },
  {
    name: "James R.",
    duration: "24 Weeks",
    weightLoss: "30 kg lost",
    before: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=900&fit=crop",
    after: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=900&fit=crop",
    aspect: "2 / 3",
  },
  {
    name: "Mia L.",
    duration: "20 Weeks",
    weightLoss: "18 kg lost",
    before: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=700&fit=crop",
    after: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&h=700&fit=crop",
    aspect: "6 / 7",
  },
];

export default function Transformations() {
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
      id="transformations"
      ref={sectionRef}
      className="section-pad"
      style={{ background: "var(--bg)", position: "relative" }}
    >
      <div className="container-xl">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="overline" style={{ marginBottom: "16px" }}>
            Results That Speak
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
            REAL <span className="text-gold-gradient">TRANSFORMATIONS</span>
          </h2>
          <p
            style={{
              maxWidth: "500px",
              margin: "0 auto",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              color: "var(--text-secondary)",
            }}
          >
            These aren&apos;t stock photos. These are real members who
            committed to the process and earned their results.
          </p>
        </div>

        {/* Masonry Grid */}
        <div
          style={{
            columns: "2",
            gap: "20px",
          }}
          className="transform-grid"
        >
          {transformations.map((item, i) => (
            <div
              key={item.name}
              style={{
                breakInside: "avoid",
                marginBottom: "20px",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                position: "relative",
                aspectRatio: item.aspect,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s`,
                cursor: "pointer",
              }}
              className="transform-card"
            >
              <Image
                src={item.after}
                alt={`${item.name} transformation`}
                fill
                style={{
                  objectFit: "cover",
                  transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1)",
                }}
              />

              {/* Gradient */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.1) 50%, transparent 70%)",
                  zIndex: 1,
                }}
              />

              {/* Info overlay */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "24px",
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                  }}
                >
                  <div>
                    <div
                      className="font-display"
                      style={{
                        fontSize: "1.4rem",
                        color: "#f5f5f5",
                        letterSpacing: "0.06em",
                        lineHeight: 1,
                      }}
                    >
                      {item.name.toUpperCase()}
                    </div>
                    <div
                      style={{
                        fontSize: "0.75rem",
                        color: "rgba(245,245,245,0.5)",
                        marginTop: "4px",
                      }}
                    >
                      {item.duration}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "6px 14px",
                      borderRadius: "100px",
                      background: "rgba(225,151,0,0.15)",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#e19700",
                    }}
                  >
                    {item.weightLoss}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .transform-card:hover img {
          transform: scale(1.06);
        }
        @media (max-width: 600px) {
          .transform-grid {
            columns: 1 !important;
          }
        }
      `}</style>
    </section>
  );
}
