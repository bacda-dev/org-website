import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FALLBACK_VIDEOS } from '@/lib/data/gallery-fallback';
import type { GalleryVideoRow } from '@/types/database';
import { Reveal, RevealItem } from './reveal';
import { VideoCard } from './video-card';

/**
 * Recent videos — three VideoCards in static glass frames. Opens on
 * YouTube; the home strip stays light (no player JS).
 */
export interface RecentVideosProps {
  videos: GalleryVideoRow[];
}

export function RecentVideos({ videos }: RecentVideosProps) {
  const top = (videos.length > 0 ? videos : FALLBACK_VIDEOS).slice(0, 3);

  return (
    <section aria-labelledby="recent-videos-heading" className="relative bg-ink py-24 md:py-32">
      <div className="container">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="label-eyebrow">On film</span>
            <h2 id="recent-videos-heading" className="mt-4 max-w-3xl display-md text-cream">
              Recent performances, on film.
            </h2>
          </div>
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.28em] text-cream/80 transition-colors hover:text-cream"
          >
            View all videos
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {top.map((v, i) => (
            <RevealItem key={v.id} as="li" delay={i * 0.06}>
              <VideoCard youtubeId={v.youtube_id} title={v.title} description={v.description} />
            </RevealItem>
          ))}
        </ul>
      </div>
    </section>
  );
}
