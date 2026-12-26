import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * GlassChip — eyebrow, index and date chips on thin glass.
 *
 * `tone="amber"` uses amber-light text (small amber text on glass must
 * never use base amber — STYLE.md §4). `tone="cream"` uses cream/85.
 * `solid` swaps the blurred thin glass for a static ink chip — use it
 * inside grids, carousels and over photos (no backdrop-filter there).
 */
export interface GlassChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'amber' | 'cream';
  solid?: boolean;
  icon?: React.ReactNode;
}

export function GlassChip({
  tone = 'cream',
  solid = false,
  icon,
  className,
  children,
  ...rest
}: GlassChipProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3 py-1.5',
        'font-mono text-[0.66rem] uppercase tracking-[0.26em]',
        solid
          ? 'border border-cream/15 bg-ink/80 shadow-glass-hi'
          : 'glass-thin',
        tone === 'amber' ? 'text-amber-light' : 'text-cream/85',
        className
      )}
      {...rest}
    >
      {icon}
      {children}
    </span>
  );
}
