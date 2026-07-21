import Link from "next/link";
import SealMark from "./seal-mark";
import CartIndicator from "./cart-indicator";

// Navbar itself stays a Server Component — no "use client" here. Only the
// CartIndicator it renders needs the browser, because that's the only
// part of this component that reads live state.
export default function Navbar() {
  return (
    <header className="border-b border-brass/20 bg-charcoal text-ash">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <SealMark size={36} />
          <span className="font-display text-lg tracking-wide">
            FORGE &amp; CO.
          </span>
        </Link>

        <nav className="hidden items-center gap-8 font-mono text-xs uppercase tracking-widest text-ash/70 sm:flex">
          <Link href="/products" className="transition hover:text-brass">
            Shop
          </Link>
          <Link href="/#story" className="transition hover:text-brass">
            Our Story
          </Link>
          <Link href="/#journal" className="transition hover:text-brass">
            Journal
          </Link>
        </nav>

        <div className="flex items-center gap-6">
          <CartIndicator />
          <Link
            href="/products"
            className="rounded-sm border border-brass px-4 py-2 font-mono text-xs uppercase tracking-widest text-brass transition hover:bg-brass hover:text-charcoal"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </header>
  );
}
