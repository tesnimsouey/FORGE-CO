"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { Product } from "./products";

export type CartItem = {
  product: Product;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextValue | null>(null);

// Everything under this provider can read/update the cart. We wrap the
// whole app with it once, in app/layout.tsx, so the navbar (top of every
// page), a product page, and a dedicated /cart page can all share the
// exact same cart — because they're all reading from the same state,
// they don't need to pass anything to each other directly.
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  function addItem(product: Product) {
    setItems((current) => {
      const existing = current.find((i) => i.product.slug === product.slug);
      if (existing) {
        return current.map((i) =>
          i.product.slug === product.slug
            ? { ...i, quantity: i.quantity + 1 }
            : i,
        );
      }
      return [...current, { product, quantity: 1 }];
    });
  }

  function removeItem(slug: string) {
    setItems((current) => current.filter((i) => i.product.slug !== slug));
  }

  function updateQuantity(slug: string, quantity: number) {
    if (quantity < 1) {
      removeItem(slug);
      return;
    }
    setItems((current) =>
      current.map((i) =>
        i.product.slug === slug ? { ...i, quantity } : i,
      ),
    );
  }

  function clearCart() {
    setItems([]);
  }

  // useMemo avoids recalculating these on every render — only when items
  // actually change.
  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items],
  );
  const totalPrice = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity * i.product.price, 0),
    [items],
  );

  const value: CartContextValue = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// A small hook so components never import CartContext directly, and get a
// clear error if someone renders them outside the provider by mistake.
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
