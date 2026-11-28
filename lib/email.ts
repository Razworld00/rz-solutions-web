// Optional Resend notifications. Missing configuration is not an error:
// the site keeps working and Gmail remains the fallback contact channel.
const FROM = process.env.RESEND_FROM || 'Raznet Solutions <onboarding@resend.dev>';
const NOTIFY_TO = process.env.RESEND_NOTIFY_TO || 'bathie28@gmail.com';

export async function notifyInternal(subject: string, text: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [NOTIFY_TO], subject, text }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch (error) {
    console.error('[email] notification failed:', error instanceof Error ? error.message : 'unknown');
    return false;
  }
}
