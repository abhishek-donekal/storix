"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        backgroundColor: "var(--bg2)",
        marginTop: 80,
      }}
    >
      <div className="container" style={{ padding: "48px 24px 32px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 40,
            marginBottom: 40,
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ fontWeight: 900, fontSize: "1.1rem", letterSpacing: "0.18em", marginBottom: 8 }}>
              TESLA<span style={{ color: "var(--accent)", marginLeft: 6 }}>PHONES</span>
            </div>
            <p style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.7 }}>
              Built for the edge of the world.
            </p>
          </div>

          {/* Shop */}
          <div>
            <div style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>
              Shop
            </div>
            {[
              { href: "/shop", label: "All Products" },
              { href: "/shop/explr9", label: "EXPLR9" },
              { href: "/cart", label: "Cart" },
            ].map((l) => (
              <Link key={l.href} href={l.href} style={{ display: "block", fontSize: "0.82rem", color: "var(--muted)", textDecoration: "none", marginBottom: 8, transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Product */}
          <div>
            <div style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>
              Product
            </div>
            {["Features", "Specs", "Carriers", "Warranty"].map((l) => (
              <Link key={l} href={`/#${l.toLowerCase()}`} style={{ display: "block", fontSize: "0.82rem", color: "var(--muted)", textDecoration: "none", marginBottom: 8, transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}>
                {l}
              </Link>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <div style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>
              Certifications
            </div>
            {["IP68 Waterproof", "IP69K Dustproof", "MIL-STD-810H"].map((c) => (
              <div key={c} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ color: "var(--accent)", fontSize: "0.7rem" }}>✓</span>
                <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>{c}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid var(--border)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
            © {new Date().getFullYear()} Tesla Phones. All rights reserved.
          </p>
          <p style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
            EXPLR9 is not affiliated with Tesla, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
