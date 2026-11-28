import type { HTMLAttributes, ReactNode } from 'react';
export default function Section({ children, className = '', ...props }: HTMLAttributes<HTMLElement> & { children: ReactNode }) {
  return <section className={`section-gap ${className}`} {...props}>{children}</section>;
}
