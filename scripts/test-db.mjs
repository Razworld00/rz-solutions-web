// Tests the PostgreSQL tables used by the enquiry and assessment API routes.
// Usage: DATABASE_URL=postgres://... node scripts/test-db.mjs
import { readFileSync } from 'node:fs';
import { Pool } from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('test-db: set DATABASE_URL to a PostgreSQL connection string');
  process.exit(1);
}

const pool = new Pool({ connectionString: url });
try {
  const schema = readFileSync(new URL('../db/schema.sql', import.meta.url), 'utf8');
  await pool.query(schema);

  const enc = await pool.query(
    `INSERT INTO enquiries (company_name, contact_name, email, phone, service_interest, message, source)
     VALUES ($1, $2, $3, $4, $5, $6, 'script-test')
     RETURNING id, created_at, company_name, contact_name, email, phone, service_interest, message, source`,
    ['Test Co', 'Raz', 'test@example.com', '+2721000000', 'digital-transformation', 'Script test message.']
  );
  const asm = await pool.query(
    `INSERT INTO assessments (assessment_id, score, tier, responses, email)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, created_at, assessment_id, score, tier, responses, email`,
    ['business-automation-readiness', 14, 'Growing', { manual_processes: 2, automation_tools: 3, data_consistency: 2, system_integration: 3, ai_pilots: 2 }, 'test@example.com']
  );

  console.log('enquiry row:', JSON.stringify(enc.rows[0], null, 2));
  console.log('assessment row:', JSON.stringify(asm.rows[0], null, 2));
  if (enc.rows[0]?.contact_name !== 'Raz') throw new Error('enquiry insert mismatch');
  if (asm.rows[0]?.tier !== 'Growing') throw new Error('assessment insert mismatch');
  console.log('test-db: OK');
} catch (err) {
  console.error('test-db FAILED:', err);
  process.exit(1);
} finally {
  await pool.end();
}
