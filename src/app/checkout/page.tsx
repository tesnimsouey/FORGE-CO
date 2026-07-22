import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import CheckoutForm from "@/components/checkout-form";

export const metadata = {
  title: "Checkout — FORGE & CO.",
};

export default function CheckoutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-charcoal text-ash">
        <div className="mx-auto max-w-xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-brass">
            Checkout
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl">
            Ship your order
          </h1>
          <CheckoutForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
