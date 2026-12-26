import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/sections/reveal';
import { AmbientField } from '@/components/site/ambient-field';
import { SpecularSurface } from '@/components/ui/specular-surface';

/**
 * OurStory — short editorial narrative on ink, with the company motto in
 * an interactive `glass` card (pointer-following specular highlight).
 */
export function OurStory() {
  return (
    <section
      aria-labelledby="our-story-heading"
      className="relative isolate overflow-hidden bg-ink py-24 md:py-32"
    >
      <AmbientField variant="cool" />
      <div className="container relative">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-4">
            <span className="label-eyebrow">Our story</span>
            <SpecularSurface className="glass mt-8 rounded-glass-lg p-7 md:p-8">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-cream/75">
                Bay Area · Since 2002
              </p>
              <p className="mt-6 font-display text-3xl leading-[1.1] text-cream">
                Foster the Love of Dance.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-cream/80">
                The idea BACDA has gathered around for 25 years.
              </p>
            </SpecularSurface>
          </Reveal>

          <div className="md:col-span-8">
            <Reveal delay={0.05}>
              <h2 id="our-story-heading" className="display-lg leading-[1.05] text-cream">
                More than a dance group.
                <br />
                <span className="text-cream/75">A community built on bonding,</span>
                <br />
                <span className="text-amber-light">love, and a passion for dance.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-10 max-w-2xl text-lg leading-[1.7] text-cream/80">
                Bay Area Creative Dance Academy began in 2002 as a circle of
                dancers and friends in the San Francisco Bay Area. Sixteen years
                later, in 2018, we became a registered nonprofit — but the heart
                of it is still the same room of people showing up for each other
                through rehearsals, monthly meet-ups, and the rituals of putting
                up a show.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-6 max-w-2xl text-lg leading-[1.7] text-cream/80">
                25 years in, BACDA stages original musical productions, anchors
                community events like NABC, and collaborates with renowned
                artists across India and the diaspora. We dance because it bonds
                us — and we use that bond, in turn, to give back.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <Link
                href="/about"
                className="group mt-12 inline-flex items-center gap-2 text-sm text-cream/90 transition-colors hover:text-amber-light"
              >
                <span className="border-b border-amber pb-0.5">Read the full story</span>
                <ArrowUpRight
                  className="size-4 text-amber-light transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
