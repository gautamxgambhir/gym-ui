"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, ArrowLeft, ArrowRight, Check } from "lucide-react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  const update = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const passwordStrength = (() => {
    const p = formData.password;
    if (p.length === 0) return { level: 0, label: "" };
    if (p.length < 6) return { level: 1, label: "Weak", color: "#ef4444" };
    if (p.length < 10 || !/[A-Z]/.test(p) || !/[0-9]/.test(p))
      return { level: 2, label: "Medium", color: "#f59e0b" };
    return { level: 3, label: "Strong", color: "#22c55e" };
  })();

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "16px 20px",
    background: "var(--surface-2)",
    border: "1px solid var(--border)",
    borderRadius: "12px",
    fontSize: "0.9rem",
    fontWeight: 500,
    color: "var(--text-primary)",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "var(--gold)";
    e.currentTarget.style.boxShadow = "0 0 0 3px var(--gold-glow)";
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "var(--border)";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <div
      style={{
        minHeight: "100svh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        background: "var(--bg)",
      }}
      className="signup-layout"
    >
      {/* Left side — Form */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px",
          position: "relative",
        }}
      >
        {/* Back link */}
        <Link
          href="/"
          style={{
            position: "absolute",
            top: "32px",
            left: "32px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.8rem",
            fontWeight: 600,
            color: "var(--text-muted)",
            textDecoration: "none",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "var(--text-muted)")
          }
        >
          <ArrowLeft size={14} /> Back to home
        </Link>

        <div style={{ width: "100%", maxWidth: "460px" }}>
          {/* Logo */}
          <div style={{ marginBottom: "40px" }}>
            <Link href="/" style={{ textDecoration: "none" }}>
              <div
                className="font-display"
                style={{
                  fontSize: "1.6rem",
                  letterSpacing: "0.12em",
                  color: "var(--text-primary)",
                  lineHeight: 1,
                }}
              >
                IRON<span style={{ color: "#e19700" }}>VAULT</span>
              </div>
            </Link>
          </div>

          {/* Heading */}
          <h1
            className="font-display"
            style={{
              fontSize: "clamp(36px, 4vw, 48px)",
              letterSpacing: "0.04em",
              lineHeight: 1,
              marginBottom: "8px",
            }}
          >
            CREATE YOUR <span className="text-gold-gradient">ACCOUNT</span>
          </h1>
          <p
            style={{
              fontSize: "0.9rem",
              color: "var(--text-secondary)",
              marginBottom: "36px",
              lineHeight: 1.6,
            }}
          >
            Start your transformation today. Join 5,000+ members already
            training with IronVault.
          </p>

          {/* Social login */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
              marginBottom: "28px",
            }}
          >
            <button
              style={{
                padding: "14px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                fontSize: "0.82rem",
                fontWeight: 600,
                color: "var(--text-primary)",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--border-strong)";
                e.currentTarget.style.background = "var(--surface-2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.background = "var(--surface)";
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Google
            </button>
            <button
              style={{
                padding: "14px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                fontSize: "0.82rem",
                fontWeight: 600,
                color: "var(--text-primary)",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--border-strong)";
                e.currentTarget.style.background = "var(--surface-2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.background = "var(--surface)";
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.18 0-.36-.02-.53-.06-.06-.18-.1-.39-.1-.64 0-1.13.57-2.34 1.27-3.1.74-.82 2.02-1.48 2.99-1.53.06.18.1.4.1.68h-.003zm3.22 17.14c-.12.36-.24.7-.38 1.04-.53 1.24-1.3 2.43-2.38 3.39-1 .87-2.03 1.37-3.15 1.37-.73 0-1.3-.2-1.88-.42-.56-.22-1.15-.44-2-.44-.88 0-1.5.23-2.1.45-.56.22-1.1.42-1.78.45-1.1.04-2.17-.58-3.24-1.54-2.27-2.02-4-5.75-4-9.07 0-3.58 2.33-5.75 4.62-5.75.95 0 1.76.35 2.42.63.5.22.94.4 1.33.4.34 0 .76-.18 1.25-.4.73-.32 1.64-.73 2.72-.73 1.68 0 3.1.79 3.96 2.03-1.47.89-2.48 2.53-2.48 4.46 0 2.25 1.38 4.02 3.14 4.6z" />
              </svg>
              Apple
            </button>
          </div>

          {/* Divider */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "28px",
            }}
          >
            <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
            <span
              style={{
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--text-muted)",
              }}
            >
              Or sign up with email
            </span>
            <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            {/* Name row */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "14px",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: "8px",
                    color: "var(--text-secondary)",
                  }}
                >
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={(e) => update("firstName", e.target.value)}
                  required
                  style={inputStyle}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: "8px",
                    color: "var(--text-secondary)",
                  }}
                >
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={(e) => update("lastName", e.target.value)}
                  required
                  style={inputStyle}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "8px",
                  color: "var(--text-secondary)",
                }}
              >
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => update("email", e.target.value)}
                required
                style={inputStyle}
                onFocus={handleFocus}
                onBlur={handleBlur}
              />
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "8px",
                  color: "var(--text-secondary)",
                }}
              >
                Password
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={(e) => update("password", e.target.value)}
                  required
                  style={{ ...inputStyle, paddingRight: "48px" }}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "14px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--text-muted)",
                    display: "flex",
                    padding: "4px",
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {/* Password strength bar */}
              {formData.password.length > 0 && (
                <div style={{ marginTop: "10px" }}>
                  <div
                    style={{
                      display: "flex",
                      gap: "4px",
                      marginBottom: "6px",
                    }}
                  >
                    {[1, 2, 3].map((lvl) => (
                      <div
                        key={lvl}
                        style={{
                          flex: 1,
                          height: "3px",
                          borderRadius: "100px",
                          background:
                            passwordStrength.level >= lvl
                              ? passwordStrength.color
                              : "var(--border)",
                          transition: "background 0.3s ease",
                        }}
                      />
                    ))}
                  </div>
                  <div
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      color: passwordStrength.color,
                    }}
                  >
                    {passwordStrength.label}
                  </div>
                </div>
              )}
            </div>

            {/* Terms checkbox */}
            <label
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                cursor: "pointer",
                fontSize: "0.82rem",
                color: "var(--text-secondary)",
                lineHeight: 1.5,
              }}
            >
              <div
                onClick={() => setAgreed(!agreed)}
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "6px",
                  border: agreed
                    ? "none"
                    : "1.5px solid var(--border-strong)",
                  background: agreed
                    ? "linear-gradient(135deg, var(--gold-light), var(--gold))"
                    : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: "1px",
                  transition: "all 0.2s ease",
                  cursor: "pointer",
                }}
              >
                {agreed && <Check size={12} color="#000" strokeWidth={3} />}
              </div>
              <span>
                I agree to the{" "}
                <a
                  href="#"
                  style={{ color: "var(--gold)", textDecoration: "none", fontWeight: 600 }}
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="#"
                  style={{ color: "var(--gold)", textDecoration: "none", fontWeight: 600 }}
                >
                  Privacy Policy
                </a>
              </span>
            </label>

            <button
              type="submit"
              className="btn-gold"
              disabled={isLoading || !agreed}
              style={{
                width: "100%",
                padding: "16px",
                marginTop: "4px",
                opacity: isLoading || !agreed ? 0.6 : 1,
                cursor: !agreed ? "not-allowed" : "pointer",
              }}
            >
              {isLoading ? (
                <div
                  style={{
                    width: "18px",
                    height: "18px",
                    border: "2px solid rgba(0,0,0,0.2)",
                    borderTopColor: "#000",
                    borderRadius: "50%",
                    animation: "spin 0.6s linear infinite",
                  }}
                />
              ) : (
                <>
                  Create Account <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Login link */}
          <p
            style={{
              textAlign: "center",
              marginTop: "32px",
              fontSize: "0.85rem",
              color: "var(--text-secondary)",
            }}
          >
            Already have an account?{" "}
            <Link
              href="/login"
              style={{
                color: "var(--gold)",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>

      {/* Right side — Image */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
        }}
        className="signup-image"
      >
        <Image
          src="/images/facility_1.png"
          alt="Premium gym facility"
          fill
          style={{ objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.5) 100%)",
            zIndex: 1,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 70% 70%, rgba(225,151,0,0.1) 0%, transparent 60%)",
            zIndex: 1,
          }}
        />

        {/* Feature list on image */}
        <div
          style={{
            position: "absolute",
            bottom: "60px",
            left: "40px",
            right: "40px",
            zIndex: 2,
          }}
        >
          <div
            className="font-display"
            style={{
              fontSize: "clamp(20px, 2.5vw, 28px)",
              letterSpacing: "0.08em",
              color: "#f5f5f5",
              marginBottom: "24px",
            }}
          >
            YOUR MEMBERSHIP INCLUDES
          </div>
          {[
            "Full gym access with premium equipment",
            "Personalized training programs",
            "Nutrition guidance & meal plans",
            "Recovery suite access",
          ].map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "14px",
              }}
            >
              <div
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background: "rgba(225,151,0,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Check size={11} color="#e19700" strokeWidth={3} />
              </div>
              <span
                style={{
                  fontSize: "0.88rem",
                  color: "rgba(245,245,245,0.75)",
                  fontWeight: 500,
                }}
              >
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .signup-layout {
            grid-template-columns: 1fr !important;
          }
          .signup-image {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
