import Link from "next/link";
import type { Product } from "@/lib/products";
import { ProductIcon } from "./product-icons";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group rounded-sm border border-ash/10 p-6 transition hover:border-brass/50"
    >
      <ProductIcon icon={product.icon} className="h-10 w-10 text-brass" />
      <h3 className="mt-6 font-display text-lg">{product.name}</h3>
      <p className="mt-1 text-sm text-ash/60">{product.tagline}</p>
      <div className="mt-4 flex items-center justify-between font-mono text-xs uppercase tracking-widest">
        <span className="text-ash/40">Batch {product.batch}</span>
        <span className="text-brass">${product.price}</span>
      </div>
    </Link>
  );
}
