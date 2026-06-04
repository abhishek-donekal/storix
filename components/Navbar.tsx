"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useState } from "react";

export function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50 }}>
      {/* ── Top bar: logo / search / cart ── */}
      <div
        style={{
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          backgroundColor: "rgba(8, 10, 13, 0.85)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div className="container" style={{ display: "flex", alignItems: "center", gap: 20, height: 64 }}>
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", flexShrink: 0 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <rect width="24" height="24" rx="6" fill="#1d6ef5" />
              <path d="M7 8h10M7 12h6M7 16h8" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span style={{ fontWeight: 800, fontSize: "1.1rem", color: "#f0f2f5", letterSpacing: "-0.01em" }}>
              Storix
            </span>
          </Link>

          {/* Search */}
          <div style={{ flex: 1, display: "flex", maxWidth: 480 }}>
            <input
              type="text"
              placeholder="Search for products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                flex: 1,
                height: 40,
                padding: "0 14px",
                fontSize: "0.85rem",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRight: "none",
                borderRadius: "8px 0 0 8px",
                outline: "none",
                color: "#f0f2f5",
                background: "rgba(255,255,255,0.06)",
              }}
            />
            <button
              style={{
                height: 40,
                padding: "0 14px",
                background: "#1d6ef5",
                border: "none",
                borderRadius: "0 8px 8px 0",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              aria-label="Search"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth="2.5">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Cart */}
          <Link href="/cart" style={{ position: "relative", textDecoration: "none", marginLeft: "auto" }} aria-label="Cart">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="rgba(255,255,255,0.8)" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {count > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: -6,
                  right: -6,
                  background: "#1d6ef5",
                  color: "#fff",
                  fontSize: "0.6rem",
                  fontWeight: 800,
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* ── Blue nav bar ── */}
      <div style={{ backgroundColor: "rgba(29, 110, 245, 0.92)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
        <div className="container" style={{ display: "flex", alignItems: "center", height: 48, gap: 0 }}>
          {/* All categories */}
          <button
            onClick={() => setOpen((v) => !v)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(0,0,0,0.18)",
              border: "none",
              color: "#fff",
              fontWeight: 600,
              fontSize: "0.82rem",
              padding: "0 18px",
              height: "100%",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth="2.2">
              <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            All categories
          </button>

          {/* Nav links */}
          <div style={{ display: "flex", alignItems: "center", flex: 1, paddingLeft: 8 }} className="nav-links">
            {[
              { href: "/shop", label: "Shop" },
              { href: "/#features", label: "Features" },
              { href: "/#specs", label: "Specs" },
              { href: "/#carriers", label: "Carriers" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  padding: "0 16px",
                  height: 48,
                  display: "flex",
                  alignItems: "center",
                  fontSize: "0.82rem",
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.9)",
                  textDecoration: "none",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Social icons */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }} className="nav-links">
            <svg width="18" height="18" fill="rgba(255,255,255,0.8)" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="rgba(255,255,255,0.8)" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="rgba(255,255,255,0.8)"><path d="M21.35 11.1H12v2.8h5.35C16.84 16.2 14.63 17.5 12 17.5c-3.03 0-5.5-2.47-5.5-5.5s2.47-5.5 5.5-5.5c1.4 0 2.67.52 3.63 1.37L17.9 5.6A9.5 9.5 0 002.5 12a9.5 9.5 0 009.5 9.5c5.25 0 9.5-4.25 9.5-9.5 0-.64-.07-1.27-.15-1.9z"/></svg>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div style={{ background: "rgba(8,10,13,0.95)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "12px 24px 16px" }}>
          {[
            { href: "/shop", label: "Shop" },
            { href: "/#features", label: "Features" },
            { href: "/#specs", label: "Specs" },
            { href: "/#carriers", label: "Carriers" },
            { href: "/cart", label: `Cart${count > 0 ? ` (${count})` : ""}` },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                padding: "10px 0",
                fontSize: "0.9rem",
                fontWeight: 600,
                color: "#f0f2f5",
                textDecoration: "none",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .nav-links { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
