"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { placeOrder } from "@/app/checkout/actions";

export default function CheckoutForm() {
  const { items, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="mt-10 text-center">
        <p className="text-ash/60">
          Your cart is empty, so there&apos;s nothing to check out.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-sm border border-brass px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-brass transition hover:bg-brass hover:text-charcoal"
        >
          Browse the shop
        </Link>
      </div>
    );
  }

  // We only send slug + quantity to the server — never price. The Server
  // Action re-derives price from lib/products.ts itself. See the comment
  // in checkout/actions.ts for why.
  const cartPayload = JSON.stringify(
    items.map((i) => ({ slug: i.product.slug, quantity: i.quantity })),
  );

  return (
    <form
      action={placeOrder}
      onSubmit={() => clearCart()}
      className="mt-10 space-y-6"
    >
      <input type="hidden" name="cartItems" value={cartPayload} />

      <div>
        <label className="font-mono text-xs uppercase tracking-widest text-ash/60">
          Full name
        </label>
        <input
          required
          name="customerName"
          type="text"
          className="mt-2 w-full rounded-sm border border-ash/20 bg-iron px-4 py-3 text-sm text-ash focus:border-brass focus:outline-none"
        />
      </div>

      <div>
        <label className="font-mono text-xs uppercase tracking-widest text-ash/60">
          Email
        </label>
        <input
          required
          name="email"
          type="email"
          className="mt-2 w-full rounded-sm border border-ash/20 bg-iron px-4 py-3 text-sm text-ash focus:border-brass focus:outline-none"
        />
      </div>

      <div>
        <label className="font-mono text-xs uppercase tracking-widest text-ash/60">
          Shipping address
        </label>
        <textarea
          required
          name="address"
          rows={3}
          className="mt-2 w-full rounded-sm border border-ash/20 bg-iron px-4 py-3 text-sm text-ash focus:border-brass focus:outline-none"
        />
      </div>

      <div className="flex items-center justify-between border-t border-ash/10 pt-6">
        <span className="font-mono text-xs uppercase tracking-widest text-ash/60">
          Total
        </span>
        <span className="font-display text-2xl text-brass">
          ${totalPrice}
        </span>
      </div>

      <button
        type="submit"
        className="w-full rounded-sm bg-brass py-3 font-mono text-xs uppercase tracking-widest text-charcoal transition hover:bg-ash"
      >
        Place order
      </button>
    </form>
  );
}
