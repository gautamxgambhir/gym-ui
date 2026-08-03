"use client";
import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "What makes IronVault different from other gyms?",
    answer:
      "IronVault is a premium, members-only fitness club. We cap membership to protect quality. Our equipment is world-class (Rogue, Eleiko, Hammer Strength), our coaches hold national certifications, and our facility includes a full recovery suite — ice baths, saunas, compression therapy, and more.",
  },
  {
    question: "Can I try before I commit?",
    answer:
      "Absolutely. We offer a complimentary 3-day trial pass that includes full facility access, one group class, and a personal tour with a fitness consultant. No credit card required.",
  },
  {
    question: "What are the membership options?",
    answer:
      "We offer three tiers — Starter ($49/mo), Pro ($89/mo), and Elite ($149/mo). All plans are month-to-month with no lock-in contracts. You can pause, upgrade, or cancel anytime through your member portal.",
  },
  {
    question: "Do I need prior gym experience?",
    answer:
      "Not at all. Our coaching team works with everyone from complete beginners to professional athletes. Every new member receives a comprehensive fitness assessment and a starter program tailored to their level and goals.",
  },
  {
    question: "What are the facility hours?",
    answer:
      "Starter members have access from 6AM–10PM daily. Pro and Elite members enjoy 24/7 access with keycard entry. Our staffed hours are 6AM–9PM Monday through Friday, and 8AM–6PM on weekends.",
  },
  {
    question: "Is personal training included?",
    answer:
      "Pro members receive 2 personal training sessions per month. Elite members receive 8 sessions plus a dedicated personal coach. Additional sessions can be purchased at a member-discounted rate.",
  },
  {
    question: "What group classes do you offer?",
    answer:
      "We run 40+ classes weekly including HIIT, Olympic Lifting, Yoga, Spin, Boxing, and Mobility. Classes are led by specialist coaches and capped at 16 participants for quality instruction.",
  },
  {
    question: "Is there parking available?",
    answer:
      "Yes. We offer complimentary underground parking for all members. Elite members receive reserved spots. The facility is also accessible via major public transit routes.",
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
      id="faq"
      ref={sectionRef}
      className="section-pad"
      style={{ background: "var(--bg)", position: "relative" }}
    >
      <div
        className="container-xl"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.2fr",
          gap: "clamp(40px, 5vw, 80px)",
          alignItems: "start",
        }}
        id="faq-layout"
      >
        {/* Left side - heading */}
        <div
          style={{
            position: "sticky",
            top: "120px",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
          className="faq-heading"
        >
          <div className="overline" style={{ marginBottom: "16px" }}>
            FAQ
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(48px, 5vw, 72px)",
              lineHeight: 0.95,
              letterSpacing: "0.02em",
              marginBottom: "20px",
            }}
          >
            COMMON
            <br />
            <span className="text-gold-gradient">QUESTIONS</span>
          </h2>
          <p
            style={{
              fontSize: "0.95rem",
              lineHeight: 1.7,
              color: "var(--text-secondary)",
              maxWidth: "380px",
            }}
          >
            Everything you need to know about IronVault. Can&apos;t find
            what you&apos;re looking for? Reach out to our team.
          </p>
        </div>

        {/* Right side - accordion */}
        <div>
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                style={{
                  borderBottom: "1px solid var(--border)",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.05}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.05}s`,
                }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  style={{
                    width: "100%",
                    padding: "24px 0",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "16px",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    color: "var(--text-primary)",
                  }}
                >
                  <span
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      lineHeight: 1.4,
                      transition: "color 0.2s ease",
                      color: isOpen ? "var(--gold)" : "var(--text-primary)",
                    }}
                  >
                    {faq.question}
                  </span>
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      border: "1px solid var(--border-strong)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      transition: "all 0.3s ease",
                      transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      color: isOpen ? "var(--gold)" : "var(--text-muted)",
                      background: isOpen ? "var(--gold-subtle)" : "transparent",
                      borderColor: isOpen ? "var(--gold)" : "var(--border-strong)",
                    }}
                  >
                    <Plus size={14} />
                  </div>
                </button>

                {/* Content */}
                <div
                  className="accordion-content"
                  style={{
                    maxHeight: isOpen ? "300px" : "0px",
                    overflow: "hidden",
                    transition:
                      "max-height 0.5s cubic-bezier(0.16,1,0.3,1), padding 0.5s cubic-bezier(0.16,1,0.3,1)",
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.9rem",
                      lineHeight: 1.7,
                      color: "var(--text-secondary)",
                      paddingBottom: "24px",
                      maxWidth: "560px",
                    }}
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #faq-layout {
            grid-template-columns: 1fr !important;
          }
          .faq-heading {
            position: static !important;
          }
        }
      `}</style>
    </section>
  );
}
