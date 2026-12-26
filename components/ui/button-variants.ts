import { cva, type VariantProps } from 'class-variance-authority';

/**
 * Button variant map — kept in a plain (non-client) module so Server
 * Components can style links with `buttonVariants()` directly.
 *
 * Variants:
 *   - default     : filled amber, ink text
 *   - outline     : cream hairline, transparent bg
 *   - ghost       : text-only, cream tint on hover
 *   - destructive : error fill (admin)
 *   - link        : inline underline-on-hover
 *   - glass       : regular frosted glass pill (cream text)
 *   - glass-amber : tinted amber glass — the primary public CTA
 *   - glass-ghost : hairline glass outline, no fill until hover
 *
 * Sizes: sm (36px), md (44px touch target), lg (52px), icon (44px square).
 */
export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap',
    'font-sans font-medium tracking-tight',
    'rounded-full',
    'transition-colors duration-200 ease-out',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink',
    'disabled:pointer-events-none disabled:opacity-50',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ].join(' '),
  {
    variants: {
      variant: {
        default:
          'bg-amber text-ink hover:bg-amber-dark active:bg-amber-dark',
        outline:
          'border border-cream/30 bg-transparent text-cream hover:border-cream/60 hover:bg-cream/5',
        ghost:
          'bg-transparent text-cream/80 hover:bg-cream/5 hover:text-cream',
        destructive:
          'bg-error text-cream hover:bg-error/90 active:bg-error/80',
        link:
          'text-amber-light underline-offset-4 hover:underline p-0 h-auto rounded-none',
        glass:
          'glass glass-interactive text-cream hover:text-cream',
        'glass-amber':
          'glass-amber font-semibold hover:-translate-y-px motion-reduce:hover:translate-y-0',
        'glass-ghost':
          'border border-cream/25 bg-cream/[0.03] text-cream shadow-glass-hi hover:border-cream/45 hover:bg-cream/[0.07]',
      },
      size: {
        sm: 'h-9 px-4 text-sm [&_svg]:size-4',
        md: 'h-11 px-5 text-sm md:min-h-[44px] [&_svg]:size-4',
        lg: 'h-[52px] px-7 text-base [&_svg]:size-5',
        icon: 'h-11 w-11 [&_svg]:size-5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
