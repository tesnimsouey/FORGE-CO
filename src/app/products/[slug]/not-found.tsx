import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SealMark from "@/components/seal-mark";

// Next.js renders this automatically whenever notFound() is called from
// anywhere inside src/app/products/[slug]/, instead of the generic
// site-wide 404.
export default function ProductNotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-charcoal text-ash">
        <div className="mx-auto flex max-w-lg flex-col items-center px-6 py-32 text-center">
          <SealMark size={48} />
          <h1 className="mt-8 font-display text-2xl">
            That batch isn&apos;t in the log.
          </h1>
          <p className="mt-3 text-sm text-ash/60">
            The product you&apos;re looking for doesn&apos;t exist, or
            it&apos;s been retired.
          </p>
          <Link
            href="/products"
            className="mt-8 rounded-sm border border-brass px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-brass transition hover:bg-brass hover:text-charcoal"
          >
            Back to the shop
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
