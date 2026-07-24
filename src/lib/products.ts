import { prisma } from "./db";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  price: number;
  batch: string;
  icon: "notebook" | "timer" | "pen" | "roll" | "anvil" | "log";
  description: string;
  stock: number;
};

// Stage 2: this file's internals are now real database reads via Prisma —
// nothing outside this file changed, because every component only imports
// the functions below, never the database directly (see prisma/schema.prisma
// for the underlying Product model).
//
// The DB stores priceCents (an Int) to avoid float rounding bugs on money.
// This mapper is the one place that converts back to dollars for the UI,
// so every component keeps working with the same `price` shape as before.
function toProduct(row: {
  slug: string;
  name: string;
  tagline: string;
  priceCents: number;
  batch: string;
  icon: string;
  description: string;
  stock: number;
}): Product {
  return {
    slug: row.slug,
    name: row.name,
    tagline: row.tagline,
    price: row.priceCents / 100,
    batch: row.batch,
    icon: row.icon as Product["icon"],
    description: row.description,
    stock: row.stock,
  };
}

export async function getAllProducts(): Promise<Product[]> {
  const rows = await prisma.product.findMany({ orderBy: { createdAt: "asc" } });
  return rows.map(toProduct);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const rows = await prisma.product.findMany({
    orderBy: { createdAt: "asc" },
    take: 3,
  });
  return rows.map(toProduct);
}

export async function getProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  const row = await prisma.product.findUnique({ where: { slug } });
  return row ? toProduct(row) : undefined;
}
