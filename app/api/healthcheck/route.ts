import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export const dynamic = 'force-dynamic';

// Safe diagnostic: reports only the presence of configuration and DB reachability.
// Never returns connection strings, keys or query values.
export async function GET(_request: Request) {
  const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);
  const hasResendKey = Boolean(process.env.RESEND_API_KEY);
  let database = 'not tested';

  if (hasDatabaseUrl) {
    try {
      await sql`SELECT 1 AS ok`;
      database = 'ok';
    } catch (error) {
      const raw = error instanceof Error ? error.message : 'unknown error';
      database = 'error: ' + raw.replace(/postgres(ql)?:\/\/\S+/gi, '[url]').slice(0, 160);
    }
  }

  return NextResponse.json({ hasDatabaseUrl, hasResendKey, database });
}
