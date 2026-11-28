import { Pool, type QueryResult } from 'pg';

let pool: Pool | null = null;

function getPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not configured');
  }
  if (!pool) {
    pool = new Pool({ connectionString, max: 5, idleTimeoutMillis: 10000 });
  }
  return pool;
}

export async function query(sql: string, values?: unknown[]): Promise<QueryResult> {
  return getPool().query(sql, values);
}

export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
  }
}
