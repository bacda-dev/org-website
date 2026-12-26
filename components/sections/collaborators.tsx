import { Reveal, RevealItem } from '@/components/sections/reveal';

/**
 * Collaborators — renowned artists BACDA has worked with.
 *
 * Name roll on ink (oversized Fraunces) with glass credit chips.
 */
const COLLABORATORS = [
  {
    name: 'Tanushree Shankar',
    credit: 'Choreographer · Tanusree Shankar Dance Company',
    note: 'Workshops & program direction',
  },
  {
    name: 'Mallika Sarabhai',
    credit: 'Dancer & cultural icon · Darpana Academy',
    note: 'Choreography collaboration',
  },
  {
    name: 'Luna Poddar',
    credit: 'Choreographer & dance educator',
    note: 'Original program work',
  },
] as const;

export function Collaborators() {
  return (
    <section aria-labelledby="collaborators-heading" className="relative bg-ink py-24 md:py-32">
      <div className="container">
        <Reveal>
          <span className="label-eyebrow">Collaborators</span>
          <h2 id="collaborators-heading" className="mt-4 max-w-3xl display-md leading-[1.05] text-cream">
            In the room with
            <br />
            <span className="text-amber-light">renowned artists.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/80 md:text-lg">
            BACDA programs have been choreographed by and developed with some
            of the most respected names in Indian classical and contemporary
            dance — across India and the diaspora.
          </p>
        </Reveal>

        <ul className="mt-12">
          {COLLABORATORS.map((c, i) => (
            <RevealItem
              as="li"
              key={c.name}
              delay={i * 0.05}
              className="grid items-center gap-4 border-t border-cream/10 py-10 md:grid-cols-12 md:gap-8"
            >
              <h3 className="font-display text-5xl leading-[1.02] text-cream md:col-span-7 md:text-6xl lg:text-7xl">
                {c.name}
              </h3>
              <div className="flex flex-col items-start gap-3 md:col-span-5">
                <span className="glass-thin rounded-full px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-amber-light">
                  {c.credit}
                </span>
                <p className="text-base leading-relaxed text-cream/80">{c.note}</p>
              </div>
            </RevealItem>
          ))}
          <li className="border-y border-cream/10 py-10">
            <p className="font-display text-2xl leading-snug text-cream/75 md:text-3xl">
              … and many more across 25 years of programs.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
