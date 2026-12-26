import type { EventRow } from '@/types/database';
import { EventCard } from './event-card';
import { RevealItem } from './reveal';

/**
 * Event grid — server-rendered list of EventCards. 3 columns on lg, 2 on
 * sm, 1 on mobile. Every card is in the HTML (no client filtering).
 */
export interface EventGridProps {
  events: EventRow[];
  emptyLabel?: string;
}

export function EventGrid({ events, emptyLabel }: EventGridProps) {
  if (events.length === 0) {
    return (
      <div className="glass-static flex flex-col items-start gap-3 rounded-glass p-10">
        <span className="label-eyebrow-muted">Intermission</span>
        <p className="max-w-md font-display text-2xl text-cream/85 md:text-3xl">
          {emptyLabel ?? 'No events to display.'}
        </p>
      </div>
    );
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {events.map((e, i) => (
        <RevealItem key={e.id} as="li" delay={Math.min(i, 5) * 0.04}>
          <EventCard event={e} index={i + 1} />
        </RevealItem>
      ))}
    </ul>
  );
}
