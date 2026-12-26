import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * 25th Anniversary (Silver Jubilee) badge — 2002–2026.
 *
 * Server component, no animation (the old infinite pulse failed WCAG
 * 2.2.2). The artwork sits on a black square; a circular mask
 * (`rounded-full overflow-hidden`) drops the square corners so the badge
 * reads as a medallion on glass. Not `priority` — it is below the fold.
 */
export interface AnniversaryBadgeProps {
  className?: string;
  /** Pixel width hint for `next/image` `sizes` (defaults to 160). */
  size?: number;
}

export function AnniversaryBadge({ className, size = 160 }: AnniversaryBadgeProps) {
  return (
    <div
      className={cn(
        'relative aspect-square select-none overflow-hidden rounded-full',
        'shadow-[0_0_0_1px_rgb(243_178_107/0.25),0_0_60px_-10px_rgb(224_141_47/0.45)]',
        className
      )}
    >
      <Image
        src="/brand/bacda-25-anniversary.png"
        alt="BACDA Silver Jubilee — 25 years of dance, 2002–2026"
        fill
        sizes={`${size}px`}
        className="scale-[1.04] object-contain"
      />
    </div>
  );
}
