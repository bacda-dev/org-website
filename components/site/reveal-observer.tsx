'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';

/**
 * RevealObserver — one IntersectionObserver for every `[data-reveal]`
 * element on the page (see components/sections/reveal.tsx).
 *
 * Only elements that start BELOW the viewport are marked "pending", so
 * nothing already on screen ever jumps. Re-scans on route change.
 * Does nothing under prefers-reduced-motion or without IO support.
 */
export function RevealObserver() {
  const pathname = usePathname();

  React.useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'shown');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );

    const vh = window.innerHeight;
    document
      .querySelectorAll<HTMLElement>('[data-reveal=""]')
      .forEach((el) => {
        if (el.getBoundingClientRect().top > vh) {
          el.setAttribute('data-reveal', 'pending');
          io.observe(el);
        }
      });

    return () => {
      io.disconnect();
      // Never leave persistent (layout-level) elements stuck offset.
      document
        .querySelectorAll<HTMLElement>('[data-reveal="pending"]')
        .forEach((el) => el.setAttribute('data-reveal', ''));
    };
  }, [pathname]);

  return null;
}
