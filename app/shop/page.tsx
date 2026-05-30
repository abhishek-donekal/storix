import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const metadata = {
  title: "Shop — Tesla Phones",
  description: "Shop the Tesla EXPLR9 rugged smartphone.",
};

export default function Shop() {
  return (
    <div className="section">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 10 }}>
            Shop
          </div>
          <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, letterSpacing: "-0.02em" }}>
            Tesla Rugged Phones
          </h1>
          <p style={{ color: "var(--muted)", marginTop: 10, fontSize: "0.95rem" }}>
            {PRODUCTS.length} product{PRODUCTS.length !== 1 ? "s" : ""} — built for all terrain.
          </p>
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
