import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Reveal, RevealItem } from '@/components/sections/reveal';

/**
 * Portfolio — the community stages BACDA has danced on.
 *
 * 2×2 `glass-static` grid (no blur inside grids); the NABC card carries a
 * soft amber ambient light. The former "Coming up · 2026" callout was
 * removed: it presented a past year as upcoming. Upcoming programs belong
 * in the events table, not hard-coded here.
 */
const STAGES = [
  {
    title: 'NABC',
    sub: '2009 · 2012 · 2017',
    body: 'Opening and closing ceremonies for the North American Bengali Conference — three editions, each in front of large conference audiences.',
    tag: 'Marquee stages',
    featured: true,
  },
  {
    title: 'Kala Mahotsav',
    sub: '2014 · 2015',
    body: 'A festival of dance, music, and theater — BACDA presented ensemble work on the festival stage.',
    tag: 'Cultural festival',
    featured: false,
  },
  {
    title: 'Bangamela',
    sub: 'Bengali cultural festival',
    body: 'BACDA has performed at Bangamela, a Bengali cultural festival — including Banga Mela 2019 at the Tempe Center for the Arts.',
    tag: 'Community festival',
    featured: false,
  },
  {
    title: 'PM Modi · SAP Center',
    sub: '2015',
    body: "BACDA performed at the Bay Area address by Prime Minister Narendra Modi at SAP Center in San Jose — one of the company's most-watched programs.",
    tag: 'Inaugural performance',
    featured: false,
  },
] as const;

export function Portfolio() {
  return (
    <section aria-labelledby="portfolio-heading" className="relative bg-ink py-24 md:py-32">
      <div className="container">
        <Reveal>
          <span className="label-eyebrow">Portfolio</span>
          <h2 id="portfolio-heading" className="mt-4 max-w-3xl display-md leading-[1.05] text-cream">
            Where we&apos;ve danced.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/80 md:text-lg">
            Beyond our own productions, BACDA has been entrusted with some of
            the largest community stages in the diaspora — NABC ceremonies,
            cultural festivals like Kala Mahotsav and Bangamela, and a SAP
            Center program for the Prime Minister&apos;s Bay Area address.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {STAGES.map((s, i) => (
            <RevealItem
              as="li"
              key={s.title}
              delay={i * 0.05}
              className={cn(
                'glass-static relative overflow-hidden rounded-glass p-8 md:p-10',
                s.featured && 'border-amber/30'
              )}
            >
              {s.featured && <div aria-hidden="true" className="ambient-field ambient-warm" />}
              <div className="relative">
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.3em] text-amber-light">
                  {s.tag}
                </p>
                <h3 className="mt-5 font-display text-4xl leading-[1.04] text-cream md:text-5xl">
                  {s.title}
                </h3>
                <p className="mt-2 font-mono text-[0.7rem] uppercase tracking-[0.28em] text-cream/75">
                  {s.sub}
                </p>
                <p className="mt-6 max-w-md text-base leading-relaxed text-cream/85">{s.body}</p>
              </div>
            </RevealItem>
          ))}
        </ul>

        <Reveal className="mt-6">
          <Link
            href="/events"
            className="glass-static glass-interactive flex items-center justify-between gap-6 rounded-glass px-6 py-5 text-cream transition-colors hover:text-amber-light md:px-8"
          >
            <span className="font-display text-xl md:text-2xl">Every stage, in the program archive</span>
            <ArrowUpRight className="size-5 shrink-0 text-amber-light" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
