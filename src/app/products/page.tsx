import { getAllProducts } from "@/lib/products";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ProductCard from "@/components/product-card";

export const metadata = {
  title: "Shop — FORGE & CO.",
  description: "Small-batch tools for people building something.",
};

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-charcoal text-ash">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-brass">
            The full run
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl">
            All products
          </h1>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
