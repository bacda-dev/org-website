import type { MissionPillar } from '@/lib/data/about-fallback';
import { Reveal, RevealItem } from '@/components/sections/reveal';
import { AmbientField } from '@/components/site/ambient-field';

/**
 * Mission — the intro statement plus the B·A·C·D pillars as four glass
 * cards (from the mission statement's "B is for Bridge…" breakdown).
 */
export function MissionCards({ intro, pillars }: { intro: string; pillars: MissionPillar[] }) {
  return (
    <section
      aria-labelledby="mission-heading"
      className="relative isolate overflow-hidden bg-ink py-24 md:py-32"
    >
      <AmbientField variant="warm" />
      <div className="container relative">
        <Reveal>
          <h2 id="mission-heading" className="label-eyebrow">
            Our mission
          </h2>
          {intro && (
            <p className="mt-8 max-w-4xl display-md leading-[1.15] text-cream">{intro}</p>
          )}
        </Reveal>

        {pillars.length > 0 && (
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <RevealItem
                as="li"
                key={p.letter + p.word}
                delay={i * 0.06}
                className="glass rounded-glass p-7"
              >
                <p aria-hidden="true" className="font-display text-7xl leading-none text-amber-light">
                  {p.letter}
                </p>
                <h3 className="mt-6 font-mono text-[0.72rem] uppercase tracking-[0.28em] text-cream/85">
                  {p.letter} is for {p.word}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-cream/85">{p.body}</p>
              </RevealItem>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
