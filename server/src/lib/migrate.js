import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { pool } from './db.js';

let hasMigrated = false;

export async function run() {
  if (hasMigrated) return;
  // If DATABASE_URL is not yet set (Render injects it at runtime), skip migration
  // and let the server retry on first request. Schema uses CREATE TABLE IF NOT EXISTS,
  // so re-running later is safe.
  if (!process.env.DATABASE_URL) {
    console.log('[migrate] DATABASE_URL not yet set; will retry on next server start.');
    process.env.MIGRATIONS_STATUS = 'pending-retry';
    hasMigrated = true; // mark so we don't keep retrying from migrate.js
    return;
  }
  try {
    const sql = await readFile(new URL('../../db/schema.sql', import.meta.url), 'utf8');
    await pool.query(sql);
    console.log('Database schema applied.');
    hasMigrated = true;
    process.env.MIGRATIONS_STATUS = 'done';
  } catch (error) {
    process.env.MIGRATIONS_STATUS = 'error';
    console.error('[migrate] Schema apply error:', error.message);
    throw error;
  } finally {
    // Don't end the pool here — keep it alive for the server
  }
}

// Auto-run when imported as main script
if (import.meta.url === `file://${process.argv[1]}`) {
  run().catch(e => {
    console.error(e);
    process.exitCode = 1;
    pool.end();
  });
}
