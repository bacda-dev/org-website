/**
 * Site-wide constants — one source for the base URL, contact details and
 * the three approved social profiles (directive 3: Facebook, Instagram,
 * YouTube only).
 */

export const SITE_NAME = 'Bay Area Creative Dance Academy';
export const SITE_NAME_FULL = 'Bay Area Creative Dance Academy (BACDA)';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
).replace(/\/+$/, '');

export const CONTACT_EMAIL = 'contactus@bayareacreativedancers.org';

export const INSTAGRAM_HANDLE = '@bayareacreativedanceacademy';
export const INSTAGRAM_URL = 'https://www.instagram.com/bayareacreativedanceacademy';
export const FACEBOOK_URL = 'https://www.facebook.com/BayAreaCreativeDanceAcademy';
export const YOUTUBE_URL = 'https://www.youtube.com/channel/UCPYZ8dOpCwy-bFLRqoiX90g';

export const NAV_LINKS: ReadonlyArray<{ href: string; label: string }> = [
  { href: '/about', label: 'About' },
  { href: '/events', label: 'Events' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

/** Production reference used by the footer + 404 (title → detail page). */
export interface ProductionLink {
  title: string;
  slug: string;
}
