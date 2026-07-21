import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products";
import ProductCard from "./product-card";

// Note the `async` here. A Server Component is allowed to be an async
// function and use `await` directly in its body — no useEffect, no
// useState, no loading flag. React and Next.js handle the suspending
// for you (that's what the sibling loading.tsx files are for).
export default async function FeaturedProducts() {
  const products = await getFeaturedProducts();

  return (
    <section className="bg-charcoal text-ash">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl sm:text-3xl">
            From the current run
          </h2>
          <Link
            href="/products"
            className="font-mono text-xs uppercase tracking-widest text-brass hover:underline"
          >
            View all →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
