import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * BACDA Logo — single source of truth for rendering the brand mark.
 *
 * Uses the authentic full-colour mark (`/brand/bacda-logo-full.png`, warm
 * gradient dancer on transparent). The simplified mono SVGs in
 * /public/brand are not faithful enough to the real artwork to replace it,
 * and next/image serves a small resized WebP/AVIF, so the large source PNG
 * never ships to the browser.
 *
 * The intrinsic request is ~1.75× the display size so the mark stays crisp
 * when the nav scales it up on the home hero.
 */
type LogoVariant = 'color' | 'mono-light' | 'mono-dark';
type LogoSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';

const SIZES: Record<LogoSize, { px: number; cls: string }> = {
  sm: { px: 36, cls: 'size-9' },
  md: { px: 44, cls: 'size-11' },
  lg: { px: 56, cls: 'size-14' },
  xl: { px: 72, cls: 'size-[72px]' },
  '2xl': { px: 88, cls: 'size-[88px]' },
  '3xl': { px: 112, cls: 'size-28' },
};

export interface LogoProps {
  /** Kept for call-site compatibility; every variant renders the colour mark. */
  variant?: LogoVariant;
  size?: LogoSize;
  className?: string;
  priority?: boolean;
}

export function Logo({ size = 'md', className, priority = false }: LogoProps) {
  const { px, cls } = SIZES[size];
  const intrinsic = Math.round(px * 1.75);
  return (
    <Image
      src="/brand/bacda-logo-full.png"
      alt="Bay Area Creative Dance Academy"
      width={intrinsic}
      height={intrinsic}
      priority={priority}
      className={cn('select-none object-contain', cls, className)}
    />
  );
}
