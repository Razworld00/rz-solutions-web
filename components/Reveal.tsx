'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  amount?: number;
}

/**
 * Fades content in when it enters the viewport (scroll reveal).
 *
 * Visibility is never allowed to depend solely on IntersectionObserver firing:
 * mobile browsers and fast jumps can skip the observer callback, which used to
 * leave whole sections at opacity 0 (blank content). On small screens content
 * is shown immediately, and everywhere else a scroll fallback catches anything
 * the observer missed.
 */
export default function Reveal({ children, delay = 0, className = '', amount = 0.1 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Mobile / no observer support: show everything straight away.
    if (typeof IntersectionObserver === 'undefined' || window.innerWidth < 768) {
      setVisible(true);
      return;
    }

    let raf = 0;
    const show = () => {
      setVisible(true);
      cleanup();
    };
    // Fallback for elements the observer never reported (e.g. a fast scroll
    // that jumped straight past them). Anything at or above the fold counts.
    const check = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight) show();
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(check);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) show();
      },
      { threshold: amount }
    );
    const cleanup = () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll, true);
      cancelAnimationFrame(raf);
    };

    io.observe(el);
    window.addEventListener('scroll', onScroll, true);
    check();
    return cleanup;
  }, [amount]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(18px)',
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}
