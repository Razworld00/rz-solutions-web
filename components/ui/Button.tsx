import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { href?: string; variant?: 'primary' | 'secondary' | 'ghost'; children: ReactNode; arrow?: boolean };
export default function Button({ href, variant = 'primary', children, arrow = false, className = '', ...props }: Props) {
  const cls = `${variant === 'primary' ? 'btn-primary' : variant === 'secondary' ? 'btn-secondary' : 'text-sm font-semibold text-muted hover:text-fg transition-colors'} ${className}`;
  const content = <>{children}{arrow ? <span aria-hidden="true">↗</span> : null}</>;
  return href ? <Link href={href} className={cls}>{content}</Link> : <button className={cls} {...props}>{content}</button>;
}
