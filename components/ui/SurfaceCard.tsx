import type { ReactNode } from 'react';
export default function SurfaceCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`premium-card p-6 sm:p-7 ${className}`}>{children}</div>;
}
