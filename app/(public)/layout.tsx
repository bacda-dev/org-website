import { getHomeContent } from '@/lib/fetchers/home';
import { getPastEvents } from '@/lib/fetchers/events';
import type { ProductionLink } from '@/lib/site';
import { GlassNav } from '@/components/site/glass-nav';
import { Footer } from '@/components/site/footer';
import { RevealObserver } from '@/components/site/reveal-observer';

/**
 * Public-route layout — Concert-Hall Glass shell.
 *
 * Fetches:
 *   - home_content.donate_url (nav + footer Donate CTA, hidden when empty)
 *   - past events as {title, slug} pairs (footer production chips)
 */
export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [home, past] = await Promise.all([getHomeContent(), getPastEvents()]);
  const donateUrl = home?.donate_url ?? null;
  const productions: ProductionLink[] = past.map((e) => ({
    title: e.title,
    slug: e.slug,
  }));

  return (
    <div className="relative min-h-screen bg-ink text-cream">
      <GlassNav donateUrl={donateUrl} />
      <main id="main-content" className="relative min-h-screen">
        {children}
      </main>
      <Footer donateUrl={donateUrl} productions={productions} />
      <RevealObserver />
    </div>
  );
}
