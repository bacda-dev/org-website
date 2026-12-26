import { AnniversaryBadge } from '@/components/brand/anniversary-badge';
import { AmbientField } from '@/components/site/ambient-field';
import { GlassChip } from '@/components/ui/glass-chip';

/**
 * Anniversary band — sits directly under the hero on the home page.
 *
 * A centred `glass` medallion card over a soft gold ambient field: the
 * circular-masked Silver Jubilee badge, "25 · Years of dance", and a
 * short caption. No looping animation.
 */
export function AnniversaryBand() {
  return (
    <section
      aria-labelledby="jubilee-heading"
      className="relative isolate overflow-hidden bg-ink py-16 md:py-24"
    >
      <AmbientField variant="gold" />
      <div className="container relative">
        <div className="glass mx-auto grid max-w-5xl items-center gap-8 rounded-glass-lg p-6 sm:p-8 md:grid-cols-12 md:gap-10 md:p-12">
          <div className="flex justify-center md:col-span-4">
            <AnniversaryBadge size={240} className="w-44 sm:w-52 md:w-full md:max-w-[240px]" />
          </div>

          <div className="text-center md:col-span-8 md:text-left">
            <GlassChip tone="amber" solid>
              Silver Jubilee · 2002 — 2026
            </GlassChip>
            <h2
              id="jubilee-heading"
              className="mt-6 flex flex-wrap items-baseline justify-center gap-x-4 text-cream md:justify-start"
            >
              <span className="font-display text-7xl leading-none tracking-tight md:text-8xl">
                25
              </span>
              <span className="font-mono text-sm uppercase tracking-[0.3em] text-cream/85">
                Years of dance
              </span>
            </h2>
            <p className="mt-5 font-display text-2xl leading-snug text-cream md:text-3xl">
              Twenty-five years of dance, told in movement.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream/80 md:mx-0">
              We&apos;re celebrating BACDA&apos;s silver jubilee — a quarter
              century of classical, contemporary, and fusion Indian dance from
              the San Francisco Bay Area.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
