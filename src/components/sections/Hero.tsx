"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, Play, ChevronDown } from "lucide-react";

export default function Hero() {
  const headlineRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax on scroll
    const handler = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`;
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollDown = () => {
    const el = document.querySelector("#stats");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "#050505",
      }}
    >
      {/* BG Image with Parallax */}
      <div
        ref={bgRef}
        style={{
          position: "absolute",
          inset: "-10%",
          zIndex: 0,
          willChange: "transform",
        }}
      >
        <Image
          src="/images/hero_gym.png"
          alt="Premium gym interior"
          fill
          preload
          quality={95}
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </div>

      {/* Layered gradients */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(to right, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0.75) 55%, rgba(5,5,5,0.2) 100%)" }} />
      <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(to top, rgba(5,5,5,0.8) 0%, transparent 50%)" }} />
      <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "radial-gradient(ellipse at 20% 50%, rgba(225,151,0,0.06) 0%, transparent 60%)" }} />

      {/* Content */}
      <div
        className="container-xl"
        style={{
          position: "relative",
          zIndex: 2,
          paddingTop: "120px",
          paddingBottom: "80px",
        }}
      >
        <div style={{ maxWidth: "720px" }}>


          {/* Main Headline */}
          <div
            className="font-display hero-title"
            style={{
              fontSize: "clamp(56px, 7.5vw, 120px)",
              lineHeight: 0.9,
              letterSpacing: "-0.01em",
              color: "#f5f5f5",
              marginBottom: "24px",
            }}
          >
            <div style={{ overflow: "hidden" }}>
              <div style={{ animation: "slideUpReveal 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s both" }}>
                TRANSFORM
              </div>
            </div>
            <div style={{ overflow: "hidden" }}>
              <div style={{ animation: "slideUpReveal 0.9s cubic-bezier(0.16,1,0.3,1) 0.45s both" }}>
                YOUR{" "}
                <span
                  className="shimmer-text"
                  style={{ fontFamily: "inherit" }}
                >
                  BODY.
                </span>
              </div>
            </div>
            <div style={{ overflow: "hidden" }}>
              <div style={{ animation: "slideUpReveal 0.9s cubic-bezier(0.16,1,0.3,1) 0.6s both", color: "rgba(245,245,245,0.35)" }}>
                ELEVATE LIFE.
              </div>
            </div>
          </div>

          {/* Description */}
          <p
            style={{
              fontSize: "1.05rem",
              lineHeight: 1.7,
              color: "rgba(245,245,245,0.55)",
              marginBottom: "40px",
              maxWidth: "480px",
              fontWeight: 400,
              animation: "fadeSlideUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.7s both",
            }}
          >
            An elite fitness experience unlike any other. World-class coaching,
            cutting-edge equipment, and a community that pushes boundaries.
          </p>

          {/* CTAs */}
          <div
            className="hero-ctas"
            style={{
              display: "flex",
              gap: "16px",
              flexWrap: "wrap",
              animation: "fadeSlideUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.85s both",
            }}
          >
            <a
              href="#membership"
              onClick={(e) => { e.preventDefault(); document.querySelector("#membership")?.scrollIntoView({ behavior: "smooth" }); }}
              className="btn-gold"
              style={{ textDecoration: "none", padding: "16px 36px", fontSize: "0.875rem" }}
            >
              Start Your Journey <ArrowRight size={16} />
            </a>
            <button
              className="btn-ghost"
              style={{ color: "rgba(245,245,245,0.75)", borderColor: "rgba(255,255,255,0.15)" }}
              onClick={() => document.querySelector("#programs")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Play size={14} fill="currentColor" /> Explore Programs
            </button>
          </div>
        </div>

        {/* Floating Stats Badge */}
        <div
          className="glass-dark animate-float"
          style={{
            position: "absolute",
            right: "clamp(20px, 5vw, 80px)",
            bottom: "clamp(80px, 10vw, 140px)",
            padding: "20px 28px",
            borderRadius: "20px",
            display: "none",
            flexDirection: "column",
            gap: "16px",
            animation: "fadeSlideUp 0.8s cubic-bezier(0.16,1,0.3,1) 1.1s both, float 6s ease-in-out 2s infinite",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22c55e", flexShrink: 0, boxShadow: "0 0 8px #22c55e" }} />
            <span style={{ fontSize: "0.75rem", color: "rgba(245,245,245,0.6)", letterSpacing: "0.05em", textTransform: "uppercase" }}>Members Active Now</span>
          </div>
          <div className="font-display" style={{ fontSize: "2.5rem", color: "#f5f5f5", lineHeight: 1 }}>
            5,000<span style={{ color: "#e19700" }}>+</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        className="scroll-indicator"
        onClick={scrollDown}
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          background: "transparent",
          border: "none",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          color: "rgba(245,245,245,0.4)",
          animation: "fadeSlideUp 0.8s cubic-bezier(0.16,1,0.3,1) 1.3s both",
        }}
      >
        <span style={{ fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>Scroll</span>
        <ChevronDown size={16} style={{ animation: "bounce 2s ease-in-out infinite" }} />
      </button>

      {/* Corner decorators */}
      <div className="corner-decorator" style={{ position: "absolute", top: "140px", right: "clamp(20px,5vw,80px)", zIndex: 2, textAlign: "right", animation: "fadeSlideUp 0.8s ease 1s both" }}>
        <div style={{ fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(245,245,245,0.3)" }}>
          Miami, FL
        </div>
        <div style={{ fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(245,245,245,0.3)", marginTop: "4px" }}>
          Premium Fitness Club
        </div>
      </div>

      <style>{`
        @keyframes slideUpReveal {
          from { opacity: 0; transform: translateY(100%); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
        @media (min-width: 900px) {
          #hero-badge { display: flex !important; }
        }
        @media (max-width: 768px) {
          #hero .corner-decorator { display: none !important; }
          #hero { min-height: 90svh !important; }
          #hero .container-xl {
            padding-top: 100px !important;
            padding-bottom: 60px !important;
          }
        }
        @media (max-width: 480px) {
          .hero-title {
            font-size: 38px !important;
            line-height: 0.95 !important;
          }
          #hero .hero-ctas {
            flex-direction: column !important;
          }
          #hero .hero-ctas > * {
            width: 100% !important;
            justify-content: center !important;
          }
          #hero .scroll-indicator { display: none !important; }
        }
      `}</style>
    </section>
  );
}
