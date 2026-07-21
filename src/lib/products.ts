export type Product = {
  slug: string;
  name: string;
  tagline: string;
  price: number;
  batch: string;
  icon: "notebook" | "timer" | "pen" | "roll" | "anvil" | "log";
  description: string;
};

// In Stage 1 this is a plain array — a "fake database" so we can build UI
// without worrying about data fetching yet. In Stage 2 we'll swap this file's
// internals for real reads (e.g. a database or CMS) WITHOUT changing any
// component code, because every component only imports the functions below.
const PRODUCTS: Product[] = [
  {
    slug: "field-notebook",
    name: "The Field Notebook",
    tagline: "Dot-grid pages, brass corner guard",
    price: 28,
    batch: "014",
    icon: "notebook",
    description:
      "A pocket-sized dot-grid notebook with a brass corner guard, built for notes taken standing up.",
  },
  {
    slug: "desk-anvil",
    name: "The Desk Anvil",
    tagline: "Solid brass paperweight & multi-tool",
    price: 64,
    batch: "007",
    icon: "anvil",
    description:
      "A hand-cast brass paperweight that doubles as a bottle opener, ruler edge, and letter opener.",
  },
  {
    slug: "focus-dial",
    name: "The Focus Dial",
    tagline: "25-minute analog forge timer",
    price: 42,
    batch: "021",
    icon: "timer",
    description:
      "A mechanical 25-minute timer with a satisfying wind and a bell that ends every sprint on time.",
  },
  {
    slug: "carry-roll",
    name: "The Carry Roll",
    tagline: "Waxed canvas tool & tech roll",
    price: 86,
    batch: "003",
    icon: "roll",
    description:
      "A waxed canvas roll with six pockets, built to carry cables, pens, and small tools without a bag.",
  },
  {
    slug: "founders-pen",
    name: "The Founder's Pen",
    tagline: "Machined brass ballpoint",
    price: 58,
    batch: "011",
    icon: "pen",
    description:
      "A machined brass ballpoint that gets heavier and shinier with every year it's carried.",
  },
  {
    slug: "site-log",
    name: "The Site Log",
    tagline: "Job-site log book for builders",
    price: 24,
    batch: "019",
    icon: "log",
    description:
      "A weatherproof log book for tracking decisions on-site, numbered so nothing gets lost.",
  },
];

// A tiny helper standing in for real network/database latency, so the
// loading.tsx files we add in Stage 2 actually have something to show.
function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getAllProducts(): Promise<Product[]> {
  await delay(600);
  return PRODUCTS;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  await delay(300);
  return PRODUCTS.slice(0, 3);
}

export async function getProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  await delay(300);
  return PRODUCTS.find((p) => p.slug === slug);
}
