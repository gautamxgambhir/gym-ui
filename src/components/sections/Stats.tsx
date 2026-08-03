"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { number: 5000, suffix: "+", label: "Active Members", description: "Training with us daily" },
  { number: 42, suffix: "", label: "Expert Trainers", description: "Certified professionals" },
  { number: 1200, suffix: "+", label: "Transformations", description: "Lives changed forever" },
  { number: 8, suffix: "", label: "Years Strong", description: "Of excellence & growth" },
];

function StatItem({ stat, isLast }: { stat: typeof stats[0]; isLast: boolean }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTime: number;
    const duration = 2200;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * stat.number));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [started, stat.number]);

  return (
    <div
      ref={ref}
      style={{
        textAlign: "center",
        padding: "40px 20px",
        position: "relative",
        borderRight: !isLast ? "1px solid var(--border)" : "none",
        overflow: "hidden",
      }}
    >
      {/* Large faded number behind */}
      <div
        className="font-display"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "clamp(100px, 12vw, 200px)",
          color: "var(--text-primary)",
          opacity: 0.03,
          lineHeight: 1,
          whiteSpace: "nowrap",
          pointerEvents: "none",
        }}
      >
        {stat.number.toLocaleString()}
      </div>

      <div
        className="stat-number"
        style={{ marginBottom: "4px", position: "relative" }}
      >
        {count.toLocaleString()}
        <span style={{ color: "var(--gold)", fontSize: "0.6em" }}>{stat.suffix}</span>
      </div>
      <div
        style={{
          fontSize: "0.85rem",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: "var(--text-primary)",
          marginBottom: "6px",
          position: "relative",
        }}
      >
        {stat.label}
      </div>
      <div
        style={{
          fontSize: "0.78rem",
          color: "var(--text-muted)",
          position: "relative",
        }}
      >
        {stat.description}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section
      id="stats"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "var(--bg)",
      }}
    >
      {/* Top gradient divider */}
      <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, var(--border-strong), transparent)" }} />

      <div
        className="container-xl section-pad"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "0",
          position: "relative",
        }}
      >
        {stats.map((stat, i) => (
          <StatItem key={stat.label} stat={stat} isLast={i === stats.length - 1} />
        ))}
      </div>

      <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, var(--border-strong), transparent)" }} />

      <style>{`
        @media (max-width: 900px) {
          #stats .container-xl {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          #stats .container-xl > div {
            border-right: none !important;
            border-bottom: 1px solid var(--border);
          }
          #stats .container-xl > div:nth-child(odd) {
            border-right: 1px solid var(--border) !important;
          }
          #stats .container-xl > div:nth-last-child(-n+2) {
            border-bottom: none;
          }
        }
        @media (max-width: 480px) {
          #stats .container-xl {
            grid-template-columns: 1fr !important;
          }
          #stats .container-xl > div {
            border-right: none !important;
            border-bottom: 1px solid var(--border) !important;
          }
          #stats .container-xl > div:last-child {
            border-bottom: none !important;
          }
        }
      `}</style>
    </section>
  );
}
