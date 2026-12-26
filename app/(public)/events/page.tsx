import type { Metadata } from 'next';
import Link from 'next/link';
import { getUpcomingEvents, getPastEvents, getEventYears } from '@/lib/fetchers/events';
import { BreadcrumbSchema } from '@/lib/seo/json-ld';
import { SITE_URL } from '@/lib/site';
import { cn } from '@/lib/utils';
import { EventGrid } from '@/components/sections/event-grid';
import { YearFilter } from '@/components/sections/year-filter';
import { Reveal } from '@/components/sections/reveal';
import { AmbientField } from '@/components/site/ambient-field';

export const metadata: Metadata = {
  title: 'Events & Performances',
  description:
    'Upcoming and past performances by Bay Area Creative Dance Academy (BACDA) — classical, contemporary, and fusion Indian dance productions including NABC ceremonies, Raabta, Bodhayon, Ehsaas, and Kingdom of Dreams.',
  alternates: { canonical: SITE_URL + '/events' },
  openGraph: {
    title: 'Events & Performances — Bay Area Creative Dance Academy',
    description:
      'Upcoming and past BACDA productions — NABC ceremonies, Raabta, Bodhayon, Ehsaas, Kingdom of Dreams, and more.',
    url: SITE_URL + '/events',
    type: 'website',
  },
};

/**
 * /events — fully server-rendered. "Upcoming" renders only when there are
 * upcoming events; the Archive grid is always in the HTML (crawlable, works
 * without JS). `?year=` filters the archive on the server.
 */
export default async function EventsPage({
  searchParams,
}: {
  searchParams: { year?: string | string[] };
}) {
  const [upcoming, past, years] = await Promise.all([
    getUpcomingEvents(),
    getPastEvents(),
    getEventYears(),
  ]);

  const rawYear = Array.isArray(searchParams.year) ? searchParams.year[0] : searchParams.year;
  const parsedYear = rawYear ? Number.parseInt(rawYear, 10) : NaN;
  const activeYear = years.includes(parsedYear) ? parsedYear : null;
  const archive = activeYear === null ? past : past.filter((e) => e.year === activeYear);
  const hasUpcoming = upcoming.length > 0;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pb-10 pt-36 md:pt-44">
        <AmbientField variant="hero" />
        <div className="container relative">
          <Reveal>
            <span className="label-eyebrow">Program archive</span>
            <h1 className="mt-6 max-w-[16ch] display-xl leading-[0.95] text-cream">
              Events, past and coming.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-[1.6] text-cream/80 md:text-xl">
              From NABC opening ceremonies to original musical productions — an
              archive of BACDA&apos;s programming
              {hasUpcoming ? ', with what’s coming next.' : '.'}
            </p>
          </Reveal>

          <nav aria-label="Events sections" className="mt-10">
            <ul className="glass inline-flex gap-1 rounded-full p-1">
              {hasUpcoming && (
                <li>
                  <Link href="#upcoming" className={segment(false)}>
                    Upcoming <span className="text-amber-light">({upcoming.length})</span>
                  </Link>
                </li>
              )}
              <li>
                <Link href="#archive" className={segment(!hasUpcoming)}>
                  Archive <span className={hasUpcoming ? 'text-amber-light' : ''}>({past.length})</span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </section>

      {hasUpcoming && (
        <section id="upcoming" aria-labelledby="upcoming-heading" className="scroll-mt-28 bg-ink py-12 md:py-16">
          <div className="container">
            <h2 id="upcoming-heading" className="display-md text-cream">
              Upcoming
            </h2>
            <div className="mt-8">
              <EventGrid events={upcoming} />
            </div>
          </div>
        </section>
      )}

      <section id="archive" aria-labelledby="archive-heading" className="scroll-mt-28 bg-ink pb-24 pt-10 md:pb-32">
        <div className="container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="archive-heading" className="display-md text-cream">
                Archive{activeYear !== null ? ` · ${activeYear}` : ''}
              </h2>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.22em] text-cream/75" aria-live="polite">
                {archive.length} {archive.length === 1 ? 'performance' : 'performances'}
              </p>
            </div>
          </div>
          <div className="mt-6">
            <YearFilter years={years} active={activeYear} basePath="/events" anchor="archive" />
          </div>
          <div className="mt-10">
            <EventGrid events={archive} emptyLabel="No performances found for the selected year." />
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL + '/' },
          { name: 'Events', url: SITE_URL + '/events' },
        ]}
      />
    </>
  );
}

function segment(active: boolean): string {
  return cn(
    'inline-flex h-10 items-center gap-1 rounded-full px-5 font-mono text-[0.72rem] uppercase tracking-[0.2em] transition-colors',
    active ? 'bg-cream/[0.12] text-cream shadow-glass-hi' : 'text-cream/80 hover:bg-cream/[0.06] hover:text-cream'
  );
}
