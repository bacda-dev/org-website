import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, RevealItem } from '@/components/sections/reveal';
import { PosterPlaceholder } from '@/components/sections/poster-placeholder';

/**
 * Productions — BACDA's four named original works.
 *
 * Four `glass-static` cards (no blur inside the grid), each with its
 * poster at 2px editorial corners inside a 20px glass frame, and a
 * stretched link to the event page. Posters come from the authentic
 * legacy artwork in /public/legacy (directive 10). Ehsaas's date is taken
 * from its own poster (Saturday, November 13, 2021).
 */
interface Production {
  title: string;
  year: string;
  note: string;
  body: string;
  href: string;
  poster: { src: string; alt: string } | null;
}

const PRODUCTIONS: Production[] = [
  {
    title: 'Raabta',
    year: '2018',
    note: 'Original production',
    body: 'A full-length BACDA production — an evening-length exploration of the threads that bind generations, geographies, and dance traditions.',
    href: '/events/raabta-2018',
    poster: {
      src: '/legacy/poster-current.jpg',
      alt: 'Raabta poster — a dancer in white beneath stone arches',
    },
  },
  {
    title: 'Bodhayon',
    year: '2020',
    note: 'Original musical',
    body: "A BACDA production exploring myth and movement — a fully staged narrative work of the company's own.",
    href: '/events/bodhayon-2020',
    poster: {
      src: '/legacy/photo-bodhayon-poster.png',
      alt: 'Bodhayon — The Awakening poster, a dancer with arms raised',
    },
  },
  {
    title: 'Ehsaas',
    year: '2021',
    note: 'Original musical',
    body: 'Devised choreography on memory and feeling — a quieter, more intimate register from the same company that does big stages.',
    href: '/events',
    poster: {
      src: '/legacy/photo-ehsaas.jpg',
      alt: 'Ehsaas poster — a dancer in white by the sea',
    },
  },
  {
    title: 'Kingdom of Dreams',
    year: '2025',
    note: 'Original musical',
    body: "BACDA's most recent full-length production, staged in 2025 — an original dance-theater work.",
    href: '/events/kingdom-of-dreams-2025',
    poster: null,
  },
];

export function Productions() {
  return (
    <section aria-labelledby="productions-heading" className="relative bg-ink py-24 md:py-32">
      <div className="container">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <span className="label-eyebrow">Original work</span>
            <h2 id="productions-heading" className="mt-5 display-md leading-[1.05] text-cream">
              Our musical productions.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-cream/80 md:col-span-5">
            BACDA isn&apos;t only a stage company that shows up at NABC — we
            write, choreograph, and stage our own full-length musical
            productions. Four are named below.
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTIONS.map((p, i) => (
            <RevealItem
              as="li"
              key={p.title}
              delay={i * 0.05}
              className="glass-static glass-interactive group relative flex flex-col rounded-glass p-3"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-ink-100">
                {p.poster ? (
                  <Image
                    src={p.poster.src}
                    alt={p.poster.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.03]"
                  />
                ) : (
                  <PosterPlaceholder title={p.title} year={p.year} />
                )}
              </div>
              <div className="flex flex-1 flex-col px-2 pb-3 pt-5">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.3em] text-amber-light">
                  {String(i + 1).padStart(2, '0')}
                  {p.year ? ` · ${p.year}` : ''}
                </p>
                <h3 className="mt-3 font-display text-3xl leading-[1.05] text-cream">
                  <Link
                    href={p.href}
                    className="after:absolute after:inset-0 after:rounded-glass after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-amber"
                  >
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-1 font-mono text-[0.66rem] uppercase tracking-[0.24em] text-cream/75">
                  {p.note}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-cream/80">{p.body}</p>
                <ArrowUpRight
                  className="mt-auto size-5 self-end text-cream/70 transition-colors group-hover:text-amber-light"
                  aria-hidden="true"
                />
              </div>
            </RevealItem>
          ))}
        </ol>

        <Reveal className="mt-10">
          <Link
            href="/events"
            className="group inline-flex items-center gap-2 text-sm text-cream/90 transition-colors hover:text-amber-light"
          >
            <span className="border-b border-amber pb-0.5">See every production</span>
            <ArrowUpRight className="size-4 text-amber-light" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
