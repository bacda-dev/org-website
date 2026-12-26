import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Reveal — server-rendered scroll reveal (no framer-motion).
 *
 * Content is ALWAYS visible (opacity is never touched). Elements carry a
 * `data-reveal` attribute; the single client `RevealObserver` mounted in
 * the public layout marks off-screen ones "pending" (12px lower) and
 * flips them to "shown" once as they enter the viewport. Without JS, for
 * crawlers, and under reduced motion, nothing moves.
 *
 * `delay` (seconds) maps to the dynamic custom property `--reveal-delay`.
 */
type RevealStyle = React.CSSProperties & { '--reveal-delay'?: string };

function delayStyle(delay: number | undefined): RevealStyle | undefined {
  if (!delay) return undefined;
  return { '--reveal-delay': `${Math.round(delay * 1000)}ms` };
}

export interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  delay?: number;
}

export function Reveal({ children, className, delay, ...rest }: RevealProps) {
  return (
    <div
      data-reveal=""
      className={cn(className)}
      style={delayStyle(delay)}
      {...rest}
    >
      {children}
    </div>
  );
}

/** Group wrapper — children reveal individually via RevealItem. */
export function StaggerGroup({
  children,
  className,
  as: Tag = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  /** Kept for API compatibility; stagger is handled per item. */
  step?: number;
  as?: 'div' | 'ul' | 'ol' | 'section';
}) {
  return <Tag className={cn(className)}>{children}</Tag>;
}

export function RevealItem({
  children,
  className,
  as: Tag = 'div',
  delay,
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'li' | 'div' | 'article';
  delay?: number;
}) {
  return (
    <Tag data-reveal="" className={cn(className)} style={delayStyle(delay)}>
      {children}
    </Tag>
  );
}
