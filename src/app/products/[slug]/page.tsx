import { notFound } from "next/navigation";
import { getAllProducts, getProductBySlug } from "@/lib/products";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ProductIcon } from "@/components/product-icons";
import AddToCartButton from "@/components/add-to-cart-button";

type Props = {
  // In Next.js 15+, `params` is a Promise — this is what makes it possible
  // for Next.js to start streaming a page's static shell before dynamic
  // data has resolved. You just `await` it like anything else.
  params: Promise<{ slug: string }>;
};

// This runs at BUILD TIME, not per-request. It tells Next.js every valid
// value of [slug], so it can pre-render (generate real static HTML for)
// every product page in advance — no server round-trip for any visitor.
// This is what makes an e-commerce catalog feel instant.
export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({ slug: product.slug }));
}

// Metadata can be computed from the actual product being viewed — this is
// what puts the real product name and price in the browser tab, search
// results, and link-preview cards, instead of one generic title for every
// product page.
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Product not found — FORGE & CO." };
  }

  return {
    title: `${product.name} — FORGE & CO.`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  // notFound() immediately renders the nearest not-found.tsx (or the
  // default Next.js 404) and stops execution here — no need for an
  // if/else chain further down the component.
  if (!product) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-charcoal text-ash">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 py-20 md:grid-cols-2 md:items-start">
          <div className="flex aspect-square items-center justify-center rounded-sm border border-ash/10 bg-iron">
            <ProductIcon icon={product.icon} className="h-32 w-32 text-brass" />
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-brass">
              Batch {product.batch}
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-ash/60">{product.tagline}</p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ash/70">
              {product.description}
            </p>
            <p className="mt-8 font-mono text-2xl text-brass">
              ${product.price}
            </p>

            {/* This page itself is still a Server Component — it fetches
                `product` on the server. We only hand the plain data down
                to AddToCartButton, which is the client-side piece. */}
            <AddToCartButton product={product} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
