"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Michael Torres",
    role: "Member since 2020",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    rating: 5,
    text: "This gym completely changed my relationship with fitness. The coaching quality is on another level — every session feels purposeful. I've gained 12kg of lean muscle in under a year.",
  },
  {
    name: "Emma Richardson",
    role: "Member since 2021",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
    rating: 5,
    text: "I've been to 15+ gyms in my life. This place is in a different category entirely. The equipment, the vibe, the people — it's an experience, not just a gym. Worth every penny.",
  },
  {
    name: "James Park",
    role: "Member since 2019",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    rating: 5,
    text: "The recovery facilities alone justify the membership. Ice baths, saunas, and compression boots after every session. My performance has never been better at 42.",
  },
  {
    name: "Olivia Chen",
    role: "Member since 2022",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    rating: 5,
    text: "As someone who was intimidated by gyms, the community here made me feel welcome from day one. Down 25kg and counting. This place is genuinely life-changing.",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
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

  const goTo = useCallback((idx: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent(idx);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const next = useCallback(() => goTo((current + 1) % testimonials.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + testimonials.length) % testimonials.length), [current, goTo]);

  // Auto-advance
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      goTo((current + 1) % testimonials.length);
    }, 6000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [current, goTo]);

  const t = testimonials[current];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="section-pad"
      style={{
        background: "var(--bg)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="container-xl">
        {/* Header */}
        <div
          className="testimonials-header"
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
              Testimonials
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(48px, 6vw, 80px)",
                lineHeight: 0.95,
                letterSpacing: "0.02em",
              }}
            >
              WHAT MEMBERS <span className="text-gold-gradient">SAY</span>
            </h2>
          </div>

          {/* Controls */}
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              onClick={prev}
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                border: "1px solid var(--border-strong)",
                background: "var(--surface)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "var(--text-secondary)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--gold)";
                e.currentTarget.style.color = "var(--gold)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border-strong)";
                e.currentTarget.style.color = "var(--text-secondary)";
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                border: "1px solid var(--border-strong)",
                background: "var(--surface)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "var(--text-secondary)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--gold)";
                e.currentTarget.style.color = "var(--gold)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border-strong)";
                e.currentTarget.style.color = "var(--text-secondary)";
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Testimonial Card */}
        <div
          style={{
            background: "var(--surface)",
            borderRadius: "var(--radius-xl)",
            border: "1px solid var(--border)",
            padding: "clamp(32px, 5vw, 64px)",
            position: "relative",
            overflow: "hidden",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition:
              "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          {/* Large quote icon */}
          <Quote
            size={120}
            style={{
              position: "absolute",
              top: "-10px",
              right: "20px",
              color: "var(--gold)",
              opacity: 0.06,
            }}
          />

          <div
            key={current}
            style={{
              animation: "fadeIn 0.5s ease both",
            }}
          >
            {/* Stars */}
            <div
              style={{
                display: "flex",
                gap: "4px",
                marginBottom: "24px",
              }}
            >
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star
                  key={j}
                  size={16}
                  fill="#e19700"
                  color="#e19700"
                />
              ))}
            </div>

            {/* Quote Text */}
            <blockquote
              style={{
                fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
                lineHeight: 1.6,
                color: "var(--text-primary)",
                fontWeight: 500,
                marginBottom: "32px",
                maxWidth: "720px",
                fontStyle: "italic",
              }}
            >
              &ldquo;{t.text}&rdquo;
            </blockquote>

            {/* Author */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "2px solid var(--gold)",
                  flexShrink: 0,
                }}
              >
                <img
                  src={t.image}
                  alt={t.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
              <div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    marginBottom: "2px",
                  }}
                >
                  {t.name}
                </div>
                <div
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--text-muted)",
                  }}
                >
                  {t.role}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "8px",
            marginTop: "32px",
          }}
        >
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              style={{
                width: i === current ? "32px" : "8px",
                height: "8px",
                borderRadius: "100px",
                border: "none",
                background: i === current ? "var(--gold)" : "var(--border-strong)",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 768px) {
          .testimonials-header {
            flex-direction: column !important;
            align-items: flex-start !important;
            margin-bottom: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
