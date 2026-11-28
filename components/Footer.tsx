import Link from 'next/link';
import BrandMark from '@/components/BrandMark';
import { SITE_NAME, COMPANY_TAGLINE } from '@/lib/site';

const FOOTER_NAV = [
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

export default function Footer() {
  return (
    <footer className="mt-20 sm:mt-24 border-t border-line/50">
      <div className="section-gap py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 space-y-3">
          <Link href="/" className="inline-flex items-center gap-2 font-bold tracking-tight text-fg hover:text-brand transition-colors">
            <BrandMark />
            <span>{SITE_NAME}</span>
          </Link>
          <p className="text-sm text-muted leading-relaxed max-w-sm">{COMPANY_TAGLINE}</p>
          <p className="text-xs text-muted leading-relaxed">
            Contact us through the corporate website — verified business details are confirmed with the official registers before publication.
          </p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-3">Quick links</h3>
          <ul className="space-y-2 text-sm">
            {FOOTER_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted hover:text-fg transition-colors">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-3">Enquiries</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/contact" className="text-muted hover:text-fg transition-colors">Contact form & lead capture</Link></li>
            <li><Link href="/assessments" className="text-muted hover:text-fg transition-colors">Business assessments</Link></li>
            <li><Link href="/hub" className="text-muted hover:text-fg transition-colors">Intelligence Hub</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line/50 section-gap flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
        <p>© {new Date().getFullYear()} {SITE_NAME}.</p>
        <p>{FOOTER_NAV.length} pages — practical innovation for African organisations.</p>
      </div>
    </footer>
  );
}
