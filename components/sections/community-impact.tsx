import Image from 'next/image';
import { Reveal, RevealItem } from '@/components/sections/reveal';
import { AmbientField } from '@/components/site/ambient-field';

/**
 * CommunityImpact — the off-stage half of BACDA.
 *
 * Three pillars as `glass` cards over a warm AmbientField (replaces the
 * old static inline radial gradient), and the closing quote in
 * `glass-strong`.
 */
const PILLARS = [
  {
    n: '01',
    eyebrow: 'Community',
    title: 'Monthly meet-ups',
    body: "We don't only meet in rehearsal. Every month, BACDA gathers — dancers, families, friends — to celebrate togetherness through dance, food, and the rituals that hold a community together.",
  },
  {
    n: '02',
    eyebrow: 'Charity · India',
    title: 'Laptops to the Sundarbans',
    body: 'BACDA has donated laptops to underprivileged students in the Sundarbans region of West Bengal — supporting access to education for children living far from the resources of a city.',
  },
  {
    n: '03',
    eyebrow: 'Charity · India',
    title: 'School buildings',
    body: 'We have helped fund and promote school-building work across rural West Bengal — small contributions year on year toward better classrooms for children whose families cannot otherwise afford them.',
  },
] as const;

export function CommunityImpact() {
  return (
    <section
      aria-labelledby="community-heading"
      className="relative isolate overflow-hidden bg-ink py-24 md:py-32"
    >
      <AmbientField variant="warm" />

      <div className="container relative">
        <div className="grid gap-12 md:grid-cols-12 md:gap-14">
          <Reveal className="md:col-span-5">
            <span className="label-eyebrow">Beyond the stage</span>
            <h2 id="community-heading" className="mt-6 display-lg leading-[1.04] text-cream">
              We are a
              <br />
              <span className="text-amber-light">community</span>
              <br />
              first.
            </h2>
            <p className="mt-8 max-w-md text-base leading-[1.7] text-cream/80">
              Dance is the reason we gather — but the bond is what stays. BACDA
              has grown into a community that supports its dancers, celebrates
              together, and gives back to communities far beyond the Bay Area.
            </p>

            <div className="glass-static mt-10 hidden rounded-glass p-3 md:block">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-ink-100">
                <Image
                  src="/legacy/photo-opening.png"
                  alt="BACDA dancers on stage at an opening ceremony"
                  fill
                  sizes="(min-width:768px) 38vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <div className="md:col-span-7">
            <ol className="grid gap-4">
              {PILLARS.map((p, i) => (
                <RevealItem
                  as="li"
                  key={p.n}
                  delay={i * 0.06}
                  className="glass grid gap-3 rounded-glass p-7 md:grid-cols-12 md:gap-6 md:p-8"
                >
                  <div className="md:col-span-3">
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.32em] text-amber-light">
                      {p.n}
                    </span>
                    <p className="mt-2 font-mono text-[0.64rem] uppercase tracking-[0.26em] text-cream/75">
                      {p.eyebrow}
                    </p>
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="font-display text-3xl leading-[1.08] text-cream">{p.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-cream/85">{p.body}</p>
                  </div>
                </RevealItem>
              ))}
            </ol>

            <Reveal delay={0.1}>
              <figure className="glass-strong mt-6 rounded-glass-lg p-8 md:p-10">
                <blockquote className="font-display text-2xl leading-snug text-cream md:text-3xl">
                  &ldquo;We are more than a dance group. We are a community that
                  thrives on bonding, love, and a passion for dance.&rdquo;
                </blockquote>
                <figcaption className="mt-5 font-mono text-[0.68rem] uppercase tracking-[0.28em] text-amber-light">
                  — BACDA, in its own words
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
