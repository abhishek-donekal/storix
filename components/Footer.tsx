"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.07)",
        background: "rgba(8, 10, 13, 0.85)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
      }}
    >
      <div className="container" style={{ padding: "48px 24px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ fontWeight: 900, fontSize: "1.1rem", color: "#f0f2f5", marginBottom: 8, letterSpacing: "-0.01em" }}>Storix</div>
            <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)", lineHeight: 1.7 }}>Built for the edge of the world.</p>
          </div>

          {[
            { heading: "Shop", links: [{ href: "/shop", label: "All Products" }, { href: "/shop/explr9", label: "EXPLR9" }, { href: "/cart", label: "Cart" }] },
            { heading: "Product", links: ["Features", "Specs", "Carriers", "Warranty"].map((l) => ({ href: `/#${l.toLowerCase()}`, label: l })) },
          ].map(({ heading, links }) => (
            <div key={heading}>
              <div style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 14 }}>
                {heading}
              </div>
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  style={{ display: "block", fontSize: "0.82rem", color: "rgba(255,255,255,0.45)", textDecoration: "none", marginBottom: 8, transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#f0f2f5")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          ))}

          <div>
            <div style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 14 }}>
              Certifications
            </div>
            {["IP68 Waterproof", "IP69K Dustproof", "MIL-STD-810H"].map((c) => (
              <div key={c} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ color: "#1d6ef5", fontSize: "0.7rem" }}>✓</span>
                <span style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.45)" }}>{c}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: "0.74rem", color: "rgba(255,255,255,0.25)" }}>
            © {new Date().getFullYear()} Storix. All rights reserved.
          </p>
          <p style={{ fontSize: "0.74rem", color: "rgba(255,255,255,0.25)" }}>
            EXPLR9 is not affiliated with Tesla, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
