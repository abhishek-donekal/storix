"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function Cart() {
  const { items, remove, update, total, count, clear } = useCart();

  if (count === 0) {
    return (
      <div className="section">
        <div className="container" style={{ maxWidth: 560, textAlign: "center", padding: "80px 24px" }}>
          <div style={{ fontSize: "4rem", marginBottom: 20 }}>🛒</div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: 900, marginBottom: 12 }}>Your cart is empty</h1>
          <p style={{ color: "var(--muted)", marginBottom: 32 }}>
            Looks like you haven't added anything yet.
          </p>
          <Link href="/shop" className="btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 800 }}>
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 900 }}>Your Cart</h1>
          <p style={{ color: "var(--muted)", marginTop: 6, fontSize: "0.88rem" }}>
            {count} item{count !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
          {items.map((item) => (
            <div
              key={`${item.product.id}-${item.color}`}
              className="card"
              style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}
            >
              {/* Product icon */}
              <div
                style={{
                  width: 72,
                  height: 72,
                  background: "linear-gradient(135deg, #1a1a1a, #111)",
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.8rem",
                  flexShrink: 0,
                }}
              >
                📱
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 160 }}>
                <div style={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.12em", color: "var(--accent)", textTransform: "uppercase", marginBottom: 2 }}>
                  {item.product.brand}
                </div>
                <div style={{ fontSize: "1rem", fontWeight: 800 }}>{item.product.name}</div>
                <div style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: 2 }}>{item.color}</div>
              </div>

              {/* Qty controls */}
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <button
                  onClick={() => update(item.product.id, item.qty - 1)}
                  style={{
                    width: 32,
                    height: 32,
                    background: "var(--bg3)",
                    border: "1px solid var(--border)",
                    borderRadius: 4,
                    color: "var(--text)",
                    cursor: "pointer",
                    fontSize: "1.1rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  −
                </button>
                <span style={{ fontSize: "0.95rem", fontWeight: 700, width: 24, textAlign: "center" }}>{item.qty}</span>
                <button
                  onClick={() => update(item.product.id, item.qty + 1)}
                  style={{
                    width: 32,
                    height: 32,
                    background: "var(--bg3)",
                    border: "1px solid var(--border)",
                    borderRadius: 4,
                    color: "var(--text)",
                    cursor: "pointer",
                    fontSize: "1.1rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  +
                </button>
              </div>

              {/* Price */}
              <div style={{ fontSize: "1.1rem", fontWeight: 900, minWidth: 64, textAlign: "right" }}>
                ${(item.product.price * item.qty).toFixed(2)}
              </div>

              {/* Remove */}
              <button
                onClick={() => remove(item.product.id)}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--muted)",
                  cursor: "pointer",
                  fontSize: "1.1rem",
                  padding: 4,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#fca5a5")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--muted)")}
                title="Remove"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div
          className="card"
          style={{ padding: "24px 28px", maxWidth: 400, marginLeft: "auto" }}
        >
          <h2 style={{ fontSize: "0.85rem", fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>
            Order Summary
          </h2>

          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ fontSize: "0.88rem", color: "var(--muted)" }}>Subtotal ({count} item{count !== 1 ? "s" : ""})</span>
            <span style={{ fontSize: "0.88rem", fontWeight: 700 }}>${total.toFixed(2)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
            <span style={{ fontSize: "0.88rem", color: "var(--muted)" }}>Shipping</span>
            <span style={{ fontSize: "0.88rem", color: "#86efac", fontWeight: 600 }}>Free</span>
          </div>
          <div
            style={{
              borderTop: "1px solid var(--border)",
              paddingTop: 16,
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 24,
            }}
          >
            <span style={{ fontWeight: 800, fontSize: "1rem" }}>Total</span>
            <span style={{ fontWeight: 900, fontSize: "1.3rem" }}>${total.toFixed(2)}</span>
          </div>

          <button
            className="btn-primary"
            style={{ width: "100%", fontSize: "0.85rem", padding: "16px", justifyContent: "center" }}
            onClick={() => alert("Checkout coming soon — connect your payment provider!")}
          >
            Proceed to Checkout
          </button>

          <button
            onClick={clear}
            style={{
              background: "none",
              border: "none",
              color: "var(--muted)",
              fontSize: "0.75rem",
              cursor: "pointer",
              marginTop: 12,
              width: "100%",
              textAlign: "center",
              padding: "6px",
            }}
          >
            Clear cart
          </button>
        </div>
      </div>
    </div>
  );
}
