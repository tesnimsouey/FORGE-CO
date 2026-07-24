import { prisma } from "./db";

export type OrderItem = {
  slug: string;
  name: string;
  price: number;
  quantity: number;
};

export type Order = {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  address: string;
  items: OrderItem[];
  total: number;
};

// Thrown when a requested quantity exceeds what's in stock. actions.ts
// catches this to send the shopper back to their cart with a clear reason,
// instead of a generic 500.
export class InsufficientStockError extends Error {
  constructor(public productName: string, public available: number) {
    super(`Only ${available} of "${productName}" left in stock.`);
    this.name = "InsufficientStockError";
  }
}

// Stage 2: orders now live in Postgres instead of data/orders.json. The
// create path runs inside a single transaction so "check stock, decrement
// stock, insert the order" happens atomically — two shoppers buying the
// last item at the same instant can no longer both succeed (the JSON-file
// version had exactly this race condition).
export async function createOrder(input: {
  userId?: string;
  customerName: string;
  email: string;
  address: string;
  items: OrderItem[];
  total: number;
}): Promise<Order> {
  const order = await prisma.$transaction(async (tx) => {
    for (const item of input.items) {
      const product = await tx.product.findUnique({
        where: { slug: item.slug },
      });
      if (!product || product.stock < item.quantity) {
        throw new InsufficientStockError(
          item.name,
          product?.stock ?? 0,
        );
      }
    }

    const created = await tx.order.create({
      data: {
        userId: input.userId,
        customerName: input.customerName,
        email: input.email,
        address: input.address,
        totalCents: Math.round(input.total * 100),
        items: {
          create: input.items.map((item) => ({
            name: item.name,
            priceCents: Math.round(item.price * 100),
            quantity: item.quantity,
            product: { connect: { slug: item.slug } },
          })),
        },
      },
      include: { items: true },
    });

    for (const item of input.items) {
      await tx.product.update({
        where: { slug: item.slug },
        data: { stock: { decrement: item.quantity } },
      });
    }

    return created;
  });

  return {
    id: order.id,
    createdAt: order.createdAt.toISOString(),
    customerName: order.customerName,
    email: order.email,
    address: order.address,
    total: order.totalCents / 100,
    items: order.items.map((i) => ({
      slug: i.productId ?? "",
      name: i.name,
      price: i.priceCents / 100,
      quantity: i.quantity,
    })),
  };
}

export async function getAllOrders(): Promise<Order[]> {
  const orders = await prisma.order.findMany({
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
  return orders.map((order) => ({
    id: order.id,
    createdAt: order.createdAt.toISOString(),
    customerName: order.customerName,
    email: order.email,
    address: order.address,
    total: order.totalCents / 100,
    items: order.items.map((i) => ({
      slug: i.productId ?? "",
      name: i.name,
      price: i.priceCents / 100,
      quantity: i.quantity,
    })),
  }));
}

export async function getOrderById(id: string): Promise<Order | undefined> {
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true },
  });
  if (!order) return undefined;
  return {
    id: order.id,
    createdAt: order.createdAt.toISOString(),
    customerName: order.customerName,
    email: order.email,
    address: order.address,
    total: order.totalCents / 100,
    items: order.items.map((i) => ({
      slug: i.productId ?? "",
      name: i.name,
      price: i.priceCents / 100,
      quantity: i.quantity,
    })),
  };
}
