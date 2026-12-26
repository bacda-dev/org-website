import Image from 'next/image';
import { Reveal } from '@/components/sections/reveal';

/**
 * Artistic director bio — portrait in a glass frame (2px photo corners)
 * beside a `glass` text panel. Without a photo, a designed monogram.
 */
export interface LeadBioProps {
  name: string;
  role: string;
  bio: string | null;
  credits: string[] | null;
  photoUrl: string | null;
}

export function LeadBio({ name, role, bio, credits, photoUrl }: LeadBioProps) {
  return (
    <section aria-labelledby="lead-heading" className="relative bg-ink py-24 md:py-32">
      <div className="container">
        <Reveal>
          <span className="label-eyebrow">Artistic director</span>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-5">
            <div className="glass-static rounded-glass-lg p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-ink-100">
                {photoUrl ? (
                  <Image
                    src={photoUrl}
                    alt={`Portrait of ${name}`}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                    <div className="ambient-field ambient-gold" />
                    <span className="relative font-display text-[9rem] leading-none text-cream/80">
                      {name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="glass rounded-glass-lg p-7 md:col-span-7 md:p-10">
            <h2 id="lead-heading" className="display-lg text-cream">
              {name}
            </h2>
            <p className="mt-3 font-mono text-[0.72rem] uppercase tracking-[0.28em] text-amber-light">
              {role}
            </p>
            {bio && <p className="mt-8 max-w-xl text-lg leading-[1.65] text-cream/85">{bio}</p>}
            {credits && credits.length > 0 && (
              <div className="mt-10 border-t border-cream/10 pt-8">
                <h3 className="label-eyebrow-muted">Selected credits</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {credits.map((c) => (
                    <li
                      key={c}
                      className="rounded-full border border-cream/15 bg-ink/60 px-3 py-1.5 text-xs text-cream/85 shadow-glass-hi"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
