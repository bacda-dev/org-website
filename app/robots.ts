/**
 * robots.txt — allow public site, disallow admin + API, point at sitemap.
 * Served at `/robots.txt` by Next.js.
 */

import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  const base = SITE_URL;

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/admin/*', '/api', '/api/*'],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
