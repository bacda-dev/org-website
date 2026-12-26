import Link from 'next/link';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/site';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button-variants';
import { AmbientField } from '@/components/site/ambient-field';
import { Reveal } from './reveal';

/**
 * FeaturedEventFallback — the Featured slot when no upcoming event exists.
 *
 * A "Between seasons" glass card. It promises nothing that doesn't exist
 * (no newsletter): the CTAs are the archive and BACDA's Instagram.
 */
export function FeaturedEventFallback() {
  return (
    <section
      aria-labelledby="featured-fallback-heading"
      className="relative isolate overflow-hidden bg-ink py-20 md:py-28"
    >
      <AmbientField variant="warm" />
      <div className="container relative">
        <Reveal className="glass grid gap-10 rounded-glass-lg p-8 md:grid-cols-12 md:gap-14 md:p-14">
          <div className="md:col-span-4">
            <span className="label-eyebrow">Between seasons</span>
            <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.3em] text-cream/75">
              Programming in development
            </p>
          </div>

          <div className="md:col-span-8">
            <h2 id="featured-fallback-heading" className="display-lg text-cream">
              We&rsquo;re on the floor
              <br />
              between productions.
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-[1.65] text-cream/85">
              BACDA is working on what comes next. In the meantime, the archive
              speaks for itself — twenty-plus productions since 2002, across
              NABC ceremonies, original musical productions, and community
              festival nights.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/events"
                className={cn(buttonVariants({ variant: 'glass-amber', size: 'lg' }), 'pl-6 pr-2')}
              >
                <span>Browse past productions</span>
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 items-center justify-center rounded-full bg-ink/15"
                >
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: 'glass-ghost', size: 'lg' }), 'px-6')}
              >
                <Instagram aria-hidden="true" />
                <span>
                  Follow on Instagram
                  <span className="sr-only"> ({INSTAGRAM_HANDLE})</span>
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
