"use client";

import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

const p = PRODUCTS[0];

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        style={{
          minHeight: "92vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, #080808 0%, #0f0f0f 60%, #12100e 100%)",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            right: "5%",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(232,93,4,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: "30%",
            width: 400,
            height: 300,
            background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center", padding: "80px 24px" }}>
          {/* Left — text */}
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
              {p.certifications.map((c) => (
                <span
                  key={c}
                  style={{
                    background: "rgba(59,130,246,0.12)",
                    border: "1px solid rgba(59,130,246,0.3)",
                    color: "#93c5fd",
                    fontSize: "0.6rem",
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    padding: "4px 10px",
                    borderRadius: 2,
                    textTransform: "uppercase",
                  }}
                >
                  {c}
                </span>
              ))}
            </div>

            <h1
              style={{
                fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                marginBottom: 8,
              }}
            >
              Tesla{" "}
              <span style={{ color: "var(--accent)" }}>EXPLR9</span>
            </h1>
            <p
              style={{
                fontSize: "1rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--muted)",
                marginBottom: 20,
              }}
            >
              {p.tagline}
            </p>
            <p style={{ fontSize: "1rem", color: "var(--muted)", lineHeight: 1.75, maxWidth: 460, marginBottom: 36 }}>
              {p.description}
            </p>

            {/* Stats */}
            <div style={{ display: "flex", gap: 32, marginBottom: 40, flexWrap: "wrap" }}>
              {[
                { val: '6.78"', label: "Display" },
                { val: "8300", label: "mAh Battery" },
                { val: "64MP", label: "Camera" },
                { val: "8GB", label: "RAM" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--text)" }}>{s.val}</div>
                  <div style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)" }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/shop/explr9" className="btn-primary">
                Buy Now — $299
              </Link>
              <Link href="#features" className="btn-outline">
                See Features
              </Link>
            </div>
          </div>

          {/* Right — real product image */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div
              style={{
                position: "relative",
                width: 300,
                height: 540,
                borderRadius: 24,
                overflow: "hidden",
                boxShadow: "0 40px 80px rgba(0,0,0,0.7), 0 0 60px rgba(232,93,4,0.1)",
              }}
            >
              <Image
                src={p.image}
                alt="Tesla EXPLR9"
                fill
                style={{ objectFit: "contain" }}
                sizes="300px"
                priority
              />
              {/* Cert overlay */}
              <div style={{ position: "absolute", bottom: 16, left: 0, right: 0, display: "flex", gap: 6, justifyContent: "center" }}>
                {p.certifications.map((c) => (
                  <span key={c} style={{ background: "rgba(59,130,246,0.9)", color: "#fff", fontSize: "0.52rem", fontWeight: 800, letterSpacing: "0.08em", padding: "3px 8px", borderRadius: 2 }}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .hero-grid { grid-template-columns: 1fr !important; }
            .hero-phone { display: none !important; }
          }
        `}</style>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="section" style={{ backgroundColor: "var(--bg2)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 12 }}>
              Built Different
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, letterSpacing: "-0.02em" }}>
              All Terrain. Zero Compromise.
            </h2>
            <p style={{ color: "var(--muted)", fontSize: "1rem", marginTop: 12, maxWidth: 520, margin: "12px auto 0" }}>
              The Tesla EXPLR9 can endure extreme weather, falls, and immersion — where other phones quit.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {p.features.map((f) => (
              <div
                key={f.title}
                className="card"
                style={{ padding: "28px 24px", transition: "border-color 0.2s" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.borderColor = "rgba(232,93,4,0.3)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)")}
              >
                <div style={{ fontSize: "2rem", marginBottom: 14 }}>{f.icon}</div>
                <div style={{ fontWeight: 700, fontSize: "0.95rem", letterSpacing: "0.04em", marginBottom: 8 }}>{f.title}</div>
                <p style={{ fontSize: "0.83rem", color: "var(--muted)", lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VIDEO ── */}
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 10 }}>
              See It in Action
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)", fontWeight: 900 }}>Watch the EXPLR9</h2>
            <p style={{ color: "var(--muted)", fontSize: "0.95rem", marginTop: 10 }}>
              Real-world tests, drop survival, and all-terrain performance.
            </p>
          </div>
          <div
            style={{
              position: "relative",
              width: "100%",
              paddingBottom: "56.25%",
              background: "#111",
              borderRadius: 16,
              border: "1px solid var(--border)",
              overflow: "hidden",
              boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
            }}
          >
            <iframe
              src="https://www.youtube.com/embed/qxe5kKzuvZY"
              title="Tesla EXPLR9 Official Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
            />
          </div>
        </div>
      </section>

      {/* ── BATTERY & STORAGE ── */}
      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start" }}>
            {/* Battery */}
            <div>
              <div style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 10 }}>
                Power
              </div>
              <h2 style={{ fontSize: "1.8rem", fontWeight: 900, marginBottom: 8 }}>8300 mAh Battery</h2>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: 28 }}>Multi-day power for the longest expeditions.</p>
              <div style={{ display: "flex", gap: 24 }}>
                {p.battery.map((b) => (
                  <div
                    key={b.label}
                    className="card"
                    style={{ padding: "20px 20px", textAlign: "center", flex: 1 }}
                  >
                    <div style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--accent)" }}>{b.stat}</div>
                    <div style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginTop: 4 }}>{b.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Storage */}
            <div>
              <div style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent2, #3b82f6)", marginBottom: 10 }}>
                Storage
              </div>
              <h2 style={{ fontSize: "1.8rem", fontWeight: 900, marginBottom: 8 }}>Store Everything</h2>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: 28 }}>Photos, videos, music, and files — your whole digital life.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {p.storage.map((s) => (
                  <div
                    key={s}
                    style={{ display: "flex", alignItems: "center", gap: 12, fontSize: "0.85rem", color: "var(--text)" }}
                  >
                    <span style={{ color: "var(--accent)", fontWeight: 800, fontSize: "0.7rem" }}>✓</span>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SPECS ── */}
      <section id="specs" className="section" style={{ backgroundColor: "var(--bg2)" }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <div style={{ marginBottom: 40 }}>
            <div style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 10 }}>
              Technical
            </div>
            <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 900 }}>Full Specifications</h2>
          </div>
          <div className="card" style={{ overflow: "hidden" }}>
            {p.specs.map((s, i) => (
              <div
                key={s.label}
                style={{
                  display: "grid",
                  gridTemplateColumns: "200px 1fr",
                  padding: "16px 24px",
                  borderBottom: i < p.specs.length - 1 ? "1px solid var(--border)" : "none",
                  gap: 16,
                }}
              >
                <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--muted)", letterSpacing: "0.04em" }}>{s.label}</span>
                <span style={{ fontSize: "0.85rem", color: "var(--text)", fontWeight: 500 }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONNECTIVITY ── */}
      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          <div style={{ marginBottom: 40 }}>
            <div style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent2, #3b82f6)", marginBottom: 10 }}>
              Connect Anywhere
            </div>
            <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 900 }}>Dual SIM + Fully Unlocked</h2>
            <p style={{ color: "var(--muted)", marginTop: 8, fontSize: "0.9rem" }}>
              3-card slot: 2 Nano SIMs + MicroSD. Works on all major US carriers.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 40 }}>
            {p.connectivity.map((c) => (
              <div key={c.label} className="card" style={{ padding: "16px 18px" }}>
                <div style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>{c.label}</div>
                <div style={{ fontSize: "0.85rem", color: "var(--text)", fontWeight: 600 }}>{c.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CARRIERS ── */}
      <section id="carriers" className="section" style={{ backgroundColor: "var(--bg2)" }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 10 }}>
              Compatibility
            </div>
            <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 900 }}>Works on Major US Carriers</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 10 }}>
            {p.carriers.map((c) => (
              <div
                key={c.name}
                className="card"
                style={{
                  padding: "14px 16px",
                  textAlign: "center",
                  borderColor: c.compatible ? "rgba(34,197,94,0.25)" : "rgba(239,68,68,0.2)",
                  backgroundColor: c.compatible ? "rgba(34,197,94,0.05)" : "rgba(239,68,68,0.04)",
                }}
              >
                <div style={{ fontSize: "0.8rem", fontWeight: 700, color: c.compatible ? "#86efac" : "#fca5a5" }}>
                  {c.compatible ? "✓" : "✗"}
                </div>
                <div style={{ fontSize: "0.8rem", color: c.compatible ? "var(--text)" : "var(--muted)", marginTop: 4, fontWeight: 600 }}>
                  {c.name}
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: 16, textAlign: "center" }}>
            Not compatible with US Cellular. Check compatibility before purchasing.
          </p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, marginBottom: 16 }}>
            Ready for the edge?
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "1rem", marginBottom: 36, maxWidth: 480, margin: "0 auto 36px" }}>
            The Tesla EXPLR9 — your toughest companion in any terrain.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/shop/explr9" className="btn-primary" style={{ fontSize: "0.9rem", padding: "16px 36px" }}>
              Buy Now — $299
            </Link>
            <Link href="/shop" className="btn-outline" style={{ fontSize: "0.9rem", padding: "16px 36px" }}>
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
