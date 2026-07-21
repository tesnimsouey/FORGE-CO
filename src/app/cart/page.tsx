import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import CartView from "@/components/cart-view";

export const metadata = {
  title: "Your cart — FORGE & CO.",
};

// This page component stays a Server Component (no "use client"). It has
// no state of its own to render — it just lays out the shell and hands
// off to CartView, which is where the actual client-side cart reading
// happens. This is the same "push the boundary down" pattern as Navbar.
export default function CartPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-charcoal text-ash">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-brass">
            Order summary
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl">
            Your cart
          </h1>
          <CartView />
        </div>
      </main>
      <Footer />
    </>
  );
}
