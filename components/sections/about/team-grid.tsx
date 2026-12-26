import Image from 'next/image';
import { storageUrl } from '@/lib/utils';
import { Reveal, RevealItem } from '@/components/sections/reveal';
import type { TeamMemberRow } from '@/types/database';

/** Team — coordinators as static glass chips (only when DB rows exist). */
export function TeamGrid({ members }: { members: TeamMemberRow[] }) {
  if (members.length === 0) return null;
  return (
    <section aria-labelledby="team-heading" className="relative bg-ink py-20 md:py-28">
      <div className="container">
        <Reveal>
          <span className="label-eyebrow">The team</span>
          <h2 id="team-heading" className="mt-4 display-md text-cream">
            Coordinators &amp; collaborators.
          </h2>
        </Reveal>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m, i) => {
            const photo = m.photo_url
              ? m.photo_url.startsWith('http')
                ? m.photo_url
                : storageUrl('gallery', m.photo_url)
              : null;
            return (
              <RevealItem
                key={m.id}
                as="li"
                delay={Math.min(i, 5) * 0.05}
                className="glass-static flex items-center gap-5 rounded-full p-3 pr-6"
              >
                {photo ? (
                  <Image
                    src={photo}
                    alt=""
                    width={64}
                    height={64}
                    className="size-16 shrink-0 rounded-full object-cover ring-1 ring-cream/15"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-amber/15 font-display text-2xl text-amber-light ring-1 ring-amber/30"
                  >
                    {m.name.charAt(0)}
                  </span>
                )}
                <div>
                  <h3 className="font-display text-xl text-cream">{m.name}</h3>
                  <p className="mt-0.5 font-mono text-[0.66rem] uppercase tracking-[0.24em] text-cream/75">
                    {m.role}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
