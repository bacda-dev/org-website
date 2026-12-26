'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '@/lib/site';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/brand/logo';
import { MobileMenu } from './mobile-menu';

/**
 * GlassNav — Concert-Hall Glass navigation.
 *
 * On the home hero it is a transparent full-width bar (with a thin glass
 * "EST. 2002 · Foster the love of dance" ticker on desktop). After 40px of
 * scroll — and on every other route from the first frame — it condenses
 * into a floating, centred frosted pill. Only transform, max-width,
 * radius and background alpha transition; blur is never animated.
 */
export interface GlassNavProps {
  donateUrl?: string | null;
}

export function GlassNav({ donateUrl }: GlassNavProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const isHome = pathname === '/';
  const condensed = !isHome || scrolled;

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showDonate = Boolean(donateUrl && donateUrl.trim().length > 0);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      {/* Desktop ticker — hero state only */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 top-0 hidden border-b border-cream/10 bg-ink/30 md:block',
          'transition-[opacity,transform] duration-500 ease-out-expo',
          condensed ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'
        )}
      >
        <div className="container flex h-9 items-center justify-between font-mono text-[0.66rem] uppercase tracking-[0.28em] text-cream/75">
          <span>Est. 2002 · Fremont, California</span>
          <span>Foster the love of dance</span>
        </div>
      </div>

      <div
        className={cn(
          'px-3 transition-transform duration-500 ease-out-expo md:px-6',
          condensed ? 'translate-y-3' : 'translate-y-3 md:translate-y-12'
        )}
      >
        <div
          className={cn(
            'pointer-events-auto mx-auto flex items-center justify-between gap-4',
            'transition-[max-width,background-color,border-color,border-radius,padding] duration-500 ease-out-expo',
            condensed
              ? 'glass h-16 max-w-[960px] rounded-full pl-4 pr-2'
              : 'h-20 max-w-[1392px] rounded-none border border-transparent bg-transparent px-1 md:px-6'
          )}
        >
          <Link
            href="/"
            aria-label="Bay Area Creative Dance Academy — home"
            className="flex shrink-0 items-center rounded-full"
          >
            <Logo
              size="md"
              className={cn(
                'origin-left transition-transform duration-500 ease-out-expo',
                condensed ? 'scale-100' : 'scale-[1.45] logo-glow md:scale-[1.7]'
              )}
            />
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((l) => {
                const active =
                  pathname === l.href || pathname.startsWith(l.href + '/');
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'inline-flex h-10 items-center rounded-full px-4 text-[0.95rem] font-medium tracking-tight transition-colors',
                        active
                          ? 'bg-cream/[0.12] text-cream shadow-glass-hi'
                          : 'text-cream/80 hover:bg-cream/[0.06] hover:text-cream'
                      )}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {showDonate && (
              <a
                href={donateUrl ?? '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-amber hidden h-11 items-center gap-1.5 rounded-full px-5 text-xs font-semibold uppercase tracking-[0.2em] md:inline-flex"
              >
                Donate
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            )}
            <MobileMenu pathname={pathname} donateUrl={showDonate ? donateUrl ?? null : null} />
          </div>
        </div>
      </div>
    </header>
  );
}
