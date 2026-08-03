"use client";
import { useEffect, useRef, useState } from "react";
import { Check, ArrowRight, Star } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: 49,
    period: "/month",
    description: "Perfect for beginners starting their fitness journey.",
    features: [
      "Full gym access (6AM–10PM)",
      "Locker & shower access",
      "2 group classes per week",
      "Basic fitness assessment",
      "Mobile app access",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: 89,
    period: "/month",
    description: "Our most popular plan for dedicated athletes.",
    features: [
      "24/7 unlimited gym access",
      "All group classes unlimited",
      "Monthly body composition scan",
      "Nutrition plan included",
      "Recovery zone access",
      "2 PT sessions per month",
      "Priority equipment booking",
    ],
    cta: "Go Pro",
    highlighted: true,
  },
  {
    name: "Elite",
    price: 149,
    period: "/month",
    description: "The ultimate premium fitness experience.",
    features: [
      "Everything in Pro, plus:",
      "8 PT sessions per month",
      "Dedicated personal coach",
      "Custom meal plans",
      "Full recovery suite access",
      "Spa & sauna included",
      "VIP member events",
      "Guest passes (2/month)",
    ],
    cta: "Go Elite",
    highlighted: false,
  },
];

export default function Membership() {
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
      id="membership"
      ref={sectionRef}
      className="section-pad"
      style={{ background: "var(--bg-secondary)", position: "relative" }}
    >
      <div className="container-xl">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="overline" style={{ marginBottom: "16px" }}>
            Membership Plans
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
            INVEST IN <span className="text-gold-gradient">YOURSELF</span>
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
            Transparent pricing. No hidden fees. Cancel anytime. Start with
            a 7-day free trial on any plan.
          </p>
        </div>

        {/* Pricing Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
            alignItems: "start",
          }}
          className="pricing-grid"
        >
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              style={{
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                position: "relative",
                opacity: visible ? 1 : 0,
                transform: visible
                  ? plan.highlighted
                    ? "translateY(-8px)"
                    : "translateY(0)"
                  : "translateY(30px)",
                transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.1}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.1}s`,
              }}
            >
              {/* Gold border for highlighted */}
              {plan.highlighted && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "var(--radius-lg)",
                    padding: "2px",
                    background:
                      "linear-gradient(135deg, var(--gold-light), var(--gold-dark))",
                    zIndex: 0,
                    pointerEvents: "none",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "calc(var(--radius-lg) - 2px)",
                      background: "var(--surface)",
                    }}
                  />
                </div>
              )}

              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  background: plan.highlighted ? "transparent" : "var(--surface)",
                  border: plan.highlighted
                    ? "none"
                    : "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)",
                  padding: "40px 32px",
                }}
              >
                {/* Most Popular badge */}
                {plan.highlighted && (
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "6px 14px",
                      borderRadius: "100px",
                      background:
                        "linear-gradient(135deg, var(--gold-light), var(--gold))",
                      color: "#000",
                      fontSize: "0.65rem",
                      fontWeight: 800,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      marginBottom: "20px",
                    }}
                  >
                    <Star size={10} fill="currentColor" />
                    Most Popular
                  </div>
                )}

                <h3
                  className="font-display"
                  style={{
                    fontSize: "2rem",
                    letterSpacing: "0.1em",
                    marginBottom: "6px",
                  }}
                >
                  {plan.name.toUpperCase()}
                </h3>

                <p
                  style={{
                    fontSize: "0.84rem",
                    color: "var(--text-secondary)",
                    marginBottom: "24px",
                  }}
                >
                  {plan.description}
                </p>

                {/* Price */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "4px",
                    marginBottom: "32px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--text-muted)",
                      fontWeight: 500,
                    }}
                  >
                    $
                  </span>
                  <span
                    className="font-display"
                    style={{ fontSize: "clamp(48px, 5vw, 64px)", lineHeight: 1 }}
                  >
                    {plan.price}
                  </span>
                  <span
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-muted)",
                      fontWeight: 500,
                    }}
                  >
                    {plan.period}
                  </span>
                </div>

                {/* Divider */}
                <div
                  style={{
                    height: "1px",
                    background: "var(--border)",
                    marginBottom: "24px",
                  }}
                />

                {/* Features */}
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                    marginBottom: "32px",
                  }}
                >
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        fontSize: "0.85rem",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <div
                        style={{
                          width: "20px",
                          height: "20px",
                          borderRadius: "50%",
                          background: plan.highlighted
                            ? "var(--gold-subtle)"
                            : "var(--surface-2)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          color: plan.highlighted
                            ? "var(--gold)"
                            : "var(--text-muted)",
                        }}
                      >
                        <Check size={12} />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={plan.highlighted ? "btn-gold" : "btn-ghost"}
                  style={{ width: "100%", padding: "16px" }}
                >
                  {plan.cta}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .pricing-grid {
            grid-template-columns: 1fr !important;
            max-width: 480px !important;
            margin: 0 auto !important;
          }
        }
      `}</style>
    </section>
  );
}
