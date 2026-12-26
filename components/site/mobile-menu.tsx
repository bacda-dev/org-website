'use client';

import * as React from 'react';
import Link from 'next/link';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, NAV_LINKS } from '@/lib/site';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/brand/logo';

/**
 * MobileMenu — full-screen `glass-strong` sheet (Radix Dialog: focus trap,
 * Escape to close, labelled). Closes on route change.
 */
export function MobileMenu({
  pathname,
  donateUrl,
}: {
  pathname: string;
  donateUrl: string | null;
}) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 bg-ink/30 text-cream transition-colors hover:border-cream/50 md:hidden"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-ink/60 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0" />
        <DialogPrimitive.Content
          className={cn(
            'glass-strong fixed inset-2 z-50 flex flex-col rounded-glass-lg',
            'data-[state=open]:animate-in data-[state=closed]:animate-out',
            'data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0',
            'data-[state=open]:zoom-in-[0.98] data-[state=closed]:zoom-out-[0.98]'
          )}
        >
          <DialogPrimitive.Title className="sr-only">Site navigation</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            Primary site navigation
          </DialogPrimitive.Description>

          <div className="flex h-20 items-center justify-between px-5">
            <Logo size="lg" className="logo-glow" />
            <DialogPrimitive.Close
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream hover:border-cream/50"
            >
              <X className="size-5" aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>

          <nav aria-label="Mobile primary" className="flex flex-1 flex-col justify-between px-5 pb-8 pt-4">
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((l) => {
                const active = pathname === l.href || pathname.startsWith(l.href + '/');
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-glass px-5 py-4 font-display text-3xl transition-colors',
                        active
                          ? 'bg-cream/[0.1] text-cream shadow-glass-hi'
                          : 'text-cream/85 hover:bg-cream/[0.06] hover:text-cream'
                      )}
                    >
                      {l.label}
                      <ArrowUpRight className="size-5 text-cream/60" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-col gap-4 pt-10">
              {donateUrl && (
                <a
                  href={donateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-amber inline-flex h-12 items-center justify-center gap-2 rounded-full text-xs font-semibold uppercase tracking-[0.2em]"
                >
                  Donate
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              )}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center font-mono text-[0.7rem] uppercase tracking-[0.24em] text-cream/75 hover:text-cream"
              >
                {INSTAGRAM_HANDLE}
              </a>
            </div>
          </nav>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
