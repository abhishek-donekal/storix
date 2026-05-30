"use client";

import { notFound } from "next/navigation";
import { getProduct, PRODUCTS } from "@/lib/products";
import { AddToCartButton } from "@/components/AddToCartButton";
import Image from "next/image";
import { useState, use } from "react";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const p = getProduct(slug);
  if (!p) notFound();

  return <ProductDetail product={p} />;
}

function ProductDetail({ product: p }: { product: NonNullable<ReturnType<typeof getProduct>> }) {
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="section">
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginBottom: 32 }}>
          <a href="/" style={{ color: "var(--muted)", textDecoration: "none" }}>Home</a>
          <span style={{ margin: "0 8px" }}>/</span>
          <a href="/shop" style={{ color: "var(--muted)", textDecoration: "none" }}>Shop</a>
          <span style={{ margin: "0 8px" }}>/</span>
          <span style={{ color: "var(--text)" }}>{p.name}</span>
        </div>

        {/* Product layout */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start", marginBottom: 80 }}>
          {/* Left — image gallery */}
          <div>
            {/* Main image */}
            <div
              style={{
                position: "relative",
                aspectRatio: "1",
                background: "#111",
                borderRadius: 12,
                border: "1px solid var(--border)",
                overflow: "hidden",
                marginBottom: 12,
              }}
            >
              <Image
                src={p.gallery[activeImg]}
                alt={`${p.brand} ${p.name} view ${activeImg + 1}`}
                fill
                style={{ objectFit: "contain", padding: "16px" }}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              {/* Cert badges overlay */}
              <div style={{ position: "absolute", top: 12, right: 12, display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
                {p.certifications.map((c) => (
                  <span key={c} style={{ background: "rgba(59,130,246,0.9)", color: "#fff", fontSize: "0.58rem", fontWeight: 800, letterSpacing: "0.08em", padding: "3px 8px", borderRadius: 2 }}>
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Thumbnail strip */}
            <div style={{ display: "flex", gap: 8 }}>
              {p.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  style={{
                    position: "relative",
                    width: 60,
                    height: 60,
                    background: "#111",
                    border: `2px solid ${activeImg === i ? "var(--accent)" : "var(--border)"}`,
                    borderRadius: 6,
                    overflow: "hidden",
                    cursor: "pointer",
                    flexShrink: 0,
                    padding: 0,
                  }}
                >
                  <Image
                    src={img}
                    alt={`View ${i + 1}`}
                    fill
                    style={{ objectFit: "contain", padding: "4px" }}
                    sizes="60px"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right — info */}
          <div>
            <div style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 6 }}>
              {p.brand}
            </div>
            <h1 style={{ fontSize: "2.4rem", fontWeight: 900, letterSpacing: "-0.02em", marginBottom: 6 }}>
              {p.name}
            </h1>
            <p style={{ fontSize: "0.9rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 20 }}>
              {p.tagline}
            </p>
            <p style={{ fontSize: "0.92rem", color: "var(--muted)", lineHeight: 1.75, marginBottom: 28 }}>
              {p.description}
            </p>

            {/* Price */}
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 28 }}>
              <span style={{ fontSize: "2rem", fontWeight: 900 }}>${p.price}</span>
              {p.originalPrice && (
                <span style={{ fontSize: "1.1rem", color: "var(--muted)", textDecoration: "line-through" }}>
                  ${p.originalPrice}
                </span>
              )}
              {p.originalPrice && (
                <span
                  style={{
                    background: "rgba(34,197,94,0.1)",
                    border: "1px solid rgba(34,197,94,0.25)",
                    color: "#86efac",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    padding: "3px 8px",
                    borderRadius: 2,
                  }}
                >
                  SAVE ${p.originalPrice - p.price}
                </span>
              )}
            </div>

            {/* Stock */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: p.inStock ? "#22c55e" : "#ef4444",
                  display: "inline-block",
                }}
              />
              <span style={{ fontSize: "0.8rem", color: p.inStock ? "#86efac" : "#fca5a5", fontWeight: 600 }}>
                {p.inStock ? "In Stock — Ships within 2-3 business days" : "Out of Stock"}
              </span>
            </div>

            {/* Color */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 10 }}>
                Color
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {p.colors.map((c) => (
                  <div
                    key={c.name}
                    title={c.name}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: c.hex,
                      border: "2px solid var(--accent)",
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
              <div style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: 6 }}>
                {p.colors[0].name}
              </div>
            </div>

            {/* Add to cart */}
            <AddToCartButton product={p} color={p.colors[0].name} />

            {/* Quick specs */}
            <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {p.specs.slice(0, 4).map((s) => (
                <div key={s.label} className="card" style={{ padding: "12px 14px" }}>
                  <div style={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 3 }}>
                    {s.label}
                  </div>
                  <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--text)" }}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full Specs Table */}
        <div style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 900, marginBottom: 24 }}>Technical Specifications</h2>
          <div className="card" style={{ overflow: "hidden" }}>
            {p.specs.map((s, i) => (
              <div
                key={s.label}
                style={{
                  display: "grid",
                  gridTemplateColumns: "220px 1fr",
                  padding: "16px 24px",
                  borderBottom: i < p.specs.length - 1 ? "1px solid var(--border)" : "none",
                  gap: 16,
                }}
              >
                <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--muted)" }}>{s.label}</span>
                <span style={{ fontSize: "0.85rem", color: "var(--text)", fontWeight: 500 }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Connectivity */}
        <div style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 900, marginBottom: 24 }}>Connectivity</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
            {p.connectivity.map((c) => (
              <div key={c.label} className="card" style={{ padding: "16px 18px" }}>
                <div style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>{c.label}</div>
                <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--text)" }}>{c.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Carrier Compatibility */}
        <div style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 900, marginBottom: 8 }}>Carrier Compatibility</h2>
          <p style={{ color: "var(--muted)", fontSize: "0.88rem", marginBottom: 20 }}>
            Unlocked phone — compatible with all major US carriers except US Cellular.
          </p>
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
                <div style={{ fontSize: "0.85rem", fontWeight: 800, color: c.compatible ? "#86efac" : "#fca5a5" }}>
                  {c.compatible ? "✓" : "✗"}
                </div>
                <div style={{ fontSize: "0.8rem", color: "var(--text)", marginTop: 4, fontWeight: 600 }}>{c.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Video */}
        {p.video && (
          <div style={{ marginBottom: 64 }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 900, marginBottom: 8 }}>Watch the EXPLR9</h2>
            <p style={{ color: "var(--muted)", fontSize: "0.88rem", marginBottom: 20 }}>
              See the Tesla EXPLR9 in action — features, drop tests, and real-world usage.
            </p>
            <div
              style={{
                position: "relative",
                width: "100%",
                paddingBottom: "56.25%",
                background: "#111",
                borderRadius: 12,
                border: "1px solid var(--border)",
                overflow: "hidden",
              }}
            >
              <iframe
                src={p.video}
                title="Tesla EXPLR9 Official Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  border: "none",
                }}
              />
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div
          className="card"
          style={{ padding: "24px 28px" }}
        >
          <h3 style={{ fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 16 }}>
            Disclaimer
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {p.disclaimer.map((d, i) => (
              <p key={i} style={{ fontSize: "0.78rem", color: "var(--muted)", lineHeight: 1.65 }}>
                {d}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
