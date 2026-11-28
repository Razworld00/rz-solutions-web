'use client';

import { useState } from 'react';
import { SERVICE_DIVISIONS } from '@/lib/services';

const INTEREST_OPTIONS = [
  'Other',
  ...SERVICE_DIVISIONS.map((d) => d.name),
  'RazCode',
  'Business assessments',
  'Intelligence Hub',
  'All of the above',
];

export default function ContactForm() {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceInterest, setServiceInterest] = useState('Other');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setNotice(null);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName: companyName.trim() || null,
          contactName: contactName.trim(),
          email: email.trim(),
          phone: phone.trim() || null,
          serviceInterest: serviceInterest.trim() || 'Other',
          message: message.trim(),
          source: 'website',
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        throw new Error(
          (data && typeof data.error === 'string' ? data.error : '') ||
            'Please check the form and try again.'
        );
      }
      const id = data?.id ? ` (ref ${data.id})` : '';
      setNotice({ type: 'ok', text: `Thank you, ${contactName.trim() || 'you'}. Your enquiry has been recorded${id}. We will respond shortly.` });
      setCompanyName('');
      setContactName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setServiceInterest('Other');
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Something went wrong. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-wider text-muted">Contact name</label>
          <input
            id="contact-name"
            name="contactName"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-lg border border-line bg-bg-2 px-3 py-2 text-sm text-fg placeholder:text-muted focus:outline-none focus:border-brand"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-line bg-bg-2 px-3 py-2 text-sm text-fg placeholder:text-muted focus:outline-none focus:border-brand"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="company-name" className="text-xs font-semibold uppercase tracking-wider text-muted">Organisation (optional)</label>
          <input
            id="company-name"
            name="companyName"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Company or organisation"
            className="w-full rounded-lg border border-line bg-bg-2 px-3 py-2 text-sm text-fg placeholder:text-muted focus:outline-none focus:border-brand"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider text-muted">Phone (optional)</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+27 21 555 5555"
            className="w-full rounded-lg border border-line bg-bg-2 px-3 py-2 text-sm text-fg placeholder:text-muted focus:outline-none focus:border-brand"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="service-interest" className="text-xs font-semibold uppercase tracking-wider text-muted">Service interest</label>
          <select
            id="service-interest"
            name="serviceInterest"
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            className="w-full rounded-lg border border-line bg-bg-2 px-3 py-2 text-sm text-fg focus:outline-none focus:border-brand"
          >
            {INTEREST_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5 md:col-span-2">
          <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-muted">Message</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your project, idea or question."
            className="w-full rounded-lg border border-line bg-bg-2 px-3 py-2 text-sm text-fg placeholder:text-muted focus:outline-none focus:border-brand resize-y"
          />
        </div>
      </div>
      {notice ? (
        <p
          role="status"
          className={`text-sm ${
            notice.type === 'ok'
              ? 'text-brand-2 bg-brand-2/5 border border-brand-2/30 rounded-lg px-4 py-3'
              : 'text-brand-3 bg-brand-3/5 border border-brand-3/30 rounded-lg px-4 py-3'
          }`}
        >
          {notice.text}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-brand/10 border border-brand text-brand px-5 py-2.5 text-sm font-semibold hover:bg-brand/20 transition-colors disabled:opacity-50 btn-float"
      >
        {loading ? 'Sending…' : 'Send enquiry'}
      </button>
    </form>
  );
}
