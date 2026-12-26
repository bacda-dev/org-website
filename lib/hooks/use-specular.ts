'use client';

import * as React from 'react';

/**
 * useSpecular — pointer-following specular highlight for interactive glass.
 *
 * Sets the dynamic CSS custom properties `--mx` / `--my` (percentages) on
 * the referenced element; `.glass-interactive::before` reads them. This is
 * the allowed inline-style case (dynamic custom properties, CLAUDE.md §6).
 *
 * No-ops on coarse pointers, devices without hover, and under
 * `prefers-reduced-motion: reduce`. Updates are rAF-throttled.
 */
export function useSpecular<T extends HTMLElement>(): React.RefObject<T> {
  const ref = React.useRef<T>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduce.matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty('--mx', `${x.toFixed(1)}%`);
        el.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    };
    const onLeave = () => {
      el.style.removeProperty('--mx');
      el.style.removeProperty('--my');
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return ref;
}
