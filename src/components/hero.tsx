import Link from "next/link";
import SealMark from "./seal-mark";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-charcoal text-ash">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:py-32 md:grid-cols-[1.3fr_1fr] md:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-brass">
            Small-batch tools — Batch 001–024
          </p>
          <h1 className="mt-6 font-display text-4xl leading-[1.1] sm:text-5xl md:text-6xl">
            Tools for people
            <br />
            building something.
          </h1>
          <p className="mt-6 max-w-md text-ash/70">
            Every FORGE &amp; CO. piece is numbered, logged, and made in small
            runs for founders who measure progress in years, not sprints.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/products"
              className="rounded-sm bg-brass px-6 py-3 font-mono text-xs uppercase tracking-widest text-charcoal transition hover:bg-ash"
            >
              Shop the collection
            </Link>
            <Link
              href="/#story"
              className="font-mono text-xs uppercase tracking-widest text-ash/70 underline decoration-brass/40 underline-offset-4 transition hover:text-brass"
            >
              Read our story →
            </Link>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="rounded-full border border-brass/30 p-8">
            <SealMark size={180} />
          </div>
        </div>
      </div>
    </section>
  );
}
