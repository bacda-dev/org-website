import { getUpcomingEvents, getPastEvents } from '@/lib/fetchers/events';
import { NotFoundContent } from '@/components/site/not-found-content';

/**
 * 404 inside the public route group (e.g. `notFound()` for an unknown
 * event slug). The public layout already provides nav + footer.
 */
export default async function NotFound() {
  const [upcoming, past] = await Promise.all([getUpcomingEvents(), getPastEvents()]);
  const suggestions = [...upcoming.slice(0, 2), ...past.slice(0, 4)]
    .slice(0, 4)
    .map((e) => ({ title: e.title, slug: e.slug }));
  return <NotFoundContent suggestions={suggestions} />;
}
