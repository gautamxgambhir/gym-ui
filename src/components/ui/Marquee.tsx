"use client";

const items = [
  "STRENGTH",
  "DISCIPLINE",
  "POWER",
  "ENDURANCE",
  "ELITE",
  "TRANSFORM",
  "PRIME",
  "EVOLVE",
];

export default function Marquee() {
  return (
    <div
      style={{
        padding: "28px 0",
        overflow: "hidden",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        background: "var(--bg)",
        position: "relative",
      }}
    >
      {/* Gradient masks */}
      <div
        className="marquee-mask marquee-mask-left"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          background: "linear-gradient(to right, var(--bg), transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      <div
        className="marquee-mask marquee-mask-right"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          right: 0,
          background: "linear-gradient(to left, var(--bg), transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <div className="marquee-track" style={{ gap: "0" }}>
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <div
            key={i}
            className="font-display"
            style={{
              fontSize: "clamp(28px, 3.5vw, 48px)",
              letterSpacing: "0.15em",
              color: i % 2 === 0 ? "var(--text-primary)" : "transparent",
              WebkitTextStroke: i % 2 === 0 ? "none" : "1px var(--text-muted)",
              whiteSpace: "nowrap",
              padding: "0 clamp(20px, 3vw, 40px)",
              display: "flex",
              alignItems: "center",
              gap: "clamp(20px, 3vw, 40px)",
              opacity: 0.5,
            }}
          >
            {item}
            <span style={{ color: "var(--gold)", fontSize: "0.4em", opacity: 0.6 }}>◆</span>
          </div>
        ))}
      </div>

      <style>{`
        .marquee-mask {
          width: 120px;
        }
        @media (max-width: 768px) {
          .marquee-mask {
            width: 40px !important;
          }
        }
      `}</style>
    </div>
  );
}
