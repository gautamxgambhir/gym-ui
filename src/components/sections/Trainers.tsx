"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { InstagramIcon, XIcon } from "@/components/ui/SocialIcons";

const trainers = [
  {
    name: "Marcus Johnson",
    specialty: "Strength & Conditioning",
    image: "/images/trainer_1.png",
    bio: "Former D1 athlete. 12 years coaching elite athletes and everyday warriors.",
    instagram: "#",
    twitter: "#",
  },
  {
    name: "Sofia Reynolds",
    specialty: "HIIT & Fat Loss",
    image: "/images/trainer_2.png",
    bio: "Certified sports nutritionist. Specializes in body recomposition programs.",
    instagram: "#",
    twitter: "#",
  },
  {
    name: "Kenji Takahashi",
    specialty: "Bodybuilding & Hypertrophy",
    image: "/images/trainer_3.png",
    bio: "IFBB Pro coach. Helped 200+ clients step on stage with confidence.",
    instagram: "#",
    twitter: "#",
  },
  {
    name: "Isabella Cruz",
    specialty: "Functional Movement",
    image: "/images/trainer_4.png",
    bio: "Physical therapy background. Movement-first approach for longevity.",
    instagram: "#",
    twitter: "#",
  },
];

export default function Trainers() {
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
      id="trainers"
      ref={sectionRef}
      className="section-pad"
      style={{ background: "var(--bg-secondary)", position: "relative" }}
    >
      <div className="container-xl">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="overline" style={{ marginBottom: "16px" }}>
            Our Team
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
            MEET YOUR <span className="text-gold-gradient">COACHES</span>
          </h2>
          <p
            style={{
              maxWidth: "480px",
              margin: "0 auto",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              color: "var(--text-secondary)",
            }}
          >
            Handpicked from the best. Each coach brings world-class credentials
            and an unwavering passion for your success.
          </p>
        </div>

        {/* Trainer Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}
          className="trainers-grid"
        >
          {trainers.map((trainer, i) => (
            <div
              key={trainer.name}
              style={{
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                position: "relative",
                aspectRatio: "3 / 4",
                cursor: "pointer",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.1}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.1}s`,
              }}
              className="trainer-card"
            >
              {/* Image */}
              <Image
                src={trainer.image}
                alt={trainer.name}
                fill
                style={{
                  objectFit: "cover",
                  transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1)",
                }}
              />

              {/* Dark gradient overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 40%, transparent 60%)",
                  zIndex: 1,
                }}
              />

              {/* Gold top accent line */}
              <div
                className="trainer-accent"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background:
                    "linear-gradient(90deg, transparent, var(--gold), transparent)",
                  zIndex: 2,
                  opacity: 0,
                  transition: "opacity 0.4s ease",
                }}
              />

              {/* Bottom info */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "28px 24px",
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "#e19700",
                    marginBottom: "6px",
                  }}
                >
                  {trainer.specialty}
                </div>
                <h3
                  className="font-display"
                  style={{
                    fontSize: "clamp(24px, 2.5vw, 32px)",
                    color: "#f5f5f5",
                    letterSpacing: "0.06em",
                    lineHeight: 1,
                    marginBottom: "8px",
                  }}
                >
                  {trainer.name.toUpperCase()}
                </h3>

                {/* Bio & Social - reveals on hover */}
                <div
                  className="trainer-bio"
                  style={{
                    maxHeight: 0,
                    overflow: "hidden",
                    transition:
                      "max-height 0.5s cubic-bezier(0.16,1,0.3,1), opacity 0.4s ease",
                    opacity: 0,
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.8rem",
                      lineHeight: 1.5,
                      color: "rgba(245,245,245,0.6)",
                      marginBottom: "14px",
                      marginTop: "4px",
                    }}
                  >
                    {trainer.bio}
                  </p>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <a
                      href={trainer.instagram}
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        border: "1px solid rgba(255,255,255,0.15)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "rgba(245,245,245,0.6)",
                        transition: "all 0.2s ease",
                        textDecoration: "none",
                      }}
                    >
                      <InstagramIcon size={14} />
                    </a>
                    <a
                      href={trainer.twitter}
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        border: "1px solid rgba(255,255,255,0.15)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "rgba(245,245,245,0.6)",
                        transition: "all 0.2s ease",
                        textDecoration: "none",
                      }}
                    >
                      <XIcon size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .trainer-card:hover img { transform: scale(1.08); }
        .trainer-card:hover .trainer-accent { opacity: 1 !important; }
        .trainer-card:hover .trainer-bio {
          max-height: 200px !important;
          opacity: 1 !important;
        }
        .trainer-card:hover a:hover {
          border-color: var(--gold) !important;
          color: var(--gold) !important;
        }
        @media (max-width: 900px) {
          .trainers-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 500px) {
          .trainers-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          .trainer-bio {
            max-height: 200px !important;
            opacity: 1 !important;
          }
          .trainer-accent {
            opacity: 1 !important;
          }
        }
      `}</style>
    </section>
  );
}
