/**
 * PosterPlaceholder — designed stand-in for events/productions without
 * poster artwork. Decorative (the real title is rendered alongside), so it
 * is hidden from assistive tech.
 */
export function PosterPlaceholder({ title, year }: { title: string; year?: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-ink-100 via-ink-50 to-ink p-5"
    >
      <div className="ambient-field ambient-gold opacity-80" />
      <span className="relative font-mono text-[0.62rem] uppercase tracking-[0.3em] text-cream/75">
        BACDA presents
      </span>
      <span className="relative font-display text-3xl leading-[1.05] text-cream">{title}</span>
      <span className="relative font-mono text-[0.62rem] uppercase tracking-[0.3em] text-amber-light">
        {year ?? ''}
      </span>
    </div>
  );
}
