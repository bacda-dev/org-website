import { Reveal, RevealItem } from '@/components/sections/reveal';

/**
 * StatsStrip — four static-glass tiles with Fraunces numerals.
 *
 * Valid <dl>: each tile is a <div> containing only <dt>/<dd> (the detail
 * line is a second <dd>). Values default to BACDA's footprint per PRD
 * §2.1; `items` lets admin-driven copy override later.
 */
export interface StatItem {
  label: string;
  value: string;
  detail?: string;
}

const DEFAULT_STATS: StatItem[] = [
  { label: 'Est.', value: '2002', detail: 'A community of dancers' },
  { label: 'Nonprofit', value: '2018', detail: 'Registered NGO' },
  { label: 'Productions', value: '20+', detail: 'NABC, originals, recitals' },
  { label: 'Dancers', value: '100+', detail: 'Across the U.S. & beyond' },
];

export function StatsStrip({ items }: { items?: StatItem[] }) {
  const stats = items && items.length > 0 ? items : DEFAULT_STATS;
  return (
    <section aria-labelledby="stats-heading" className="relative bg-ink py-16 md:py-20">
      <div className="container">
        <Reveal>
          <h2 id="stats-heading" className="label-eyebrow-muted">
            By the numbers
          </h2>
        </Reveal>
        <dl className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-4 md:gap-4">
          {stats.map((s, i) => (
            <RevealItem
              key={s.label}
              delay={i * 0.06}
              className="glass-static flex flex-col rounded-glass p-5 md:p-7"
            >
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.3em] text-cream/75">
                {s.label}
              </dt>
              <dd className="order-first mb-4 font-display text-5xl leading-none tracking-tight text-cream md:text-6xl">
                {s.value}
              </dd>
              {s.detail && (
                <dd className="mt-2 text-sm leading-relaxed text-cream/75">{s.detail}</dd>
              )}
            </RevealItem>
          ))}
        </dl>
      </div>
    </section>
  );
}
