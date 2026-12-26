import type { Metadata } from 'next';
import { getLeadMember, getTeamMembers } from '@/lib/fetchers/team';
import { getHomeContent } from '@/lib/fetchers/home';
import { FALLBACK_LEAD, FALLBACK_MISSION, STORY_PARAGRAPHS, parseMission } from '@/lib/data/about-fallback';
import { PersonSchema, BreadcrumbSchema } from '@/lib/seo/json-ld';
import { SITE_URL } from '@/lib/site';
import { storageUrl } from '@/lib/utils';
import { AboutHero } from '@/components/sections/about/about-hero';
import { MissionCards } from '@/components/sections/about/mission-cards';
import { LeadBio } from '@/components/sections/about/lead-bio';
import { TeamGrid } from '@/components/sections/about/team-grid';
import { Reveal } from '@/components/sections/reveal';

export const metadata: Metadata = {
  title: 'About Bay Area Creative Dance Academy',
  description:
    'Meet Bay Area Creative Dance Academy (BACDA) — a non-profit dance company led by artistic director Dalia Sen, producing classical, contemporary, and fusion Indian dance in the San Francisco Bay Area.',
  alternates: { canonical: SITE_URL + '/about' },
  openGraph: {
    title: 'About Bay Area Creative Dance Academy',
    description:
      'Non-profit Indian dance organization led by Dalia Sen — classical, contemporary, fusion productions, and a community-first ethos.',
    url: SITE_URL + '/about',
    type: 'website',
  },
};

/**
 * /about — DB-driven, with authentic fallbacks (lib/data/about-fallback.ts)
 * for the mission, the artistic director and the story, so the page is
 * never bare when Supabase tables are empty.
 */
export default async function AboutPage() {
  const [lead, team, home] = await Promise.all([
    getLeadMember(),
    getTeamMembers(),
    getHomeContent(),
  ]);

  const mission = parseMission(home?.mission_statement?.trim() || FALLBACK_MISSION);
  const coordinators = team.filter((m) => !m.is_lead);
  const leadPhoto = lead?.photo_url
    ? lead.photo_url.startsWith('http')
      ? lead.photo_url
      : storageUrl('gallery', lead.photo_url) || null
    : null;
  const leadData = lead
    ? { name: lead.name, role: lead.role, bio: lead.bio, credits: lead.credits, photoUrl: leadPhoto }
    : { ...FALLBACK_LEAD, photoUrl: null };

  return (
    <>
      <AboutHero imageUrl="/legacy/photo-cover-1.jpg" />

      <MissionCards intro={mission.intro} pillars={mission.pillars} />

      <section aria-labelledby="story-heading" className="relative bg-ink py-20 md:py-28">
        <div className="container">
          <Reveal className="glass mx-auto max-w-4xl rounded-glass-lg p-8 md:p-12">
            <span className="label-eyebrow">Our story</span>
            <h2 id="story-heading" className="mt-5 display-md text-cream">
              More than a dance group.
            </h2>
            {STORY_PARAGRAPHS.map((p) => (
              <p key={p.slice(0, 24)} className="mt-6 text-lg leading-[1.7] text-cream/85">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <LeadBio {...leadData} />

      <TeamGrid members={coordinators} />

      <PersonSchema
        name={leadData.name}
        jobTitle={leadData.role}
        description={leadData.bio ?? undefined}
        imageUrl={leadData.photoUrl ?? undefined}
        knowsAbout={leadData.credits ?? undefined}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL + '/' },
          { name: 'About', url: SITE_URL + '/about' },
        ]}
      />
    </>
  );
}
