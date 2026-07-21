import SealMark from "./seal-mark";

const COLUMNS = [
  {
    title: "Shop",
    links: ["All Products", "Desk", "Carry", "Paper Goods"],
  },
  {
    title: "Company",
    links: ["Our Story", "Journal", "Wholesale"],
  },
  {
    title: "Support",
    links: ["Shipping", "Returns", "Contact"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ash/60">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 sm:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <SealMark size={32} />
              <span className="font-display text-base text-ash">
                FORGE &amp; CO.
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm">
              Small-batch tools for people building something, one numbered
              piece at a time.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-xs uppercase tracking-widest text-ash/40">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2 text-sm">
                {col.links.map((link) => (
                  <li key={link}>
                    <span className="cursor-default transition hover:text-brass">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-ash/10 pt-6 font-mono text-xs uppercase tracking-widest text-ash/30">
          © {new Date().getFullYear()} Forge &amp; Co. — Est. now.
        </div>
      </div>
    </footer>
  );
}
