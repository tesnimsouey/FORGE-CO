const VALUES = [
  {
    title: "Small-batch, numbered",
    body: "Every piece is batch-stamped and logged, not mass-produced on demand.",
  },
  {
    title: "Built to outlast the sprint",
    body: "Brass, steel, and waxed canvas — chosen for people who work in decades.",
  },
  {
    title: "Designed at 2am, tested on-site",
    body: "Every product started as our own founder's workaround for a real problem.",
  },
];

export default function ValueProps() {
  return (
    <section className="bg-stone text-charcoal">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 sm:grid-cols-3">
          {VALUES.map((value) => (
            <div key={value.title} className="border-t border-charcoal/15 pt-6">
              <h3 className="font-display text-xl">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                {value.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
