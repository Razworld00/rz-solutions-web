import type { ReactNode } from 'react';
export default function Badge({ children, tone = 'blue' }: { children: ReactNode; tone?: 'blue' | 'cyan' | 'violet' | 'neutral' }) {
  const tones = {
    blue: 'border-brand/30 bg-brand/10 text-brand',
    cyan: 'border-brand-2/30 bg-brand-2/10 text-brand-2',
    violet: 'border-violet/30 bg-violet/10 text-violet',
    neutral: 'border-line bg-white/[.03] text-muted',
  };
  return <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.13em] ${tones[tone]}`}>{children}</span>;
}
