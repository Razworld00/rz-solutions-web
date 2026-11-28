import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import { notifyInternal } from '@/lib/email';

const ASSESSMENT_IDS = ['business-automation-readiness', 'ai-readiness'];

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const data = (body ?? {}) as Record<string, unknown>;
  const errors: string[] = [];

  const assessmentId = typeof data.assessment === 'string' ? data.assessment.trim() : '';
  const score = typeof data.score === 'number' && Number.isInteger(data.score) ? data.score : null;
  const tier = typeof data.tier === 'string' ? data.tier.trim() : '';
  const responses = data.responses && typeof data.responses === 'object' ? data.responses : null;
  const email = typeof data.email === 'string' && data.email.trim() ? data.email.trim() : null;

  if (!ASSESSMENT_IDS.includes(assessmentId)) {
    errors.push(`Unknown assessment id: ${assessmentId || '(empty)'}.`);
  }
  if (score === null || score < 0 || score > 50) {
    errors.push('Score must be an integer between 0 and 50.');
  }
  if (!tier) {
    errors.push('Tier is required.');
  }
  if (!responses) {
    errors.push('Responses are required.');
  }

  if (errors.length) {
    return NextResponse.json({ error: errors.join(' ') }, { status: 400 });
  }

  try {
    const res = await sql`
      INSERT INTO assessments (assessment_id, score, tier, responses, email)
      VALUES (${assessmentId}, ${score}, ${tier}, ${JSON.stringify(responses)}, ${email})
      RETURNING id
    `;
    const id = res[0]?.id ?? null;
    await notifyInternal(
      `New assessment result${id ? ` #${id}` : ''} — ${assessmentId}`,
      `Assessment: ${assessmentId}\nScore: ${score}\nTier: ${tier}\nEmail: ${email || '(not provided)'}`
    );
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error('[assessment] insert failed:', err);
    return NextResponse.json(
      { error: 'We could not save your assessment result. Please try again later.' },
      { status: 500 }
    );
  }
}
