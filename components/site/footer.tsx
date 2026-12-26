import Link from 'next/link';
import { Facebook, Instagram, Youtube, Mail, ArrowUpRight, MapPin } from 'lucide-react';
import {
  CONTACT_EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  NAV_LINKS,
  YOUTUBE_URL,
  type ProductionLink,
} from '@/lib/site';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/brand/logo';
import { AmbientField } from './ambient-field';

/**
 * Site footer — Concert-Hall Glass.
 *
 *   1. Glass top edge + "Past productions" chips. Every chip links to its
 *      own /events/<slug> page (pairs come from the public layout).
 *   2. One static-glass panel: brand block, explore links, connect.
 *   3. Legal strip.
 *
 * Chips are static (no backdrop-filter) because there are 20+ of them.
 */
const SOCIALS = [
  { label: 'Facebook', href: FACEBOOK_URL, Icon: Facebook },
  { label: 'Instagram', href: INSTAGRAM_URL, Icon: Instagram },
  { label: 'YouTube', href: YOUTUBE_URL, Icon: Youtube },
] as const;

export interface FooterProps {
  donateUrl?: string | null;
  productions?: ProductionLink[];
}

export function Footer({ donateUrl, productions = [] }: FooterProps) {
  const showDonate = Boolean(donateUrl && donateUrl.trim().length > 0);
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-ink text-cream">
      <AmbientField variant="stage" />
      <div aria-hidden="true" className="hairline-amber relative" />

      {productions.length > 0 && (
        <div className="container relative pt-14">
          <h2 className="label-eyebrow-muted">Past productions</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {productions.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/events/${p.slug}`}
                  className={cn(
                    'inline-flex items-center rounded-full border border-cream/15 bg-ink/70 px-3.5 py-1.5',
                    'text-sm text-cream/80 shadow-glass-hi transition-colors',
                    'hover:border-amber/50 hover:text-cream'
                  )}
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="container relative py-14 md:py-20">
        <div className="glass-static grid gap-12 rounded-glass-lg p-8 md:grid-cols-12 md:gap-10 md:p-12">
          {/* Brand block */}
          <div className="md:col-span-5">
            <Logo size="2xl" className="logo-glow" />
            <p className="mt-6 font-display text-3xl leading-tight text-cream md:text-4xl">
              Foster the Love of Dance.
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/75">
              Bay Area Creative Dance Academy (BACDA) is a non-profit dedicated
              to passing on classical, contemporary, and fusion Indian dance to
              generations to come.
            </p>
            <ul className="mt-8 flex items-center gap-2">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`BACDA on ${label}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 bg-cream/[0.03] text-cream/85 shadow-glass-hi transition-colors hover:border-amber hover:text-amber-light"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <nav aria-label="Footer navigation" className="md:col-span-3">
            <h2 className="label-eyebrow-muted">Explore</h2>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-display text-lg md:flex-col md:gap-y-4">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-baseline gap-1 text-cream/85 transition-colors hover:text-amber-light"
                  >
                    {l.label}
                    <ArrowUpRight
                      className="size-3.5 -translate-y-0.5 text-cream/60 transition-colors group-hover:text-amber-light"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect + Donate */}
          <div className="md:col-span-4">
            <h2 className="label-eyebrow-muted">Connect</h2>
            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group inline-flex items-center gap-2 break-all text-cream/85 transition-colors hover:text-amber-light"
                >
                  <Mail className="size-4 shrink-0 text-amber-light" aria-hidden="true" />
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-cream/75">
                <MapPin className="size-4 shrink-0 text-amber-light" aria-hidden="true" />
                Fremont, California
              </li>
            </ul>

            {showDonate && (
              <a
                href={donateUrl ?? '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-amber mt-8 inline-flex h-11 items-center gap-2 rounded-full px-6 text-xs font-semibold uppercase tracking-[0.22em]"
              >
                Support BACDA
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="relative border-t border-cream/10">
        <div className="container flex flex-col items-start justify-between gap-3 py-6 text-xs text-cream/70 md:flex-row md:items-center">
          <p className="font-mono uppercase tracking-[0.22em]">
            &copy; {year} Bay Area Creative Dance Academy
          </p>
          <p className="font-mono tracking-[0.32em]">
            <span aria-hidden="true">B · A · C · D · A</span>
            <span className="sr-only">BACDA</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
