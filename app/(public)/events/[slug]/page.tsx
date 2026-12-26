import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { format, parseISO } from 'date-fns';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { EventDetailHero } from '@/components/sections/event-detail-hero';
import { PhotoGallery } from '@/components/sections/photo-gallery';
import { Reveal } from '@/components/sections/reveal';
import { YouTubePlayer } from '@/components/social/youtube-player';
import {
  EventSchema,
  VideoObjectSchema,
  BreadcrumbSchema,
} from '@/lib/seo/json-ld';
import {
  getEventBySlug,
  getAllEvents,
} from '@/lib/fetchers/events';
import { getEventPhotos, getEventVideos } from '@/lib/fetchers/gallery';
import { SITE_URL } from '@/lib/site';
import { stripMarkdown, truncate } from '@/lib/text';
import { cn, resolveMediaUrl, storageUrl } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button-variants';

export const dynamicParams = true;

export async function generateStaticParams() {
  const events = await getAllEvents();
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const event = await getEventBySlug(params.slug);
  if (!event) return { title: 'Event not found' };
  const poster = absolutePoster(event.poster_url);
  const title = event.subtitle
    ? `${event.title} — ${event.subtitle}`
    : event.title;
  const description = event.description
    ? truncate(stripMarkdown(event.description), 160)
    : `${event.title} — a Bay Area Creative Dance Academy production.`;
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/events/${event.slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/events/${event.slug}`,
      type: 'article',
      // Poster dimensions are unknown — don't claim 1200×630.
      ...(poster && { images: [{ url: poster }] }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(poster && { images: [poster] }),
    },
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const event = await getEventBySlug(params.slug);
  if (!event) notFound();

  const [photos, videos] = await Promise.all([
    getEventPhotos(event.id),
    getEventVideos(event.id),
  ]);

  const poster = resolvePoster(event.poster_url);

  let dateLabel = '';
  try {
    dateLabel = format(parseISO(event.event_date), 'MMMM d, yyyy');
  } catch {
    dateLabel = String(event.year);
  }

  const isPast = event.status === 'past';
  const primaryYoutubeId = event.youtube_id ?? videos[0]?.youtube_id ?? null;

  const galleryPhotos = photos.map((p) => ({
    id: p.id,
    url: storageUrl('gallery', p.storage_path),
    alt: p.caption ?? `${event.title} — photo`,
    caption: p.caption ?? null,
  }));

  return (
    <>
      <EventDetailHero
        title={event.title}
        subtitle={event.subtitle}
        dateLabel={dateLabel}
        venueName={event.venue_name}
        posterUrl={poster}
        isPast={isPast}
        ticketUrl={event.ticket_url}
        ticketCta={event.ticket_cta}
      />

      {event.description && (
        <section aria-labelledby="notes-heading" className="relative bg-ink py-16 md:py-24">
          <div className="container">
            <Reveal className="glass mx-auto max-w-3xl rounded-glass-lg p-7 md:p-12">
              <h2 id="notes-heading" className="label-eyebrow">Program notes</h2>
              <article className="mt-8 leading-relaxed text-cream/85 [&_em]:italic [&_p]:mt-6 [&_p:first-child]:mt-0 [&_strong]:font-semibold [&_strong]:text-cream">
                <ReactMarkdown
                  components={{
                    p: ({ children }) => (
                      <p className="text-lg leading-[1.75]">{children}</p>
                    ),
                  }}
                >
                  {event.description}
                </ReactMarkdown>
              </article>
            </Reveal>
          </div>
        </section>
      )}

      {primaryYoutubeId && (
        <section aria-labelledby="film-heading" className="relative bg-ink py-16 md:py-24">
          <div className="container">
            <Reveal>
              <span className="label-eyebrow">On film</span>
              <h2 id="film-heading" className="mt-4 display-md text-cream">
                Watch the performance.
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="glass-static mt-10 rounded-glass-lg p-3">
                <div className="overflow-hidden rounded">
                  <YouTubePlayer id={primaryYoutubeId} title={event.title} />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {event.collaborators && event.collaborators.length > 0 && (
        <section aria-labelledby="collab-heading" className="relative bg-ink py-12">
          <div className="container">
            <Reveal className="mx-auto max-w-3xl">
              <h2 id="collab-heading" className="label-eyebrow-muted">Collaborators</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {event.collaborators.map((c) => (
                  <li
                    key={c}
                    className="glass-thin rounded-full px-4 py-2 text-sm text-cream/90"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      )}

      {galleryPhotos.length > 0 && (
        <section aria-labelledby="photos-heading" className="relative bg-ink py-16 md:py-24">
          <div className="container">
            <Reveal className="flex items-end justify-between gap-6">
              <div>
                <span className="label-eyebrow">From the stage</span>
                <h2 id="photos-heading" className="mt-4 display-md text-cream">
                  Moments, captured.
                </h2>
              </div>
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-cream/75">
                {galleryPhotos.length} photos
              </span>
            </Reveal>
            <div className="mt-14">
              <PhotoGallery photos={galleryPhotos} variant="grid" />
            </div>
          </div>
        </section>
      )}

      <section className="relative bg-ink pb-24 pt-8">
        <div className="container flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <Link
            href="/events"
            className={cn(buttonVariants({ variant: 'glass', size: 'lg' }), 'gap-3 px-6 font-display text-lg')}
          >
            <ArrowLeft aria-hidden="true" />
            Back to all events
          </Link>
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.28em] text-cream/80 transition-colors hover:text-cream"
          >
            Browse the full gallery
            <ArrowUpRight
              className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-[-2px]"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      <EventSchema
        name={event.title}
        startDate={event.event_date}
        endDate={event.end_date ?? undefined}
        venueName={event.venue_name ?? undefined}
        venueAddress={event.venue_address ?? undefined}
        description={event.description ?? undefined}
        imageUrl={absolutePoster(event.poster_url) ?? undefined}
        ticketUrl={event.ticket_url ?? undefined}
        isPast={isPast}
      />
      {primaryYoutubeId && (
        <VideoObjectSchema
          name={event.title}
          description={event.subtitle ?? undefined}
          youtubeId={primaryYoutubeId}
        />
      )}
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL + '/' },
          { name: 'Events', url: SITE_URL + '/events' },
          { name: event.title, url: `${SITE_URL}/events/${event.slug}` },
        ]}
      />
    </>
  );
}

/** Poster URL for <Image> (site-relative paths stay relative). */
function resolvePoster(value: string | null): string | null {
  return resolveMediaUrl('posters', value);
}

/** Absolute poster URL for Open Graph / JSON-LD. */
function absolutePoster(value: string | null): string | null {
  const url = resolvePoster(value);
  return url && url.startsWith('/') ? `${SITE_URL}${url}` : url;
}
