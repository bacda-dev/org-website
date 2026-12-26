'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Reveal } from '@/components/sections/reveal';
import { GlassChip } from '@/components/ui/glass-chip';

/**
 * PhotoWall — horizontally scrolling editorial carousel (Concert-Hall Glass).
 *
 * Glass prev/next buttons sit outside the track; captions inside the track
 * use solid static chips (no backdrop-filter inside carousels). No tile is
 * `priority` — the section is below the fold.
 *
 * Implementation: native CSS `scroll-snap` so touch swipe and trackpad work
 * for free. Prev/Next buttons scroll the container by one tile width using
 * `scrollBy({ left, behavior: 'smooth' })`. No carousel dependency.
 *
 * Each card is 78vw on mobile (one-up + peek), 38vw on tablet (two-up), and
 * 28vw on desktop (three-up + peek). Edge fades signal scrollability.
 *
 * Falls back to a curated set of legacy stage photos when no DB photos
 * are passed.
 */
export interface PhotoTile {
  src: string;
  alt: string;
  caption?: string;
}

const FALLBACK_TILES: PhotoTile[] = [
  { src: '/legacy/photo-cover-1.jpg', alt: 'BACDA dancers rehearsing floor work in the studio', caption: 'Rehearsal' },
  { src: '/legacy/photo-stage-1.jpg', alt: 'BACDA program posters for Raabdta and The Unexpected Guest', caption: 'Program posters' },
  { src: '/legacy/photo-opening.png', alt: 'BACDA dancers on stage at an opening ceremony', caption: 'Opening ceremony' },
  { src: '/legacy/photo-nov13.jpg', alt: 'BACDA program collage for November 13, 2021 — Ehsaas, Dhadkan and more', caption: 'Nov 13, 2021 program' },
  { src: '/legacy/photo-theater-2019.jpg', alt: 'West Coast Theater Fest 2019 poster — BACDA is proud to be a part of it', caption: 'Theater Fest, 2019' },
  { src: '/legacy/photo-folk-2.jpg', alt: 'Folk Dance — Agomoni Nrityamela poster, presented by BACDA', caption: 'Folk Dance, 2019' },
  { src: '/legacy/hero-2.jpg', alt: 'Young dancers resting between sessions in the studio', caption: 'In the studio' },
  { src: '/legacy/photo-bangamela-2019.jpg', alt: 'Banga Mela 2019 opening ceremony poster', caption: 'Banga Mela, 2019' },
  { src: '/legacy/hero-3.jpg', alt: 'Group portrait of dancers in a studio', caption: 'Group portrait' },
  { src: '/legacy/hero-4.jpg', alt: 'Young dancers mid-step in a sunlit studio', caption: 'Studio session' },
];

const NAV_BUTTON = cn(
  'glass inline-flex h-11 w-11 items-center justify-center rounded-full text-cream transition-colors',
  'hover:text-amber-light disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-cream'
);

export function PhotoWall({ tiles }: { tiles?: PhotoTile[] }) {
  const photos = tiles && tiles.length >= 4 ? tiles : FALLBACK_TILES;
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = React.useState(false);
  const [canNext, setCanNext] = React.useState(true);

  const updateEdges = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanPrev(scrollLeft > 4);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  React.useEffect(() => {
    updateEdges();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateEdges, { passive: true });
    window.addEventListener('resize', updateEdges);
    return () => {
      el.removeEventListener('scroll', updateEdges);
      window.removeEventListener('resize', updateEdges);
    };
  }, [updateEdges]);

  const scrollByTile = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    // Tile width matches first child outer width so we always advance by one card.
    const first = el.querySelector<HTMLElement>('[data-tile]');
    const w = first ? first.offsetWidth + 16 /* gap-4 */ : el.clientWidth * 0.6;
    el.scrollBy({ left: dir * w, behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Performance archive"
      className="relative bg-ink py-24 md:py-32"
    >
      <div className="container">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="label-eyebrow">From the stage</span>
            <h2 className="mt-4 max-w-3xl display-md text-cream">
              Moments from the archive.
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByTile(-1)}
              disabled={!canPrev}
              aria-label="Previous photos"
              className={NAV_BUTTON}
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByTile(1)}
              disabled={!canNext}
              aria-label="Next photos"
              className={NAV_BUTTON}
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
            <Link
              href="/gallery"
              className="group ml-2 hidden items-center gap-2 text-sm text-cream/85 transition-colors hover:text-amber-light md:inline-flex"
            >
              <span className="border-b border-amber/60 pb-0.5 transition-colors group-hover:border-amber">
                Browse the full archive
              </span>
              <ArrowUpRight
                className="size-4 text-cream/70 transition-all group-hover:translate-x-0.5 group-hover:text-amber-light"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Carousel — full-bleed with edge fades */}
      <div className="relative mt-8">
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-ink to-transparent transition-opacity duration-300 md:w-24',
            canPrev ? 'opacity-100' : 'opacity-0'
          )}
        />
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-ink to-transparent transition-opacity duration-300 md:w-24',
            canNext ? 'opacity-100' : 'opacity-0'
          )}
        />

        <div
          ref={trackRef}
          // Scrollable region must be keyboard-focusable so arrow keys can
          // scroll it (axe: scrollable-region-focusable).
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          role="region"
          aria-label="Archive photos — scroll horizontally"
          className={cn(
            'flex gap-4 overflow-x-auto scroll-smooth pb-2',
            'snap-x snap-mandatory',
            'px-[max(1.25rem,calc((100vw-72rem)/2))]',
            'no-scrollbar focus-visible:outline-offset-[-2px]'
          )}
        >
          {photos.map((tile, i) => (
            <figure
              key={`${tile.src}-${i}`}
              data-tile
              className={cn(
                'group relative shrink-0 snap-start overflow-hidden rounded bg-ink-100',
                'aspect-[4/5] w-[78vw] md:aspect-[3/4] md:w-[38vw] lg:w-[28vw]',
                'ring-1 ring-inset ring-cream/10 transition-shadow duration-500 hover:ring-amber/40'
              )}
            >
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                sizes="(max-width:768px) 78vw, (max-width:1024px) 38vw, 28vw"
                className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent"
              />
              {tile.caption && (
                <figcaption className="absolute bottom-3 left-3">
                  <GlassChip solid>{tile.caption}</GlassChip>
                </figcaption>
              )}
            </figure>
          ))}
        </div>

        <div className="container mt-8 md:hidden">
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-2 text-sm text-cream/85 transition-colors hover:text-amber-light"
          >
            <span className="border-b border-amber/60 pb-0.5 transition-colors group-hover:border-amber">
              Browse the full archive
            </span>
            <ArrowUpRight
              className="size-4 text-cream/70 transition-all group-hover:translate-x-0.5 group-hover:text-amber-light"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
