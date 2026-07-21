"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { ProductIcon } from "./product-icons";

export default function CartView() {
  const { items, removeItem, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-ash/60">Your cart is empty.</p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-sm border border-brass px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-brass transition hover:bg-brass hover:text-charcoal"
        >
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-10">
      <div className="divide-y divide-ash/10 border-y border-ash/10">
        {items.map(({ product, quantity }) => (
          <div
            key={product.slug}
            className="flex items-center gap-6 py-6"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-sm bg-iron">
              <ProductIcon icon={product.icon} className="h-8 w-8 text-brass" />
            </div>

            <div className="flex-1">
              <h3 className="font-display text-lg">{product.name}</h3>
              <p className="font-mono text-xs text-ash/40">
                ${product.price} each
              </p>
            </div>

            <div className="flex items-center gap-3 font-mono text-sm">
              <button
                type="button"
                onClick={() => updateQuantity(product.slug, quantity - 1)}
                className="h-7 w-7 rounded-sm border border-ash/20 transition hover:border-brass hover:text-brass"
                aria-label={`Decrease quantity of ${product.name}`}
              >
                −
              </button>
              <span className="w-6 text-center">{quantity}</span>
              <button
                type="button"
                onClick={() => updateQuantity(product.slug, quantity + 1)}
                className="h-7 w-7 rounded-sm border border-ash/20 transition hover:border-brass hover:text-brass"
                aria-label={`Increase quantity of ${product.name}`}
              >
                +
              </button>
            </div>

            <p className="w-16 text-right font-mono text-sm text-brass">
              ${product.price * quantity}
            </p>

            <button
              type="button"
              onClick={() => removeItem(product.slug)}
              className="font-mono text-xs uppercase tracking-widest text-ash/40 transition hover:text-copper"
              aria-label={`Remove ${product.name} from cart`}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest text-ash/60">
          Subtotal
        </span>
        <span className="font-display text-2xl text-brass">
          ${totalPrice}
        </span>
      </div>

      {/* /checkout doesn't exist yet — that's Stage 4, where we'll wire
          this up to a Server Action instead of client-side state. */}
      <Link
        href="/checkout"
        className="mt-8 block rounded-sm bg-brass py-3 text-center font-mono text-xs uppercase tracking-widest text-charcoal transition hover:bg-ash"
      >
        Proceed to checkout
      </Link>
    </div>
  );
}
