'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import BrandMark from '@/components/BrandMark';
import { SITE_NAME, WHATSAPP_URL } from '@/lib/site';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/razcode', label: 'RazCode' },
  { href: '/hub', label: 'Intelligence Hub' },
  { href: '/industries', label: 'Industries' },
  { href: '/assessments', label: 'Assessments' },
  { href: '/features', label: 'Features' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Always close the mobile menu when the route changes, so it can never be
  // left stuck open over a new page.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line/50 bg-bg/80 backdrop-blur-md">
      <div className="section-gap h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold tracking-tight text-fg hover:text-brand transition-colors"
        >
          <BrandMark />
          <span>{SITE_NAME}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-5 lg:gap-6" aria-label="Main navigation">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-muted hover:text-fg transition-colors">
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg bg-brand/10 border border-brand text-brand px-3 py-1.5 text-sm font-semibold hover:bg-brand/20 transition-colors btn-float"
          >
            Get in touch
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with Raznet Solutions on WhatsApp"
            title="Chat with us on WhatsApp"
            className="inline-flex items-center justify-center rounded-full border border-line/60 bg-surface/60 p-1.5 transition hover:border-[#25D366] hover:bg-[#25D366]/10"
          >
            <img src="/images/whatsapp-icon.svg" alt="" width={18} height={18} className="h-[18px] w-[18px]" />
          </a>
        </nav>
        <button
          type="button"
          className="md:hidden -mr-2 p-2 text-fg/80 hover:text-fg active:bg-surface/60 rounded-lg"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <line x1="2" y1="11" x2="20" y2="11" />
              ) : (
                <>
                  <line x1="2" y1="5.5" x2="20" y2="5.5" />
                  <line x1="2" y1="11" x2="20" y2="11" />
                  <line x1="2" y1="16.5" x2="20" y2="16.5" />
                </>
              )}
            </g>
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="md:hidden border-t border-line/50 bg-bg/95 backdrop-blur-md" aria-label="Mobile navigation">
          <div className="section-gap py-3 flex flex-col gap-2 max-h-[calc(100vh-4rem)] overflow-y-auto">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-fg/80 hover:text-fg py-1"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center justify-center rounded-lg border border-brand text-brand px-3 py-2 text-sm font-semibold"
              onClick={() => setOpen(false)}
            >
              Get in touch
            </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with Raznet Solutions on WhatsApp"
            title="Chat with us on WhatsApp"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-full border border-line/60 bg-surface/60 p-1.5 transition hover:border-[#25D366] hover:bg-[#25D366]/10"
          >
            <img src="/images/whatsapp-icon.svg" alt="" width={18} height={18} className="h-[18px] w-[18px]" />
          </a>
          </div>
        </nav>
      )}
    </header>
  );
}
