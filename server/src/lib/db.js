import pg from 'pg';
const { Pool } = pg;
// If DATABASE_URL is not yet set (e.g. Render injects it at runtime), create a pool
// that will retry on first use rather than failing immediately.
export const pool = new Pool({ connectionString: process.env.DATABASE_URL || '', max: Number(process.env.DB_POOL_MAX || 10), idleTimeoutMillis: 30_000, connectionTimeoutMillis: 5_000, ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: true } : undefined });
pool.on('error', err => console.error('[prod] Unexpected PostgreSQL pool error', err));
