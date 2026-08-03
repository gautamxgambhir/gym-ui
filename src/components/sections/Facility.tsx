"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const facilities = [
  {
    title: "Main Floor",
    image: "/images/facility_1.png",
    span: "wide",
  },
  {
    title: "Cardio Zone",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop",
    span: "normal",
  },
  {
    title: "Strength Zone",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
    span: "normal",
  },
  {
    title: "Recovery Suite",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
    span: "normal",
  },
  {
    title: "Locker Room",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop",
    span: "normal",
  },
  {
    title: "Reception",
    image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&h=600&fit=crop",
    span: "wide",
  },
];

export default function Facility() {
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
      id="facility"
      ref={sectionRef}
      className="section-pad"
      style={{ background: "var(--bg-secondary)", position: "relative" }}
    >
      <div className="container-xl">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="overline" style={{ marginBottom: "16px" }}>
            Our Space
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
            WORLD-CLASS <span className="text-gold-gradient">FACILITY</span>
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
            20,000 sq ft of premium training space. Designed for performance.
            Built for inspiration.
          </p>
        </div>

        {/* Gallery Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "12px",
          }}
          className="facility-grid"
        >
          {facilities.map((fac, i) => (
            <div
              key={fac.title}
              style={{
                gridColumn: fac.span === "wide" ? "span 2" : "span 1",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                position: "relative",
                aspectRatio: fac.span === "wide" ? "2 / 1" : "4 / 3",
                cursor: "pointer",
                opacity: visible ? 1 : 0,
                transform: visible ? "scale(1)" : "scale(0.95)",
                transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s`,
              }}
              className="facility-card"
            >
              <Image
                src={fac.image}
                alt={fac.title}
                fill
                style={{
                  objectFit: "cover",
                  transition:
                    "transform 0.8s cubic-bezier(0.16,1,0.3,1)",
                }}
              />

              {/* Overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)",
                  zIndex: 1,
                  transition: "background 0.3s ease",
                }}
              />

              {/* Label */}
              <div
                style={{
                  position: "absolute",
                  bottom: "16px",
                  left: "20px",
                  zIndex: 2,
                }}
              >
                <div
                  className="font-display"
                  style={{
                    fontSize: "clamp(18px, 2vw, 24px)",
                    letterSpacing: "0.1em",
                    color: "#f5f5f5",
                  }}
                >
                  {fac.title.toUpperCase()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .facility-card:hover img { transform: scale(1.08); }
        @media (max-width: 768px) {
          .facility-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .facility-grid > div {
            grid-column: span 1 !important;
            aspect-ratio: 4 / 3 !important;
          }
        }
        @media (max-width: 500px) {
          .facility-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
