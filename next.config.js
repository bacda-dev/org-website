/**
 * Next.js config — hosted on Vercel.
 *
 * Security headers and legacy redirects live here (they used to live in
 * netlify.toml, which Vercel ignores). netlify.toml is kept only as an
 * archived reference.
 */

/** Content-Security-Policy, shipped in Report-Only mode first. */
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  // Next.js inline bootstrap + JSON-LD scripts need 'unsafe-inline' until a
  // nonce-based setup lands. lite-youtube loads the player script on click.
  "script-src 'self' 'unsafe-inline' https://www.youtube.com https://www.youtube-nocookie.com https://s.ytimg.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://i.ytimg.com https://img.youtube.com https://*.supabase.co https://*.cdninstagram.com https://maps.gstatic.com https://maps.googleapis.com https://*.google.com https://*.googleusercontent.com",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co",
  "frame-src https://www.google.com https://maps.google.com https://www.youtube.com https://www.youtube-nocookie.com",
  "media-src 'self' https://*.supabase.co",
  // (upgrade-insecure-requests is ignored in Report-Only mode; add it when
  //  the policy is switched to enforcing.)
].join('; ');

const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains',
  },
  { key: 'Content-Security-Policy-Report-Only', value: csp },
];

// Preview / development deployments on Vercel must never be indexed.
const isNonProductionVercel = Boolean(
  process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production'
);
if (isNonProductionVercel) {
  securityHeaders.push({ key: 'X-Robots-Tag', value: 'noindex, nofollow' });
}

/** Legacy GoDaddy .html URLs → clean routes (ported from netlify.toml). */
const legacyEventPages = Array.from({ length: 15 }, (_, i) => ({
  source: `/events-${i + 1}.html`,
  destination: '/events',
  permanent: true,
}));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      // Supabase Storage (public buckets: gallery, posters)
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        pathname: '/storage/v1/object/public/**',
      },
      // YouTube thumbnails
      { protocol: 'https', hostname: 'i.ytimg.com', pathname: '/vi/**' },
      { protocol: 'https', hostname: 'img.youtube.com', pathname: '/vi/**' },
      // Instagram CDN (oEmbed thumbnails)
      { protocol: 'https', hostname: '*.cdninstagram.com' },
      { protocol: 'https', hostname: 'scontent.cdninstagram.com' },
    ],
  },
  experimental: {
    serverActions: {
      // Note: Vercel functions reject bodies over ~4.5 MB regardless.
      bodySizeLimit: '10mb', // admin photo uploads
    },
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      {
        source: '/brand/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/about.html', destination: '/about', permanent: true },
      { source: '/events.html', destination: '/events', permanent: true },
      // /testimonials does not exist — testimonials live on About.
      { source: '/testimonials.html', destination: '/about', permanent: true },
      { source: '/contact.html', destination: '/contact', permanent: true },
      { source: '/gallery.html', destination: '/gallery', permanent: true },
      ...legacyEventPages,
      {
        source: '/events-raabdta.html',
        destination: '/events/raabta-2018',
        permanent: true,
      },
      {
        source: '/raabdta.html',
        destination: '/events/raabta-2018',
        permanent: true,
      },
      { source: '/payments.html', destination: '/events', permanent: true },
      // Typo slug corrected — keep old links working.
      {
        source: '/events/raabdta-2018',
        destination: '/events/raabta-2018',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
