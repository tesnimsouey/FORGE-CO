import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Same six products that used to live in the PRODUCTS array in
// src/lib/products.ts, now seeded into the database. Prices are converted
// to cents to match the schema. Run with: npm run db:seed
const PRODUCTS = [
  {
    slug: "field-notebook",
    name: "The Field Notebook",
    tagline: "Dot-grid pages, brass corner guard",
    priceCents: 2800,
    batch: "014",
    icon: "notebook",
    stock: 40,
    description:
      "A pocket-sized dot-grid notebook with a brass corner guard, built for notes taken standing up.",
  },
  {
    slug: "desk-anvil",
    name: "The Desk Anvil",
    tagline: "Solid brass paperweight & multi-tool",
    priceCents: 6400,
    batch: "007",
    icon: "anvil",
    stock: 25,
    description:
      "A hand-cast brass paperweight that doubles as a bottle opener, ruler edge, and letter opener.",
  },
  {
    slug: "focus-dial",
    name: "The Focus Dial",
    tagline: "25-minute analog forge timer",
    priceCents: 4200,
    batch: "021",
    icon: "timer",
    stock: 30,
    description:
      "A mechanical 25-minute timer with a satisfying wind and a bell that ends every sprint on time.",
  },
  {
    slug: "carry-roll",
    name: "The Carry Roll",
    tagline: "Waxed canvas tool & tech roll",
    priceCents: 8600,
    batch: "003",
    icon: "roll",
    stock: 18,
    description:
      "A waxed canvas roll with six pockets, built to carry cables, pens, and small tools without a bag.",
  },
  {
    slug: "founders-pen",
    name: "The Founder's Pen",
    tagline: "Machined brass ballpoint",
    priceCents: 5800,
    batch: "011",
    icon: "pen",
    stock: 35,
    description:
      "A machined brass ballpoint that gets heavier and shinier with every year it's carried.",
  },
  {
    slug: "site-log",
    name: "The Site Log",
    tagline: "Job-site log book for builders",
    priceCents: 2400,
    batch: "019",
    icon: "log",
    stock: 50,
    description:
      "A weatherproof log book for tracking decisions on-site, numbered so nothing gets lost.",
  },
];

async function main() {
  for (const product of PRODUCTS) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }
  console.log(`Seeded ${PRODUCTS.length} products.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
