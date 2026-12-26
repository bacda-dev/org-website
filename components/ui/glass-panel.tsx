import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * GlassPanel — the Concert-Hall Glass surface primitive (STYLE.md §5).
 *
 *   thin    0.45 tint, 12px blur — chips / badges over flat ink only
 *   regular 0.62 tint, 24px blur — cards, panels (AA body text)
 *   strong  0.78 tint, 28px blur — text over photos, menus (AAA)
 *   static  0.62 tint, no blur   — tiles inside grids / carousels
 *
 * `interactive` adds hover lift + the specular highlight (pair with
 * `useSpecular` in a client component for pointer tracking).
 * Server component; polymorphic via `as`.
 */
export const glassPanelVariants = cva('', {
  variants: {
    variant: {
      thin: 'glass-thin',
      regular: 'glass',
      strong: 'glass-strong',
      static: 'glass-static',
    },
    radius: {
      sm: 'rounded-glass-sm',
      md: 'rounded-glass',
      lg: 'rounded-glass-lg',
      full: 'rounded-full',
    },
    interactive: {
      true: 'glass-interactive',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'regular',
    radius: 'md',
    interactive: false,
  },
});

type GlassTag =
  | 'div'
  | 'section'
  | 'article'
  | 'aside'
  | 'li'
  | 'ul'
  | 'ol'
  | 'figure'
  | 'header'
  | 'nav';

export interface GlassPanelProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof glassPanelVariants> {
  as?: GlassTag;
}

export function GlassPanel({
  as: Tag = 'div',
  variant,
  radius,
  interactive,
  className,
  children,
  ...rest
}: GlassPanelProps) {
  return (
    <Tag
      className={cn(glassPanelVariants({ variant, radius, interactive }), className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
