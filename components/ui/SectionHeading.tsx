import type { ReactNode } from 'react';
export default function SectionHeading({ eyebrow, title, children, centered = false }: { eyebrow: string; title: string; children?: ReactNode; centered?: boolean }) {
  return <div className={`mb-10 ${centered ? 'mx-auto text-center' : ''}`}>
    <p className="section-kicker mb-4">{eyebrow}</p>
    <h2 className="section-title max-w-3xl">{title}</h2>
    {children ? <div className="section-copy mt-4">{children}</div> : null}
  </div>;
}
