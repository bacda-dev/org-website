import Link from 'next/link';
import { cn } from '@/lib/utils';

/**
 * YearFilter — server-rendered year toggles as plain links (`?year=`).
 * Works without JavaScript; the active link carries aria-current. Not a
 * fake tablist.
 */
export interface YearFilterProps {
  years: number[];
  active: number | null;
  basePath: string;
  anchor?: string;
}

export function YearFilter({ years, active, basePath, anchor = '' }: YearFilterProps) {
  const hash = anchor ? `#${anchor}` : '';
  const pill = (isActive: boolean) =>
    cn(
      'inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-full px-4 font-mono text-xs uppercase tracking-[0.18em] transition-colors',
      isActive
        ? 'glass-amber font-semibold'
        : 'border border-cream/20 bg-cream/[0.03] text-cream/85 shadow-glass-hi hover:border-cream/45 hover:text-cream'
    );

  return (
    <nav aria-label="Filter archive by year">
      <ul className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        <li>
          <Link
            href={`${basePath}${hash}`}
            scroll={false}
            aria-current={active === null ? 'true' : undefined}
            className={pill(active === null)}
          >
            All years
          </Link>
        </li>
        {years.map((y) => (
          <li key={y}>
            <Link
              href={`${basePath}?year=${y}${hash}`}
              scroll={false}
              aria-current={active === y ? 'true' : undefined}
              className={pill(active === y)}
            >
              {y}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
