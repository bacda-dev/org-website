import type { GalleryVideoRow } from '@/types/database';
import { RevealItem } from '@/components/sections/reveal';
import { VideoCard } from '@/components/sections/video-card';

/** Gallery video grid — static-glass VideoCards (no blur in grids). */
export function GalleryVideos({ videos }: { videos: GalleryVideoRow[] }) {
  if (videos.length === 0) {
    return (
      <div className="glass-static rounded-glass p-10">
        <span className="label-eyebrow-muted">Intermission</span>
        <p className="mt-3 max-w-md font-display text-2xl text-cream/85 md:text-3xl">
          Videos will be added soon.
        </p>
      </div>
    );
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((v, i) => (
        <RevealItem key={v.id} as="li" delay={Math.min(i, 5) * 0.04}>
          <VideoCard
            youtubeId={v.youtube_id}
            title={v.title}
            description={v.description}
            index={i + 1}
          />
        </RevealItem>
      ))}
    </ul>
  );
}
