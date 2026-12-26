import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button-variants';
import { AmbientField } from '@/components/site/ambient-field';

/**
 * Event detail hero — Concert-Hall Glass.
 *
 * Blurred poster backdrop (a CSS filter on the image itself, not a
 * backdrop-filter), the title on ink, and date / venue / tickets in a
 * `glass-strong` card. A glass pill links back to all events.
 */
export interface EventDetailHeroProps {
  title: string;
  subtitle: string | null;
  dateLabel: string;
  venueName: string | null;
  posterUrl: string | null;
  isPast: boolean;
  ticketUrl: string | null;
  ticketCta: string | null;
}

export function EventDetailHero({
  title,
  subtitle,
  dateLabel,
  venueName,
  posterUrl,
  isPast,
  ticketUrl,
  ticketCta,
}: EventDetailHeroProps) {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink pt-28 md:pt-32">
      <div aria-hidden="true" className="absolute inset-0">
        {posterUrl && (
          <Image
            src={posterUrl}
            alt=""
            fill
            priority
            sizes="100vw"
            quality={50}
            className="scale-110 object-cover opacity-50 blur-2xl"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink" />
      </div>
      <AmbientField variant="hero" />

      <div className="container relative flex min-h-[60vh] flex-col justify-end pb-16 pt-10 md:pb-24">
        <Link
          href="/events"
          className={cn(buttonVariants({ variant: 'glass', size: 'sm' }), 'mb-10 w-fit gap-2 px-4')}
        >
          <ArrowLeft aria-hidden="true" />
          All events
        </Link>

        <p className="flex items-center gap-4 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-cream/80">
          {isPast ? 'Past production' : 'Upcoming'}
          <span aria-hidden="true" className="inline-block h-px w-10 bg-amber" />
          <span className="text-amber-light">{dateLabel}</span>
        </p>

        <h1 className="mt-5 max-w-[18ch] display-xl text-cream">{title}</h1>

        {subtitle && (
          <p className="mt-5 max-w-2xl font-display text-2xl text-cream/85 md:text-3xl">{subtitle}</p>
        )}

        <div className="glass-strong mt-10 flex w-full max-w-2xl flex-col gap-5 rounded-glass-lg p-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between md:p-7">
          <dl className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-cream/90">
            <div className="flex items-center gap-2">
              <dt>
                <Calendar className="size-4 text-amber-light" aria-hidden="true" />
                <span className="sr-only">Date</span>
              </dt>
              <dd>{dateLabel}</dd>
            </div>
            {venueName && (
              <div className="flex items-center gap-2">
                <dt>
                  <MapPin className="size-4 text-amber-light" aria-hidden="true" />
                  <span className="sr-only">Venue</span>
                </dt>
                <dd>{venueName}</dd>
              </div>
            )}
          </dl>
          {!isPast && ticketUrl && (
            <a
              href={ticketUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: 'glass-amber', size: 'md' }), 'pl-5 pr-2')}
            >
              <span>{ticketCta ?? 'Get Tickets'}</span>
              <span
                aria-hidden="true"
                className="inline-flex size-8 items-center justify-center rounded-full bg-ink/15"
              >
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
