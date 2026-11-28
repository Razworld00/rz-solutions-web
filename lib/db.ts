// Edge-compatible database client for Cloudflare Pages Functions.
// Uses @neondatabase/serverless (HTTP/WebSocket protocol) instead of Node's `pg`,
// which does not run on Cloudflare's edge runtime.
import { neon, type NeonQueryFunction } from '@neondatabase/serverless';

type SqlClient = NeonQueryFunction<false, false>;

let client: SqlClient | null = null;

function getClient(): SqlClient {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not configured');
  }
  if (!client) {
    client = neon(connectionString);
  }
  return client;
}

// Tagged-template SQL helper. Use like:
//   await sql`INSERT INTO enquiries (...) VALUES (${a}, ${b}) RETURNING id`
export function sql(strings: TemplateStringsArray, ...values: unknown[]) {
  return getClient()(strings, ...values);
}

export async function closePool(): Promise<void> {
  client = null;
}
