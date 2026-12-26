import type { Metadata } from 'next';
import { getHomeContent } from '@/lib/fetchers/home';
import { getUpcomingEvents, getPastEvents } from '@/lib/fetchers/events';
import { GlassNav } from '@/components/site/glass-nav';
import { Footer } from '@/components/site/footer';
import { NotFoundContent } from '@/components/site/not-found-content';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

/**
 * Root 404 for unmatched URLs. It renders outside the (public) layout, so
 * it brings its own GlassNav + Footer to keep the site chrome.
 */
export default async function RootNotFound() {
  const [home, upcoming, past] = await Promise.all([
    getHomeContent(),
    getUpcomingEvents(),
    getPastEvents(),
  ]);
  const donateUrl = home?.donate_url ?? null;
  const suggestions = [...upcoming.slice(0, 2), ...past.slice(0, 4)]
    .slice(0, 4)
    .map((e) => ({ title: e.title, slug: e.slug }));

  return (
    <div className="relative min-h-screen bg-ink text-cream">
      <GlassNav donateUrl={donateUrl} />
      <main id="main-content" className="relative">
        <NotFoundContent suggestions={suggestions} />
      </main>
      <Footer donateUrl={donateUrl} productions={past.map((e) => ({ title: e.title, slug: e.slug }))} />
    </div>
  );
}
