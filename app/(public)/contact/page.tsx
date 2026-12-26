import type { Metadata } from 'next';
import { Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import { BreadcrumbSchema } from '@/lib/seo/json-ld';
import {
  CONTACT_EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  SITE_URL,
  YOUTUBE_URL,
} from '@/lib/site';
import { ContactForm } from '@/components/sections/contact-form';
import { Reveal } from '@/components/sections/reveal';
import { AmbientField } from '@/components/site/ambient-field';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Bay Area Creative Dance Academy (BACDA) for collaborations, bookings, workshops, or press inquiries. Based in Fremont, California.',
  alternates: { canonical: SITE_URL + '/contact' },
  openGraph: {
    title: 'Contact — Bay Area Creative Dance Academy',
    description:
      'Get in touch with Bay Area Creative Dance Academy for collaborations, bookings, and inquiries.',
    url: SITE_URL + '/contact',
    type: 'website',
  },
};

const SOCIALS = [
  { label: 'Facebook', href: FACEBOOK_URL, Icon: Facebook },
  { label: 'Instagram', href: INSTAGRAM_URL, Icon: Instagram },
  { label: 'YouTube', href: YOUTUBE_URL, Icon: Youtube },
] as const;

/**
 * /contact — form in a `glass-strong` card, info + socials in a `glass`
 * card, and the no-API-key Google Maps iframe in a glass frame.
 */
export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pb-6 pt-36 md:pt-44">
        <AmbientField variant="hero" />
        <div className="container relative">
          <Reveal>
            <span className="label-eyebrow">Say hello</span>
            <h1 className="mt-6 max-w-[14ch] display-xl leading-[0.95] text-cream">
              Let&apos;s stage something together.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-[1.6] text-cream/80 md:text-xl">
              For collaborations, bookings, workshops, or press — send us a
              note and we&apos;ll get back to you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink py-14 md:py-20">
        <AmbientField variant="warm" />
        <div className="container relative">
          <div className="grid gap-6 md:grid-cols-12 md:gap-8">
            <Reveal className="glass-strong rounded-glass-lg p-6 md:col-span-7 md:p-10">
              <p className="label-eyebrow">Write to us</p>
              <h2 className="mt-4 display-sm text-cream">Send a message</h2>
              <div className="relative mt-8">
                <ContactForm />
              </div>
            </Reveal>

            <aside className="flex flex-col gap-6 md:col-span-5" aria-label="Contact details">
              <Reveal delay={0.05} className="glass rounded-glass-lg p-6 md:p-8">
                <h2 className="label-eyebrow">Reach us</h2>
                <ul className="mt-6 space-y-5">
                  <li>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="group flex items-start gap-3 text-cream transition-colors hover:text-amber-light"
                    >
                      <Mail className="mt-1.5 size-4 shrink-0 text-amber-light" aria-hidden="true" />
                      <span className="break-all font-display text-xl md:text-2xl">{CONTACT_EMAIL}</span>
                    </a>
                  </li>
                  <li className="flex items-start gap-3 text-cream/90">
                    <MapPin className="mt-1.5 size-4 shrink-0 text-amber-light" aria-hidden="true" />
                    <span className="font-display text-xl md:text-2xl">Fremont, California</span>
                  </li>
                </ul>

                <h2 className="label-eyebrow-muted mt-10">Follow along</h2>
                <ul className="mt-4 flex gap-2">
                  {SOCIALS.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`BACDA on ${label}`}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 bg-cream/[0.03] text-cream/90 shadow-glass-hi transition-colors hover:border-amber hover:text-amber-light"
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.1} className="glass-static rounded-glass-lg p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded bg-ink-100">
                  <iframe
                    title="Map of Fremont, California"
                    src="https://www.google.com/maps?q=Fremont,CA+94539&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full border-0 opacity-90 contrast-95 hue-rotate-180 invert-[0.92]"
                  />
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL + '/' },
          { name: 'Contact', url: SITE_URL + '/contact' },
        ]}
      />
    </>
  );
}
