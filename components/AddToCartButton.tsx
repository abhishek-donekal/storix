"use client";

import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/products";
import { useState } from "react";

export function AddToCartButton({ product, color }: { product: Product; color: string }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handle = () => {
    add(product, color);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <button
      className="btn-primary"
      onClick={handle}
      style={{ width: "100%", fontSize: "0.85rem", padding: "16px 24px", justifyContent: "center" }}
    >
      {added ? "✓ Added to Cart" : "Add to Cart — $" + product.price}
    </button>
  );
}
