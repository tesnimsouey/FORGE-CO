import SealMark from "./seal-mark";

export default function FounderQuote() {
  return (
    <section id="story" className="bg-stone text-charcoal">
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <SealMark size={48} />
        <p className="mt-8 font-display text-2xl leading-snug sm:text-3xl">
          &ldquo;I built the first Desk Anvil because my paperweight kept
          disappearing into other people&apos;s offices. Batch 007 still
          hasn&apos;t.&rdquo;
        </p>
        <p className="mt-6 font-mono text-xs uppercase tracking-widest text-charcoal/50">
          — R. Okafor, Founder
        </p>
      </div>
    </section>
  );
}
