import Image from 'next/image';
import { Play } from 'lucide-react';
import { getVideoThumbnail, getWatchUrl } from '@/lib/integrations/youtube';
import { GlassChip } from '@/components/ui/glass-chip';

/**
 * VideoCard — YouTube thumbnail in a `glass-static` frame (no blur: these
 * live in grids). Opens the video on YouTube in a new tab.
 */
export interface VideoCardProps {
  youtubeId: string;
  title: string | null;
  description?: string | null;
  index?: number;
}

export function VideoCard({ youtubeId, title, description, index }: VideoCardProps) {
  const label = title ?? 'BACDA performance video';
  return (
    <a
      href={getWatchUrl(youtubeId)}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-static glass-interactive group flex h-full flex-col rounded-glass p-3"
    >
      <div className="relative aspect-video overflow-hidden rounded-sm bg-ink-100">
        <Image
          src={getVideoThumbnail(youtubeId, 'hq')}
          alt=""
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
        />
        <span aria-hidden="true" className="absolute left-3 top-3">
          <GlassChip solid icon={<Play className="size-3 fill-amber text-amber" />}>
            Watch
          </GlassChip>
        </span>
        {index !== undefined && (
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 font-mono text-[0.62rem] uppercase tracking-[0.3em] text-cream/85"
          >
            {String(index).padStart(2, '0')}
          </span>
        )}
      </div>
      <div className="px-2 pb-2 pt-4">
        <h3 className="font-display text-xl text-cream transition-colors group-hover:text-amber-light md:text-2xl">
          {label}
          <span className="sr-only"> — watch on YouTube (opens in a new tab)</span>
        </h3>
        {description && (
          <p className="mt-2 line-clamp-2 text-sm text-cream/80">{description}</p>
        )}
      </div>
    </a>
  );
}
