import Image from 'next/image';
import { AmbientField } from '@/components/site/ambient-field';

/**
 * About hero — photo with ink scrims and a `glass-strong` intro card.
 * Uses a local /legacy photograph so it never depends on Storage.
 */
export function AboutHero({ imageUrl }: { imageUrl: string }) {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="grain relative isolate overflow-hidden bg-ink pt-28 md:pt-32"
    >
      <div className="absolute inset-0">
        <Image
          src={imageUrl}
          alt=""
          fill
          priority
          quality={70}
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/30 to-transparent" />
      </div>
      <AmbientField variant="hero" />

      <div className="container relative flex min-h-[68vh] flex-col justify-end pb-16 pt-24 md:pb-24">
        <span className="label-eyebrow">About BACDA</span>
        <h1 id="about-hero-heading" className="mt-6 max-w-[14ch] display-xl text-cream">
          25 years of dance, told in movement.
        </h1>
        <div className="glass-strong mt-10 max-w-2xl rounded-glass-lg p-6 md:p-8">
          <p className="text-lg leading-[1.6] text-cream/90">
            Founded in 2002 by artistic director Dalia Sen and registered as a
            nonprofit NGO in 2018, Bay Area Creative Dance Academy (BACDA)
            stages classical, contemporary, and fusion Indian dance across the
            Bay Area — NABC ceremonies, original musical productions, and the
            community work that holds it all together.
          </p>
        </div>
      </div>
    </section>
  );
}
