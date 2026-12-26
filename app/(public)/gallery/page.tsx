import type { Metadata } from 'next';
import Link from 'next/link';
import { getGalleryVideos, getAllEventPhotos } from '@/lib/fetchers/gallery';
import { getInstagramHighlights } from '@/lib/fetchers/instagram';
import { getAllEvents } from '@/lib/fetchers/events';
import { FALLBACK_GALLERY_PHOTOS, FALLBACK_VIDEOS } from '@/lib/data/gallery-fallback';
import { BreadcrumbSchema } from '@/lib/seo/json-ld';
import { SITE_URL } from '@/lib/site';
import { storageUrl } from '@/lib/utils';
import { PhotoGallery } from '@/components/sections/photo-gallery';
import { Reveal } from '@/components/sections/reveal';
import { GalleryVideos } from '@/components/sections/gallery/gallery-videos';
import { InstagramStrip } from '@/components/sections/gallery/instagram-strip';
import { AmbientField } from '@/components/site/ambient-field';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Photos and videos from Bay Area Creative Dance Academy (BACDA) performances — NABC ceremonies, Raabta, Bodhayon, Ehsaas, Kingdom of Dreams, and more.',
  alternates: { canonical: SITE_URL + '/gallery' },
  openGraph: {
    title: 'Gallery — Bay Area Creative Dance Academy',
    description: 'Photos and videos from BACDA performances over the years.',
    url: SITE_URL + '/gallery',
    type: 'website',
  },
};

const SEGMENT =
  'inline-flex h-10 items-center rounded-full px-5 font-mono text-[0.72rem] uppercase tracking-[0.2em] text-cream/85 transition-colors hover:bg-cream/[0.08] hover:text-cream';

/**
 * /gallery — Videos and Photos render as two server sections (both always
 * in the HTML), linked from a glass segmented control. Photos come from a
 * single `event_photos` query, with curated legacy fallbacks.
 */
export default async function GalleryPage() {
  const [videos, instagram, events, photoRows] = await Promise.all([
    getGalleryVideos(),
    getInstagramHighlights(),
    getAllEvents(),
    getAllEventPhotos(),
  ]);

  const titleById = new Map(events.map((e) => [e.id, e.title]));
  const dbPhotos = photoRows.map((p) => {
    const eventTitle = titleById.get(p.event_id) ?? 'BACDA performance';
    return {
      id: p.id,
      url: storageUrl('gallery', p.storage_path),
      alt: p.caption ?? `${eventTitle} — photo`,
      caption: p.caption ?? null,
    };
  });
  const photos = dbPhotos.length > 0 ? dbPhotos : FALLBACK_GALLERY_PHOTOS;
  const effectiveVideos = videos.length > 0 ? videos : FALLBACK_VIDEOS;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pb-8 pt-36 md:pt-44">
        <AmbientField variant="hero" />
        <div className="container relative">
          <Reveal>
            <span className="label-eyebrow">Archive</span>
            <h1 className="mt-6 max-w-[14ch] display-xl leading-[0.95] text-cream">
              25 years of movement.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-[1.6] text-cream/80 md:text-xl">
              Moments from BACDA&apos;s productions, rehearsals, and public
              performances — from NABC ceremonies to original musicals to
              community gatherings.
            </p>
          </Reveal>
          <nav aria-label="Gallery sections" className="mt-10">
            <ul className="glass inline-flex gap-1 rounded-full p-1">
              <li>
                <Link href="#videos" className={SEGMENT}>
                  Videos
                </Link>
              </li>
              <li>
                <Link href="#photos" className={SEGMENT}>
                  Photos
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </section>

      <section id="videos" aria-labelledby="videos-heading" className="scroll-mt-28 bg-ink py-12 md:py-16">
        <div className="container">
          <h2 id="videos-heading" className="display-md text-cream">
            Videos
          </h2>
          <div className="mt-8">
            <GalleryVideos videos={effectiveVideos} />
          </div>
        </div>
      </section>

      <section id="photos" aria-labelledby="photos-heading" className="scroll-mt-28 bg-ink pb-24 pt-12 md:pb-32">
        <div className="container">
          <h2 id="photos-heading" className="display-md text-cream">
            Photos
          </h2>
          <div className="mt-8">
            <PhotoGallery
              photos={photos}
              variant="masonry"
              emptyLabel="Photos will appear here once the admin publishes them."
            />
          </div>
        </div>
      </section>

      <InstagramStrip posts={instagram} />

      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL + '/' },
          { name: 'Gallery', url: SITE_URL + '/gallery' },
        ]}
      />
    </>
  );
}
