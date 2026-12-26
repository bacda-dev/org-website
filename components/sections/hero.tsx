import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button-variants';
import { AmbientField } from '@/components/site/ambient-field';

/**
 * Home hero — Concert-Hall Glass. Server component (no client JS).
 *
 * Full-bleed performance photograph (the only `priority` image on the
 * page) with ink scrims. The headline sits on the photo; subtitle and
 * CTAs sit in a `glass-strong` card (0.78 tint ⇒ AAA over any pixel).
 * A thin glass ticker runs along the bottom on desktop.
 */
export interface HeroProps {
  imageUrl: string | null;
  headline: string;
  subheadline?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  ctaExternal?: boolean;
}

export function Hero({
  imageUrl,
  headline,
  subheadline,
  ctaLabel,
  ctaHref,
  ctaExternal = false,
}: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="grain relative isolate flex min-h-[92svh] w-full items-end overflow-hidden bg-ink"
    >
      <div className="absolute inset-0">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt=""
            fill
            priority
            quality={70}
            sizes="100vw"
            className="object-cover object-[50%_30%]"
          />
        ) : (
          <div className="absolute inset-0 bg-ink-100" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/90 via-ink/50 to-transparent md:h-52"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/25 to-ink"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/20 to-transparent"
        />
      </div>
      <AmbientField variant="hero" />

      <div className="container relative z-10 pb-20 pt-40 md:pb-28 md:pt-52">
        <p className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.3em] text-amber-light">
          <span aria-hidden="true" className="inline-block h-px w-10 bg-amber" />
          Bay Area Creative Dance Academy
        </p>

        <h1
          id="hero-heading"
          className="mt-6 max-w-[15ch] text-cream drop-shadow-[0_2px_24px_rgb(0_0_0/0.45)] display-xl"
        >
          {headline}
        </h1>

        {(subheadline || (ctaHref && ctaLabel)) && (
          <div className="glass-strong mt-10 max-w-xl rounded-glass-lg p-6 md:p-8">
            {subheadline && (
              <p className="text-base leading-[1.65] text-cream/90 md:text-lg">
                {subheadline}
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {ctaHref && ctaLabel && (
                <HeroCta href={ctaHref} label={ctaLabel} external={ctaExternal} />
              )}
              <Link
                href="/about"
                className={cn(buttonVariants({ variant: 'glass-ghost', size: 'lg' }), 'px-6')}
              >
                Our story
              </Link>
            </div>
          </div>
        )}
      </div>

      <div
        aria-hidden="true"
        className="glass-thin absolute inset-x-0 bottom-0 z-10 hidden h-11 items-center rounded-none border-x-0 border-b-0 md:flex"
      >
        <div className="container flex items-center justify-between font-mono text-[0.66rem] uppercase tracking-[0.3em] text-cream/80">
          <span>Est. 2002</span>
          <span>Classical · Contemporary · Fusion</span>
          <span className="text-amber-light">Foster the Love of Dance</span>
        </div>
      </div>
    </section>
  );
}

function HeroCta({
  href,
  label,
  external,
}: {
  href: string;
  label: string;
  external: boolean;
}) {
  const cls = cn(buttonVariants({ variant: 'glass-amber', size: 'lg' }), 'pl-6 pr-2');
  const inner = (
    <>
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="inline-flex size-9 items-center justify-center rounded-full bg-ink/15"
      >
        <ArrowUpRight className="size-4" />
      </span>
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
