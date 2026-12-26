import Image from 'next/image';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/site';
import { Reveal, RevealItem } from '@/components/sections/reveal';
import type { InstagramHighlightRow } from '@/types/database';

/** Admin-curated Instagram highlights (renders only when rows exist). */
export function InstagramStrip({ posts }: { posts: InstagramHighlightRow[] }) {
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="instagram-heading" className="relative bg-ink py-20 md:py-28">
      <div className="container">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="label-eyebrow">Instagram</span>
            <h2 id="instagram-heading" className="mt-4 display-md text-cream">
              From the studio.
            </h2>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.24em] text-cream/85 transition-colors hover:text-cream"
          >
            <Instagram className="size-4" aria-hidden="true" />
            {INSTAGRAM_HANDLE}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </Reveal>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {posts.map((p, i) => (
            <RevealItem key={p.id} as="li" delay={Math.min(i, 5) * 0.04}>
              <a
                href={p.post_url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-static group block rounded-glass-sm p-2"
              >
                <span className="relative block aspect-square overflow-hidden rounded-sm bg-ink-100">
                  {p.thumbnail_url ? (
                    <Image
                      src={p.thumbnail_url}
                      alt={p.caption ?? 'BACDA Instagram post'}
                      fill
                      sizes="(min-width: 768px) 25vw, 50vw"
                      className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.03]"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center">
                      <Instagram className="size-8 text-amber-light" aria-hidden="true" />
                      <span className="sr-only">{p.caption ?? 'BACDA Instagram post'}</span>
                    </span>
                  )}
                </span>
              </a>
            </RevealItem>
          ))}
        </ul>
      </div>
    </section>
  );
}
