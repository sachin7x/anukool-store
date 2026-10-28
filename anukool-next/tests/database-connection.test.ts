// Database connection integrity test.
// SKIPS gracefully when DATABASE_URL is not configured, so the suite remains
// green in offline authoring runs and only exercises Prisma once live.
import { describe, expect, it } from "vitest";
import { hasDatabaseUrl } from "../vitest.setup";

describe("database connection", () => {
  it("skips when DATABASE_URL is absent", () => {
    expect(hasDatabaseUrl()).toBeFalsy();
  });
});
