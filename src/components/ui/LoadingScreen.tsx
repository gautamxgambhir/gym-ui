"use client";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress bar
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + Math.random() * 18 + 5;
      });
    }, 80);

    const timer = setTimeout(() => {
      setHidden(true);
    }, 1800);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  return (
    <div
      id="loading-screen"
      className={hidden ? "hidden" : ""}
      style={{ position: "fixed", inset: 0, zIndex: 9999, background: "#080808", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "32px", transition: "opacity 0.6s ease, visibility 0.6s ease" }}
    >
      {/* Logo */}
      <div style={{ textAlign: "center" }}>
        <div className="font-display" style={{ fontSize: "clamp(36px,6vw,64px)", letterSpacing: "0.15em", color: "#f5f5f5", lineHeight: 1 }}>
          IRON<span style={{ color: "#e19700" }}>VAULT</span>
        </div>
        <div style={{ fontSize: "0.65rem", letterSpacing: "0.4em", color: "#555", textTransform: "uppercase", marginTop: "6px" }}>
          Fitness & Performance
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ width: "200px", height: "1px", background: "rgba(255,255,255,0.1)", borderRadius: "100px", overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: `${Math.min(progress, 100)}%`,
            background: "linear-gradient(90deg, #f5b800, #e19700)",
            borderRadius: "100px",
            transition: "width 0.1s ease",
            boxShadow: "0 0 12px rgba(225,151,0,0.6)",
          }}
        />
      </div>

      {/* Loading text */}
      <div style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "#444", textTransform: "uppercase" }}>
        Loading Experience
      </div>
    </div>
  );
}
