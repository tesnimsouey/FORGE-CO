"use server";

import { redirect } from "next/navigation";
import { getProductBySlug } from "@/lib/products";
import {
  createOrder,
  InsufficientStockError,
  type OrderItem,
} from "@/lib/orders";

// "use server" at the top of the file marks every export here as a
// Server Action. React 19 lets a <form action={placeOrder}> call this
// directly — no API route, no fetch() on the client, no manual JSON
// parsing of a request body. The browser still does a network request
// under the hood, but Next.js generates and wires up that endpoint for
// you.
export async function placeOrder(formData: FormData) {
  const customerName = String(formData.get("customerName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const cartItemsRaw = String(formData.get("cartItems") ?? "[]");

  if (!customerName || !email || !address) {
    redirect("/checkout?error=missing-fields");
  }

  let requestedItems: { slug: string; quantity: number }[] = [];
  try {
    requestedItems = JSON.parse(cartItemsRaw);
  } catch {
    requestedItems = [];
  }

  // Important: we never trust the price the browser sent us (there isn't
  // one — we only sent slug + quantity). We look up the real price from
  // our own product data on the server, every time. A shopper editing
  // devtools can't discount their own order this way.
  const items: OrderItem[] = [];
  let total = 0;

  for (const { slug, quantity } of requestedItems) {
    const product = await getProductBySlug(slug);
    if (!product || quantity < 1) continue;
    items.push({
      slug: product.slug,
      name: product.name,
      price: product.price,
      quantity,
    });
    total += product.price * quantity;
  }

  if (items.length === 0) {
    redirect("/cart");
  }

  let order;
  try {
    order = await createOrder({ customerName, email, address, items, total });
  } catch (err) {
    if (err instanceof InsufficientStockError) {
      redirect(
        `/checkout?error=out-of-stock&item=${encodeURIComponent(err.productName)}`,
      );
    }
    throw err;
  }

  // redirect() works from inside a Server Action the same way it works
  // in a page — it navigates the visitor's browser, this time to a page
  // that didn't exist until this action ran.
  redirect(`/checkout/confirmation/${order.id}`);
}
