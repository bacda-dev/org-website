import Image from 'next/image';
import Link from 'next/link';
import { format, parseISO } from 'date-fns';
import { ArrowUpRight } from 'lucide-react';
import { resolveMediaUrl } from '@/lib/utils';
import { GlassChip } from '@/components/ui/glass-chip';
import type { EventRow } from '@/types/database';
import { PosterPlaceholder } from './poster-placeholder';

/**
 * Event card — `glass-static` frame (no blur: lives in grids) around a
 * 2px-cornered poster or a designed placeholder. Whole card links to the
 * server-rendered detail page.
 */
export interface EventCardProps {
  event: EventRow;
  /** Optional 1-based index from the parent grid for the label chip. */
  index?: number;
}

export function EventCard({ event, index }: EventCardProps) {
  const poster = resolveMediaUrl('posters', event.poster_url);

  let dateLabel = '';
  try {
    dateLabel = format(
      parseISO(event.event_date),
      event.status === 'past' ? 'MMM yyyy' : 'EEE, MMM d, yyyy'
    );
  } catch {
    dateLabel = String(event.year);
  }

  return (
    <article className="glass-static glass-interactive group relative flex h-full flex-col rounded-glass p-3">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-ink-100">
        {poster ? (
          <Image
            src={poster}
            alt={`${event.title} poster`}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.03]"
          />
        ) : (
          <PosterPlaceholder title={event.title} year={String(event.year)} />
        )}
        {index !== undefined && (
          <span aria-hidden="true" className="absolute right-3 top-3">
            <GlassChip solid>{String(index).padStart(2, '0')}</GlassChip>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-amber-light">
          {dateLabel}
        </p>
        <h3 className="mt-2 font-display text-xl leading-snug text-cream transition-colors group-hover:text-amber-light md:text-2xl">
          <Link
            href={`/events/${event.slug}`}
            className="after:absolute after:inset-0 after:rounded-glass after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-amber"
          >
            {event.title}
          </Link>
        </h3>
        {event.venue_name && (
          <p className="mt-1.5 text-sm text-cream/80">{event.venue_name}</p>
        )}
        <ArrowUpRight
          className="mt-auto size-4 self-end text-cream/70 transition-colors group-hover:text-amber-light"
          aria-hidden="true"
        />
      </div>
    </article>
  );
}
