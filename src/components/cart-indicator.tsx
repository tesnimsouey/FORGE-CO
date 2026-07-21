"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function CartIndicator() {
  const { totalItems } = useCart();

  return (
    <Link
      href="/cart"
      className="relative font-mono text-xs uppercase tracking-widest text-ash/70 transition hover:text-brass"
    >
      Cart
      {totalItems > 0 && (
        <span className="ml-1 rounded-full bg-brass px-1.5 py-0.5 text-[10px] text-charcoal">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
