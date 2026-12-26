'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { ArrowUpRight } from 'lucide-react';
import { ContactFormSchema, type ContactForm } from '@/lib/validators/contact';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button-variants';

/**
 * Public contact form — Concert-Hall Glass fields (amber focus ring).
 * POSTs JSON to `/api/contact`.
 *
 * Spam guard: a honeypot `website` field (visually hidden, aria-hidden,
 * tabIndex -1, autoComplete off) plus `startedAt` (ms when the form
 * mounted). The server silently drops filled-honeypot or too-fast posts.
 */
export function ContactForm() {
  const [submitting, setSubmitting] = React.useState(false);
  const startedAt = React.useRef<number>(0);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: { name: '', email: '', subject: '', message: '', website: '' },
  });

  React.useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const onSubmit = async (values: ContactForm) => {
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, startedAt: startedAt.current }),
      });
      if (!res.ok) {
        let msg = 'Something went wrong. Please try again.';
        try {
          const json = (await res.json()) as { error?: string };
          if (json?.error) msg = json.error;
        } catch {
          // ignore — keep the generic message
        }
        throw new Error(msg);
      }
      toast.success('Message sent — we will get back to you soon.');
      reset();
      startedAt.current = Date.now();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong.';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase = cn(
    'block w-full rounded-glass-sm border border-cream/20 bg-ink/50 px-4 py-3 text-base text-cream',
    'shadow-glass-hi placeholder:text-cream/55',
    'transition-colors duration-200 hover:border-cream/35',
    'focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/60',
    'disabled:cursor-not-allowed disabled:opacity-60',
    'aria-[invalid=true]:border-error aria-[invalid=true]:focus:ring-error/50'
  );
  const labelBase =
    'block font-mono text-[0.7rem] font-medium uppercase tracking-[0.22em] text-cream/85';
  const errorText = 'text-sm text-[#FCA5A5]';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {/* Honeypot — hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="contact-name" className={labelBase}>
            Your name
          </label>
          <input
            id="contact-name"
            autoComplete="name"
            placeholder="e.g. Dalia Sen"
            aria-invalid={Boolean(errors.name) || undefined}
            aria-describedby={errors.name ? 'err-name' : undefined}
            className={inputBase}
            {...register('name')}
          />
          {errors.name && (
            <p id="err-name" className={errorText}>
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-email" className={labelBase}>
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email) || undefined}
            aria-describedby={errors.email ? 'err-email' : undefined}
            className={inputBase}
            {...register('email')}
          />
          {errors.email && (
            <p id="err-email" className={errorText}>
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-subject" className={labelBase}>
          Subject <span className="normal-case tracking-normal text-cream/75">(optional)</span>
        </label>
        <input
          id="contact-subject"
          placeholder="What's this about?"
          aria-invalid={Boolean(errors.subject) || undefined}
          aria-describedby={errors.subject ? 'err-subject' : undefined}
          className={inputBase}
          {...register('subject')}
        />
        {errors.subject && (
          <p id="err-subject" className={errorText}>
            {errors.subject.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-message" className={labelBase}>
          Message
        </label>
        <textarea
          id="contact-message"
          rows={6}
          placeholder="Tell us what you're thinking…"
          aria-invalid={Boolean(errors.message) || undefined}
          aria-describedby={errors.message ? 'err-message' : undefined}
          className={cn(inputBase, 'min-h-[160px] resize-y')}
          {...register('message')}
        />
        {errors.message && (
          <p id="err-message" className={errorText}>
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className={cn(buttonVariants({ variant: 'glass-amber', size: 'lg' }), 'pl-6 pr-2')}
        >
          <span>{submitting ? 'Sending…' : 'Send message'}</span>
          <span
            aria-hidden="true"
            className="inline-flex size-9 items-center justify-center rounded-full bg-ink/15"
          >
            <ArrowUpRight className="size-4" />
          </span>
        </button>
      </div>
    </form>
  );
}
