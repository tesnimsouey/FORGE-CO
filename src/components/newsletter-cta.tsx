export default function NewsletterCta() {
  return (
    <section className="bg-brass text-charcoal">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-16 text-center">
        <h2 className="font-display text-2xl sm:text-3xl">
          Get first access to new drops.
        </h2>
        <p className="max-w-md text-sm text-charcoal/70">
          One email a month, sent the day a new batch is stamped. No spam,
          just inventory.
        </p>
        {/* This form isn't wired up yet — we'll connect it to a real
            Server Action in a later stage of this build. */}
        <form className="flex w-full max-w-md gap-3">
          <input
            type="email"
            placeholder="you@yourcompany.com"
            className="w-full rounded-sm border border-charcoal/30 bg-stone px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal focus:outline-none"
          />
          <button
            type="submit"
            className="whitespace-nowrap rounded-sm bg-charcoal px-5 py-3 font-mono text-xs uppercase tracking-widest text-ash transition hover:bg-iron"
          >
            Notify Me
          </button>
        </form>
      </div>
    </section>
  );
}
