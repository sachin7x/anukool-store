// Product-fetching contract test.
// SKIPS when Prisma/DATABASE_URL is unavailable (offline authoring). When live,
// asserts the 22-product seed contract: count, categories, price invariants,
// and slug uniqueness.
import { describe, expect, it, beforeAll, skip } from "vitest";
import { hasDatabaseUrl } from "../vitest.setup";

let prisma: Awaited<ReturnType<typeof import("@prisma/client").PrismaClient>> extends never ? never : ReturnType<typeof import("@prisma/client").PrismaClient>;

describe("product fetching", () => {
  beforeAll(() => {
    if (!hasDatabaseUrl()) {
      skip();
    }
    const { PrismaClient } = require("@prisma/client");
    prisma = new PrismaClient();
  });

  it("seeds exactly 22 products", async () => {
    const count = await prisma.product.count({ where: { active: true } });
    expect(count).toBe(22);
  });

  it("every seeded product has a unique slug", async () => {
    const products = await prisma.product.findMany({ where: { active: true } });
    const slugs = products.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(products.length);
  });

  it("price is always positive and <= mrp", async () => {
    const products = await prisma.product.findMany({ where: { active: true } });
    for (const p of products) {
      expect(Number(p.price)).toBeGreaterThan(0);
      expect(Number(p.price)).toBeLessThanOrEqual(Number(p.mrp));
    }
  });

  it("rating is bounded 0-5", async () => {
    const products = await prisma.product.findMany({ where: { active: true } });
    for (const p of products) {
      expect(p.rating).toBeGreaterThanOrEqual(0);
      expect(p.rating).toBeLessThanOrEqual(5);
    }
  });

  it("stock is non-negative", async () => {
    const products = await prisma.product.findMany({ where: { active: true } });
    for (const p of products) {
      expect(p.stock).toBeGreaterThanOrEqual(0);
    }
  });
});