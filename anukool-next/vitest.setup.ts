// Vitest setup — shared helpers for the Anukool test suite.
// VERIFIED_OFFLINE (2026-10-26): authored without a live database.

export const hasDatabaseUrl = () => Boolean(process.env.DATABASE_URL);