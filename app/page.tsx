"use client";

import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/lib/products";
import { ScrollCanvas } from "@/components/ScrollCanvas";

const p = PRODUCTS[0];

/* ── Glassmorphism token (mirrors globals.css) ── */
const glass: React.CSSProperties = {
  background: "rgba(13, 15, 18, 0.70)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  border: "1px solid rgba(255, 255, 255, 0.10)",
  borderRadius: 16,
};

export default function Home() {
  /* ScrollCanvas handles its own RAF + lerp internally */

  return (
    <>
      {/* ════════════════════════════════════════════════
          Live Three.js 3D scene — scroll-driven, no video file needed
          ════════════════════════════════════════════════ */}
      <ScrollCanvas />

      {/* ════════════════════════════════════════════════
          HERO — Rule 4: glassmorphism overlay
          ════════════════════════════════════════════════ */}
      <section style={{ paddingTop: 32, paddingBottom: 0 }}>
        <div className="container">
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20, alignItems: "stretch" }}
            className="hero-grid"
          >
            {/* Left glass card */}
            <div
              style={{
                ...glass,
                padding: "44px 40px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: 360,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 18, flexWrap: "wrap" }}>
                  {p.certifications.map((c) => (
                    <span
                      key={c}
                      style={{
                        background: "rgba(29,110,245,0.25)",
                        border: "1px solid rgba(29,110,245,0.4)",
                        color: "#93c5fd",
                        fontSize: "0.58rem",
                        fontWeight: 800,
                        letterSpacing: "0.12em",
                        padding: "3px 10px",
                        borderRadius: 4,
                        textTransform: "uppercase",
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <h1
                  style={{
                    fontSize: "clamp(1.9rem, 4vw, 2.8rem)",
                    fontWeight: 900,
                    lineHeight: 1.08,
                    letterSpacing: "-0.02em",
                    color: "#f0f2f5",
                    marginBottom: 14,
                  }}
                >
                  The Best<br />Rugged Phone<br />Collection
                </h1>
                <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.55)", marginBottom: 30, maxWidth: 360, lineHeight: 1.7 }}>
                  Military-grade certified. IP68/IP69K rated. 8300 mAh. Built for explorers who refuse to stay within limits.
                </p>
                <Link href="/shop/explr9" className="btn-outline">
                  Shop Now
                </Link>
              </div>

              {/* Floating phone images */}
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  bottom: 0,
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 10,
                  paddingRight: 20,
                  pointerEvents: "none",
                }}
              >
                <div style={{ position: "relative", width: 115, height: 210 }}>
                  <Image src={p.gallery[0]} alt="EXPLR9 front" fill style={{ objectFit: "contain", objectPosition: "bottom" }} sizes="115px" priority />
                </div>
                <div style={{ position: "relative", width: 115, height: 175 }}>
                  <Image src={p.gallery[1]} alt="EXPLR9 back" fill style={{ objectFit: "contain", objectPosition: "bottom" }} sizes="115px" priority />
                </div>
              </div>
            </div>

            {/* Right: stacked dark glass category cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { label: "EXPLR9", imgIdx: 0 },
                { label: "All Models", imgIdx: 1 },
              ].map(({ label, imgIdx }) => (
                <Link
                  key={label}
                  href="/shop"
                  style={{
                    ...glass,
                    background: "rgba(13, 27, 46, 0.80)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flex: 1,
                    padding: "24px 20px",
                    textDecoration: "none",
                    overflow: "hidden",
                    minHeight: 160,
                  }}
                >
                  <span style={{ color: "#f0f2f5", fontWeight: 700, fontSize: "1rem" }}>{label}</span>
                  <div style={{ position: "relative", width: 70, height: 115 }}>
                    <Image src={p.gallery[imgIdx]} alt={label} fill style={{ objectFit: "contain" }} sizes="70px" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          PROMO BANNER — glass over the video
          ════════════════════════════════════════════════ */}
      <section style={{ paddingTop: 24, paddingBottom: 0 }}>
        <div className="container">
          <div
            style={{
              ...glass,
              background: "rgba(29, 110, 245, 0.25)",
              border: "1px solid rgba(29, 110, 245, 0.35)",
              padding: "44px 36px",
              textAlign: "center",
            }}
          >
            <h2 style={{ color: "#fff", fontWeight: 800, fontSize: "clamp(1.3rem, 3vw, 1.9rem)", marginBottom: 12 }}>
              Special Offer · EXPLR9 Rugged Smartphone
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.9rem", maxWidth: 560, margin: "0 auto 28px", lineHeight: 1.7 }}>
              MIL-STD-810H certified, IP68/IP69K waterproof, 8300 mAh battery — now $100 off. Limited time.
            </p>
            <Link href="/shop/explr9" className="btn-primary">
              Buy Now — $299
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          CATEGORY GRID
          ════════════════════════════════════════════════ */}
      <section style={{ paddingTop: 24, paddingBottom: 48 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="cat-grid">
            {[
              { label: "Rugged", imgIdx: 2 },
              { label: "Accessories", imgIdx: 3 },
              { label: "Cases", imgIdx: 4 },
            ].map(({ label, imgIdx }) => (
              <Link
                key={label}
                href="/shop"
                style={{
                  ...glass,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "24px 20px",
                  textDecoration: "none",
                  minHeight: 130,
                  overflow: "hidden",
                }}
              >
                <span style={{ fontWeight: 700, fontSize: "1rem", color: "#f0f2f5" }}>{label}</span>
                <div style={{ position: "relative", width: 90, height: 90 }}>
                  <Image src={p.gallery[imgIdx]} alt={label} fill style={{ objectFit: "contain" }} sizes="90px" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          FEATURES — Rule 4: glass cards
          ════════════════════════════════════════════════ */}
      <section id="features" className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#1d6ef5", marginBottom: 10 }}>
              Built Different
            </p>
            <h2 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", fontWeight: 900, color: "#f0f2f5", letterSpacing: "-0.02em" }}>
              All Terrain. Zero Compromise.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.9rem", marginTop: 10, maxWidth: 500, margin: "10px auto 0", lineHeight: 1.7 }}>
              Endures extreme weather, drops, and full immersion — where other phones quit.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 16 }}>
            {p.features.map((f) => (
              <div key={f.title} style={{ ...glass, padding: "28px 22px" }}>
                <div style={{ fontSize: "1.9rem", marginBottom: 14 }}>{f.icon}</div>
                <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "#f0f2f5", marginBottom: 7 }}>{f.title}</div>
                <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          VIDEO EMBED
          ════════════════════════════════════════════════ */}
      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#1d6ef5", marginBottom: 10 }}>
              See It in Action
            </p>
            <h2 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)", fontWeight: 900, color: "#f0f2f5" }}>
              Watch the EXPLR9
            </h2>
          </div>
          <div
            style={{
              ...glass,
              position: "relative",
              width: "100%",
              paddingBottom: "56.25%",
              overflow: "hidden",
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

      {/* ════════════════════════════════════════════════
          BATTERY & STORAGE
          ════════════════════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start" }} className="two-col">
            <div>
              <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#1d6ef5", marginBottom: 8 }}>
                Power
              </p>
              <h2 style={{ fontSize: "1.7rem", fontWeight: 900, color: "#f0f2f5", marginBottom: 8 }}>8300 mAh Battery</h2>
              <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.88rem", marginBottom: 24, lineHeight: 1.65 }}>
                Multi-day power for the longest expeditions.
              </p>
              <div style={{ display: "flex", gap: 14 }}>
                {p.battery.map((b) => (
                  <div key={b.label} style={{ ...glass, padding: "18px 14px", textAlign: "center", flex: 1 }}>
                    <div style={{ fontSize: "1.3rem", fontWeight: 900, color: "#1d6ef5" }}>{b.stat}</div>
                    <div style={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginTop: 4 }}>{b.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#1d6ef5", marginBottom: 8 }}>
                Storage
              </p>
              <h2 style={{ fontSize: "1.7rem", fontWeight: 900, color: "#f0f2f5", marginBottom: 8 }}>Store Everything</h2>
              <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.88rem", marginBottom: 24, lineHeight: 1.65 }}>
                Photos, videos, music, and files — your whole digital life.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {p.storage.map((s) => (
                  <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.85rem", color: "rgba(255,255,255,0.75)" }}>
                    <span style={{ color: "#1d6ef5", fontWeight: 800 }}>✓</span>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          SPECS — glass table
          ════════════════════════════════════════════════ */}
      <section id="specs" className="section">
        <div className="container" style={{ maxWidth: 780 }}>
          <div style={{ marginBottom: 36 }}>
            <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#1d6ef5", marginBottom: 8 }}>
              Technical
            </p>
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 900, color: "#f0f2f5" }}>Full Specifications</h2>
          </div>
          <div style={{ ...glass, overflow: "hidden" }}>
            {p.specs.map((s, i) => (
              <div
                key={s.label}
                style={{
                  display: "grid",
                  gridTemplateColumns: "190px 1fr",
                  padding: "15px 22px",
                  borderBottom: i < p.specs.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  gap: 16,
                }}
              >
                <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "rgba(255,255,255,0.4)" }}>{s.label}</span>
                <span style={{ fontSize: "0.83rem", color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          CARRIERS
          ════════════════════════════════════════════════ */}
      <section id="carriers" className="section">
        <div className="container" style={{ maxWidth: 700 }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#1d6ef5", marginBottom: 8 }}>
              Compatibility
            </p>
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 900, color: "#f0f2f5" }}>Works on Major US Carriers</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: 10 }}>
            {p.carriers.map((c) => (
              <div
                key={c.name}
                style={{
                  ...glass,
                  padding: "14px 12px",
                  textAlign: "center",
                  borderColor: c.compatible ? "rgba(34,197,94,0.2)" : "rgba(239,68,68,0.15)",
                  background: c.compatible ? "rgba(34,197,94,0.06)" : "rgba(239,68,68,0.05)",
                }}
              >
                <div style={{ fontSize: "0.85rem", fontWeight: 700, color: c.compatible ? "#4ade80" : "#f87171" }}>
                  {c.compatible ? "✓" : "✗"}
                </div>
                <div style={{ fontSize: "0.78rem", color: c.compatible ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.35)", marginTop: 4, fontWeight: 600 }}>
                  {c.name}
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: "0.73rem", color: "rgba(255,255,255,0.3)", marginTop: 14, textAlign: "center" }}>
            Not compatible with US Cellular. Check compatibility before purchasing.
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          CTA — glass checkout panel
          ════════════════════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <div style={{ ...glass, padding: "60px 40px", textAlign: "center", maxWidth: 640, margin: "0 auto" }}>
            <h2 style={{ fontSize: "clamp(1.7rem, 3.5vw, 2.5rem)", fontWeight: 900, color: "#f0f2f5", marginBottom: 14, letterSpacing: "-0.02em" }}>
              Ready for the edge?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.95rem", marginBottom: 36, lineHeight: 1.7 }}>
              The Tesla EXPLR9 — your toughest companion in any terrain.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/shop/explr9" className="btn-primary" style={{ fontSize: "0.9rem", padding: "14px 36px" }}>
                Buy Now — $299
              </Link>
              <Link href="/shop" className="btn-outline" style={{ fontSize: "0.9rem", padding: "14px 36px" }}>
                View All Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .two-col   { grid-template-columns: 1fr !important; }
          .cat-grid  { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
