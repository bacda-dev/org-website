import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, type ProductionLink } from '@/lib/site';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button-variants';
import { AmbientField } from './ambient-field';

/**
 * 404 body — a centred glass card with navigation and a few productions.
 * Shared by the root `app/not-found.tsx` (unknown URLs) and the public
 * route-group `not-found.tsx` (e.g. an unknown event slug).
 */
export function NotFoundContent({ suggestions }: { suggestions: ProductionLink[] }) {
  return (
    <section className="relative isolate flex min-h-[85vh] items-center overflow-hidden bg-ink pb-20 pt-36 md:pt-44">
      <AmbientField variant="stage" />
      <div className="container relative">
        <div className="glass mx-auto max-w-3xl rounded-glass-lg p-8 md:p-12">
          <p className="flex items-center gap-4 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-cream/80">
            Error 404
            <span aria-hidden="true" className="inline-block h-px w-10 bg-amber" />
            <span className="text-amber-light">Off the stage</span>
          </p>
          <h1 className="mt-6 display-lg text-cream">This page slipped off the stage.</h1>
          <p className="mt-6 max-w-xl text-lg leading-[1.6] text-cream/85">
            The page you&apos;re looking for may have moved or never existed.
            Try one of these instead.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className={cn(buttonVariants({ variant: 'glass-amber', size: 'lg' }), 'pl-6 pr-2')}
            >
              <span>Back to home</span>
              <span
                aria-hidden="true"
                className="inline-flex size-9 items-center justify-center rounded-full bg-ink/15"
              >
                <ArrowRight className="size-4" />
              </span>
            </Link>
            <Link href="/events" className={cn(buttonVariants({ variant: 'glass-ghost', size: 'lg' }), 'px-6')}>
              Browse events
            </Link>
          </div>

          <nav aria-label="Site pages" className="mt-10 border-t border-cream/10 pt-8">
            <ul className="flex flex-wrap gap-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex h-10 items-center rounded-full border border-cream/20 bg-cream/[0.03] px-4 text-sm text-cream/90 shadow-glass-hi transition-colors hover:border-cream/45 hover:text-cream"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {suggestions.length > 0 && (
            <div className="mt-10">
              <h2 className="label-eyebrow-muted">Recent productions</h2>
              <ul className="mt-4 divide-y divide-cream/10 border-y border-cream/10">
                {suggestions.map((e) => (
                  <li key={e.slug}>
                    <Link
                      href={`/events/${e.slug}`}
                      className="group flex items-center justify-between gap-4 py-4 text-cream transition-colors hover:text-amber-light"
                    >
                      <span className="font-display text-xl md:text-2xl">{e.title}</span>
                      <ArrowUpRight className="size-4 shrink-0 text-cream/70 group-hover:text-amber-light" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
