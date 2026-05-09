"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Shield,
  Zap,
  Layout,
  Globe,
  ChevronRight,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div
      style={{
        background: "#0f1120",
        color: "#e2e8f0",
        minHeight: "100vh",
        fontFamily: "var(--font-geist-sans), sans-serif",
      }}
    >
      {/* NAVBAR */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 8%",
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(15, 17, 32, 0.8)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ display: "flex", gap: 3 }}>
            <div
              style={{
                width: 8,
                height: 8,
                background: "#6366f1",
                borderRadius: 3,
              }}
            />
            <div
              style={{
                width: 8,
                height: 8,
                background: "#818cf8",
                borderRadius: 3,
                marginTop: 3,
              }}
            />
          </div>
          <span
            style={{ fontWeight: 800, fontSize: 20, letterSpacing: "-0.5px" }}
          >
            BitVista
          </span>
        </div>

        <div
          style={{ display: "flex", gap: 32, fontSize: 14, fontWeight: 500 }}
        >
          <Link
            href="#features"
            style={{ color: "#94a3b8", textDecoration: "none" }}
          >
            Features
          </Link>
          <Link
            href="#solutions"
            style={{ color: "#94a3b8", textDecoration: "none" }}
          >
            Solutions
          </Link>
          <Link
            href="#pricing"
            style={{ color: "#94a3b8", textDecoration: "none" }}
          >
            Pricing
          </Link>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Link
            href="/login"
            style={{
              color: "#e2e8f0",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Login
          </Link>
          <Link
            href="/dashboard"
            style={{
              background: "#6366f1",
              color: "#fff",
              padding: "10px 20px",
              borderRadius: 10,
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 600,
              boxShadow: "0 4px 20px rgba(99, 102, 241, 0.3)",
            }}
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        style={{
          padding: "100px 8% 60px",
          textAlign: "center",
          position: "relative",
        }}
      >
        {/* Abstract background glow */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 600,
            height: 600,
            background:
              "radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(15, 17, 32, 0) 70%)",
            zIndex: 0,
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(99, 102, 241, 0.1)",
              padding: "6px 14px",
              borderRadius: 99,
              color: "#818cf8",
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 24,
              border: "1px solid rgba(99, 102, 241, 0.2)",
            }}
          >
            <Zap size={14} /> New: BitVista AI 2.0 is live
          </div>

          <h1
            style={{
              fontSize: "clamp(40px, 6vw, 72px)",
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: 24,
              letterSpacing: "-2px",
              background: "linear-gradient(180deg, #fff 0%, #94a3b8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Transform Your Business <br /> with Intelligent Insights
          </h1>

          <p
            style={{
              fontSize: 18,
              color: "#94a3b8",
              maxWidth: 600,
              margin: "0 auto 40px",
              lineHeight: 1.6,
            }}
          >
            The all-in-one platform for modern companies. Track analytics,
            manage customers, and grow your revenue with our AI-powered
            dashboard.
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
            <Link
              href="/dashboard"
              style={{
                background: "#6366f1",
                color: "#fff",
                padding: "16px 32px",
                borderRadius: 12,
                textDecoration: "none",
                fontSize: 16,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              Try Free Trial <ArrowRight size={18} />
            </Link>
            <Link
              href="#demo"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                color: "#fff",
                padding: "16px 32px",
                borderRadius: 12,
                textDecoration: "none",
                fontSize: 16,
                fontWeight: 700,
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              Watch Demo
            </Link>
          </div>
        </div>

        {/* Dashboard Preview Mockup */}
        <div
          style={{
            marginTop: 80,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)",
            padding: "12px",
            borderRadius: 24,
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 40px 100px rgba(0,0,0,0.5)",
            maxWidth: 1000,
            margin: "80px auto 0",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              background: "#1a1d2e",
              borderRadius: 16,
              overflow: "hidden",
              aspectRatio: "16/9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#4b5563",
            }}
          >
            {/* Simple visual representation of dashboard structure */}
            <div style={{ display: "flex", width: "100%", height: "100%" }}>
              <div
                style={{
                  width: "20%",
                  borderRight: "1px solid rgba(255,255,255,0.05)",
                  padding: 20,
                }}
              >
                <div
                  style={{
                    height: 10,
                    background: "rgba(255,255,255,0.1)",
                    borderRadius: 5,
                    marginBottom: 15,
                  }}
                />
                <div
                  style={{
                    height: 10,
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: 5,
                    marginBottom: 10,
                  }}
                />
                <div
                  style={{
                    height: 10,
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: 5,
                    marginBottom: 10,
                  }}
                />
                <div
                  style={{
                    height: 10,
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: 5,
                    marginBottom: 10,
                  }}
                />
              </div>
              <div style={{ flex: 1, padding: 30 }}>
                <div style={{ display: "flex", gap: 15, marginBottom: 30 }}>
                  <div
                    style={{
                      flex: 1,
                      height: 80,
                      background: "rgba(255,255,255,0.05)",
                      borderRadius: 12,
                    }}
                  />
                  <div
                    style={{
                      flex: 1,
                      height: 80,
                      background: "rgba(255,255,255,0.05)",
                      borderRadius: 12,
                    }}
                  />
                  <div
                    style={{
                      flex: 1,
                      height: 80,
                      background: "rgba(255,255,255,0.05)",
                      borderRadius: 12,
                    }}
                  />
                </div>
                <div
                  style={{
                    height: 200,
                    background: "rgba(255,255,255,0.03)",
                    borderRadius: 12,
                    border: "1px dashed rgba(255,255,255,0.1)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section
        id="features"
        style={{ padding: "100px 8%", textAlign: "center" }}
      >
        <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 16 }}>
          Everything you need to scale
        </h2>
        <p style={{ color: "#94a3b8", marginBottom: 60 }}>
          Powerful tools to help you manage every aspect of your business.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 30,
          }}
        >
          {[
            {
              icon: BarChart3,
              title: "Real-time Analytics",
              desc: "Track every metric that matters to your growth in real-time.",
            },
            {
              icon: Shield,
              title: "Enterprise Security",
              desc: "Your data is protected with bank-grade encryption and security.",
            },
            {
              icon: Zap,
              title: "Lightning Fast",
              desc: "Built for speed, our dashboard handles millions of rows instantly.",
            },
            {
              icon: Layout,
              title: "Customizable UI",
              desc: "Tailor your experience with modular widgets and themes.",
            },
            {
              icon: Globe,
              title: "Global Reach",
              desc: "Scale your operations across multiple regions and currencies.",
            },
            {
              icon: ChevronRight,
              title: "API Integration",
              desc: "Connect BitVista to your favorite tools with our robust API.",
            },
          ].map((feature, i) => (
            <div
              key={i}
              style={{
                padding: 40,
                background: "#1a1d2e",
                borderRadius: 20,
                border: "1px solid rgba(255,255,255,0.05)",
                textAlign: "left",
                transition: "transform 0.3s ease",
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  background: "rgba(99, 102, 241, 0.1)",
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#6366f1",
                  marginBottom: 24,
                }}
              >
                <feature.icon size={24} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>
                {feature.title}
              </h3>
              <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.6 }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section style={{ padding: "80px 8% 100px" }}>
        <div
          style={{
            background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
            borderRadius: 30,
            padding: "60px 40px",
            textAlign: "center",
            color: "#fff",
          }}
        >
          <h2 style={{ fontSize: 40, fontWeight: 900, marginBottom: 20 }}>
            Ready to upgrade your workflow?
          </h2>
          <p style={{ fontSize: 18, marginBottom: 40, opacity: 0.9 }}>
            Join over 10,000 teams using BitVista to build better products.
          </p>
          <Link
            href="/dashboard"
            style={{
              background: "#fff",
              color: "#6366f1",
              padding: "16px 40px",
              borderRadius: 12,
              textDecoration: "none",
              fontSize: 16,
              fontWeight: 800,
              display: "inline-block",
            }}
          >
            Get Started Now — It&apos;s Free
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          padding: "60px 8%",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          display: "flex",
          justifyContent: "space-between",
          color: "#64748b",
          fontSize: 14,
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 20,
              color: "#e2e8f0",
            }}
          >
            <div style={{ display: "flex", gap: 3 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  background: "#6366f1",
                  borderRadius: 3,
                }}
              />
              <div
                style={{
                  width: 8,
                  height: 8,
                  background: "#818cf8",
                  borderRadius: 3,
                  marginTop: 3,
                }}
              />
            </div>
            <span style={{ fontWeight: 800, fontSize: 18 }}>BitVista</span>
          </div>
          <p>© 2026 BitVista Inc. All rights reserved.</p>
        </div>
        <div style={{ display: "flex", gap: 60 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span
              style={{ fontWeight: 700, color: "#e2e8f0", marginBottom: 8 }}
            >
              Product
            </span>
            <Link href="#" style={{ color: "inherit", textDecoration: "none" }}>
              Features
            </Link>
            <Link href="#" style={{ color: "inherit", textDecoration: "none" }}>
              Integrations
            </Link>
            <Link href="#" style={{ color: "inherit", textDecoration: "none" }}>
              Pricing
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span
              style={{ fontWeight: 700, color: "#e2e8f0", marginBottom: 8 }}
            >
              Resources
            </span>
            <Link href="#" style={{ color: "inherit", textDecoration: "none" }}>
              Documentation
            </Link>
            <Link href="#" style={{ color: "inherit", textDecoration: "none" }}>
              Help Center
            </Link>
            <Link href="#" style={{ color: "inherit", textDecoration: "none" }}>
              Community
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
