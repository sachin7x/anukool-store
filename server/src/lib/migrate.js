import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { pool } from './db.js';

let hasMigrated = false;

export async function run() {
  if (hasMigrated) return;
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL not set yet');
  try {
    const sql = await readFile(new URL('../../db/schema.sql', import.meta.url), 'utf8');
    await pool.query(sql);
    console.log('Database schema applied.');
    hasMigrated = true;
    process.env.MIGRATIONS_STATUS = 'done';
  } catch (error) {
    process.env.MIGRATIONS_STATUS = 'pending';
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
