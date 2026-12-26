import Image from 'next/image';
import Link from 'next/link';
import { format, parseISO } from 'date-fns';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { firstParagraph } from '@/lib/text';
import { cn, resolveMediaUrl } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button-variants';
import { AmbientField } from '@/components/site/ambient-field';
import type { EventRow } from '@/types/database';
import { Reveal } from './reveal';

/**
 * Featured upcoming event — Concert-Hall Glass.
 *
 * Poster in a glass frame (2px poster corners inside a 20px frame), with
 * the date, venue and ticket CTA (`glass-amber`) in a glass panel.
 */
export interface FeaturedEventProps {
  event: EventRow;
}

export function FeaturedEvent({ event }: FeaturedEventProps) {
  const poster = resolveMediaUrl('posters', event.poster_url);

  let dateLine = '';
  try {
    dateLine = format(parseISO(event.event_date), 'EEEE · MMMM d, yyyy');
  } catch {
    dateLine = event.event_date;
  }

  return (
    <section
      aria-labelledby="featured-event-heading"
      className="relative isolate overflow-hidden bg-ink py-24 md:py-32"
    >
      <AmbientField variant="warm" />
      <div className="container relative">
        <Reveal className="flex items-center justify-between">
          <span className="label-eyebrow">Now on stage</span>
          <Link
            href="/events"
            className="group hidden items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.28em] text-cream/75 transition-colors hover:text-cream md:inline-flex"
          >
            All events
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5">
            <div className="glass-static rounded-glass p-3">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-ink-100">
                {poster ? (
                  <Image
                    src={poster}
                    alt={`${event.title} poster`}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-8 text-center">
                    <span className="font-display text-3xl text-cream/75">{event.title}</span>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="glass rounded-glass-lg p-7 md:col-span-7 md:p-10">
            <p className="label-eyebrow">{dateLine}</p>
            <h2 id="featured-event-heading" className="mt-4 display-lg text-cream">
              {event.title}
            </h2>
            {event.subtitle && (
              <p className="mt-4 font-display text-2xl text-cream/80">{event.subtitle}</p>
            )}
            {event.venue_name && (
              <p className="mt-6 flex items-center gap-2 text-cream/85">
                <MapPin className="size-4 text-amber-light" aria-hidden="true" />
                {event.venue_name}
              </p>
            )}
            {event.description && (
              <p className="mt-6 max-w-xl text-lg leading-[1.65] text-cream/85">
                {firstParagraph(event.description)}
              </p>
            )}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              {event.ticket_url && (
                <a
                  href={event.ticket_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: 'glass-amber', size: 'lg' }), 'pl-6 pr-2')}
                >
                  <span>{event.ticket_cta ?? 'Get Tickets'}</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex size-9 items-center justify-center rounded-full bg-ink/15"
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                </a>
              )}
              <Link
                href={`/events/${event.slug}`}
                className={cn(buttonVariants({ variant: 'glass-ghost', size: 'lg' }), 'px-6')}
              >
                Read the program
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
