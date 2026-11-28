'use client';

// Direct WhatsApp message to Bathandwa Samfumfana, Director of Raznet Solutions (Pty) Ltd.
// Number as provided: +27 83670 1391 (E.164: 27836701391).
const WHATSAPP_HREF =
  'https://wa.me/27836701391?text=Hello%2C+I+was+reached+via+the+Raznet+Solutions+website';

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Bathandwa Samfumfana on WhatsApp"
      title="WhatsApp — message us"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-xl transition-all hover:scale-110 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-white/40"
    >
      <span className="absolute -inset-1.5 rounded-full bg-whatsapp/25 animate-pulse" />
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="relative h-7 w-7">
        <path
          d="M12 2a10 10 0 0 0-9.95 11.89L2 20l2.17-5.04A9.98 9.98 0 0 0 12 22a10 10 0 0 0 8-2.04 2 2 0 0 0 0-2.92 2 2 0 0 0-2.91 0 2 2 0 0 0-.44 1.64 2.32 2.32 0 0 0 1.5 1.47 10 10 0 0 0-5.5-9.7 10 10 0 0 0-3.5-.9z"
          fill="white"
        />
        <rect x="11" y="8" width="4.5" height="4.5" rx="1" fill="white" />
      </svg>
    </a>
  );
}
