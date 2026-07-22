import { promises as fs } from "fs";
import path from "path";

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

// NOTE ON THIS APPROACH: reading and writing a JSON file works great for
// learning locally with `npm run dev`, because the file persists on disk
// between requests. It is NOT suitable for production on a serverless
// host like Vercel, where the filesystem is read-only/ephemeral per
// invocation. Before shipping this for real, swap the two functions below
// for calls to a real database (Postgres, SQLite via Turso, etc.) —
// nothing outside this file would need to change, same as products.ts.
const ORDERS_FILE = path.join(process.cwd(), "data", "orders.json");

async function readOrders(): Promise<Order[]> {
  try {
    const raw = await fs.readFile(ORDERS_FILE, "utf-8");
    return JSON.parse(raw) as Order[];
  } catch {
    return [];
  }
}

async function writeOrders(orders: Order[]): Promise<void> {
  await fs.mkdir(path.dirname(ORDERS_FILE), { recursive: true });
  await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
}

export async function createOrder(
  input: Omit<Order, "id" | "createdAt">,
): Promise<Order> {
  const orders = await readOrders();
  const order: Order = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  await writeOrders(orders);
  return order;
}

export async function getAllOrders(): Promise<Order[]> {
  const orders = await readOrders();
  return orders.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getOrderById(id: string): Promise<Order | undefined> {
  const orders = await readOrders();
  return orders.find((o) => o.id === id);
}
