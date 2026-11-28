import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { SERVICE_DIVISIONS } from '@/lib/services';

const SERVICE_INTERESTS = new Set([
  'Other',
  ...SERVICE_DIVISIONS.map((d) => d.name),
  'RazCode',
  'Business assessments',
  'Intelligence Hub',
  'All of the above',
]);

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const data = (body ?? {}) as Record<string, unknown>;
  const errors: string[] = [];

  const contactName = typeof data.contactName === 'string' ? data.contactName.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const companyName = typeof data.companyName === 'string' ? data.companyName.trim() : '';
  const phone = typeof data.phone === 'string' ? data.phone.trim() : '';
  const serviceInterest = typeof data.serviceInterest === 'string' && data.serviceInterest.trim() ? data.serviceInterest.trim() : 'Other';
  const message = typeof data.message === 'string' ? data.message.trim() : '';

  if (!contactName) errors.push('Contact name is required.');
  if (!email) errors.push('Email address is required.');
  else if (!isValidEmail(email)) errors.push('Please enter a valid email address.');
  if (!message) errors.push('Message is required.');

  if (errors.length) {
    return NextResponse.json({ error: errors.join(' ') }, { status: 400 });
  }

  const interest = SERVICE_INTERESTS.has(serviceInterest) ? serviceInterest : 'Other';

  try {
    const res = await query(
      `INSERT INTO enquiries (company_name, contact_name, email, phone, service_interest, message, source)
       VALUES ($1, $2, $3, $4, $5, $6, 'website')
       RETURNING id`,
      [companyName || null, contactName, email, phone || null, interest, message]
    );
    const id = res.rows[0]?.id;
    return NextResponse.json({ ok: true, id: id ?? null, message: 'Thank you — we will respond shortly.' });
  } catch (err) {
    console.error('[enquiry] insert failed:', err);
    return NextResponse.json(
      { error: 'We could not save your enquiry. Please try again later.' },
      { status: 500 }
    );
  }
}
