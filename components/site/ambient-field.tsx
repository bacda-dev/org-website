import { cn } from '@/lib/utils';

/**
 * AmbientField — CSS-only warm stage light behind glass (STYLE.md §7).
 *
 * Two blurred radial gradients (amber #E08D2F + gold #F4B860 at 6–16%)
 * drawn as pseudo-elements. No images, no JS, no animation. Gives the
 * frosted glass something warm to refract. Decorative: aria-hidden.
 *
 * Parent must be `relative` (and usually `overflow-hidden`); content above
 * it should sit in a `relative` wrapper so it stacks over the field.
 */
export type AmbientVariant = 'hero' | 'warm' | 'gold' | 'stage' | 'cool';

const VARIANT_CLASS: Record<AmbientVariant, string> = {
  hero: 'ambient-hero',
  warm: 'ambient-warm',
  gold: 'ambient-gold',
  stage: 'ambient-stage',
  cool: 'ambient-cool',
};

export function AmbientField({
  variant = 'warm',
  className,
}: {
  variant?: AmbientVariant;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn('ambient-field', VARIANT_CLASS[variant], className)}
    />
  );
}
