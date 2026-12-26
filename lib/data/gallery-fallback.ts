/**
 * Static fallbacks for the gallery and home video strip — used until
 * admins seed `gallery_videos` / `event_photos`. YouTube IDs come from
 * the legacy site; photos from /public/legacy (directive 10).
 *
 * Titles were checked against YouTube's public oEmbed data (2026-12-26).
 * U4GBhShiU94 was removed: the video is no longer available on YouTube.
 */

import type { GalleryVideoRow } from '@/types/database';

const STAMP = '2026-01-01T00:00:00.000Z';

function video(
  n: number,
  youtube_id: string,
  title: string,
  description: string | null
): GalleryVideoRow {
  return {
    id: `fallback-video-${n}`,
    youtube_id,
    title,
    description,
    sort_order: n,
    created_at: STAMP,
  };
}

export const FALLBACK_VIDEOS: GalleryVideoRow[] = [
  video(0, 'BMFBOWVmAUc', 'Bodhayon — The Awakening', 'A BACDA original musical production — filmed during Durga Puja 2020.'),
  video(1, 'R4Bkme6VYk8', 'Raabta', 'The BACDA production, on film.'),
  video(2, 'LDdBAEWIfh4', 'NABC 2017 — closing ceremony highlights', 'Highlights from the NABC 2017 closing ceremony.'),
  video(3, 'aX0ykUf-g0k', 'Raabta — finale (2018)', 'The finale of the 2018 production.'),
  video(4, 'KWzwSzxBUis', 'BACDA — new production (2023)', null),
];

export interface GalleryPhoto {
  id: string;
  url: string;
  alt: string;
  caption: string | null;
}

export const FALLBACK_GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: 'lg-1', url: '/legacy/photo-cover-1.jpg', alt: 'BACDA dancers rehearsing floor work in the studio', caption: 'Rehearsal' },
  { id: 'lg-2', url: '/legacy/hero-3.jpg', alt: 'Group portrait of dancers in a studio', caption: 'Group portrait' },
  { id: 'lg-3', url: '/legacy/photo-stage-1.jpg', alt: 'BACDA program posters for Raabdta and The Unexpected Guest', caption: 'Program posters' },
  { id: 'lg-4', url: '/legacy/photo-folk-2.jpg', alt: 'Folk Dance — Agomoni Nrityamela poster, presented by BACDA', caption: 'Folk Dance, 2019' },
  { id: 'lg-5', url: '/legacy/photo-bodhayon-poster.png', alt: 'Bodhayon — The Awakening poster', caption: 'Bodhayon, 2020' },
  { id: 'lg-6', url: '/legacy/photo-theater-2019.jpg', alt: 'West Coast Theater Fest 2019 poster', caption: 'Theater Fest, 2019' },
  { id: 'lg-7', url: '/legacy/photo-bangamela-2019.jpg', alt: 'Banga Mela 2019 opening ceremony poster', caption: 'Banga Mela, 2019' },
  { id: 'lg-8', url: '/legacy/photo-dhadkan.jpg', alt: 'Dhadkan program artwork', caption: 'Dhadkan' },
  { id: 'lg-9', url: '/legacy/photo-ehsaas.jpg', alt: 'Ehsaas poster — an original BACDA production', caption: 'Ehsaas, 2021' },
  { id: 'lg-10', url: '/legacy/photo-nov13.jpg', alt: 'BACDA program collage for November 13, 2021', caption: 'Nov 13, 2021 program' },
  { id: 'lg-11', url: '/legacy/photo-opening.png', alt: 'BACDA dancers on stage at an opening ceremony', caption: 'Opening ceremony' },
  { id: 'lg-12', url: '/legacy/poster-sanjib.jpg', alt: 'Dancer in a blue costume holding a peacock-feather fan', caption: 'Portrait' },
];
