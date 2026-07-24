import { PrismaClient } from "@prisma/client";

// Next.js dev mode hot-reloads modules on every file save, which would
// normally create a brand new PrismaClient (and a new DB connection pool)
// on every reload. Stashing the client on `globalThis` in development
// means we reuse the same instance across reloads instead of leaking
// connections. In production there's only ever one module load, so this
// branch doesn't matter there.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
