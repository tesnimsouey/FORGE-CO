import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import ValueProps from "@/components/value-props";
import FeaturedProducts from "@/components/featured-products";
import FounderQuote from "@/components/founder-quote";
import NewsletterCta from "@/components/newsletter-cta";
import Footer from "@/components/footer";

// This file is a Server Component by default (no "use client" at the top).
// It never ships its own JS to the browser — it just renders HTML on the
// server. That's the right default for a page like this with no state.
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ValueProps />
        <FeaturedProducts />
        <FounderQuote />
        <NewsletterCta />
      </main>
      <Footer />
    </>
  );
}
