import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button-variants';
import { AmbientField } from '@/components/site/ambient-field';
import { Reveal } from '@/components/sections/reveal';

/**
 * JoinCta — closing band before the footer: a large `glass` slab over a
 * strong amber stage light, with a `glass-amber` primary CTA.
 */
export function JoinCta() {
  return (
    <section
      aria-labelledby="join-heading"
      className="relative isolate overflow-hidden bg-ink py-24 md:py-36"
    >
      <AmbientField variant="stage" />
      <div className="container relative">
        <Reveal className="glass mx-auto max-w-5xl rounded-glass-lg px-6 py-14 text-center md:px-16 md:py-20">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.32em] text-amber-light">
            Join the company
          </span>
          <h2 id="join-heading" className="mt-6 font-display leading-[0.98] text-cream display-2xl">
            Stage yours next.
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-cream/85">
            Whether you dance, host, sponsor, or simply love the form — BACDA is
            built on the people who show up. Tell us how you want to be part of
            the next program.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: 'glass-amber', size: 'lg' }),
                'px-7 text-sm uppercase tracking-[0.2em]'
              )}
            >
              Get in touch
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className={cn(buttonVariants({ variant: 'glass-ghost', size: 'lg' }), 'px-7')}
            >
              Read about BACDA
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
