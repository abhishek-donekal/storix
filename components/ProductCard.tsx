"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { useState } from "react";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      className="card"
      style={{
        overflow: "hidden",
        transition: "transform 0.2s, box-shadow 0.2s",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 40px rgba(0,0,0,0.5)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      {/* Image */}
      <Link href={`/shop/${product.slug}`} style={{ textDecoration: "none" }}>
        <div
          style={{
            position: "relative",
            aspectRatio: "4/3",
            background: "#111",
            overflow: "hidden",
          }}
        >
          {product.badge && (
            <span
              className="badge"
              style={{
                position: "absolute",
                top: 12,
                left: 12,
                zIndex: 2,
                background: "var(--accent)",
                color: "#fff",
              }}
            >
              {product.badge}
            </span>
          )}
          <Image
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            fill
            style={{ objectFit: "contain", padding: "12px" }}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Cert badges */}
          <div style={{ position: "absolute", bottom: 10, right: 10, zIndex: 2, display: "flex", gap: 4, flexWrap: "wrap", justifyContent: "flex-end" }}>
            {product.certifications.map((c) => (
              <span
                key={c}
                style={{
                  background: "rgba(59,130,246,0.85)",
                  color: "#fff",
                  fontSize: "0.52rem",
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  padding: "2px 6px",
                  borderRadius: 2,
                }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </Link>

      {/* Info */}
      <div style={{ padding: "20px 20px 16px", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: "0.65rem", color: "var(--accent)", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>
          {product.brand}
        </div>
        <Link href={`/shop/${product.slug}`} style={{ textDecoration: "none" }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 800, letterSpacing: "0.06em", color: "var(--text)", marginBottom: 4 }}>
            {product.name}
          </h3>
        </Link>
        <p style={{ fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.6, flex: 1, marginBottom: 16 }}>
          {product.tagline}
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
          <div>
            <span style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--text)" }}>
              ${product.price}
            </span>
            {product.originalPrice && (
              <span style={{ fontSize: "0.85rem", color: "var(--muted)", textDecoration: "line-through", marginLeft: 8 }}>
                ${product.originalPrice}
              </span>
            )}
          </div>
          <button className="btn-primary" onClick={handleAdd} style={{ fontSize: "0.7rem", padding: "10px 16px" }}>
            {added ? "✓ Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
