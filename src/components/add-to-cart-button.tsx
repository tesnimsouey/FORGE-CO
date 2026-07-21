"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/products";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  function handleClick() {
    addItem(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="mt-6 rounded-sm bg-brass px-6 py-3 font-mono text-xs uppercase tracking-widest text-charcoal transition hover:bg-ash"
    >
      {justAdded ? "Added ✓" : "Add to cart"}
    </button>
  );
}
