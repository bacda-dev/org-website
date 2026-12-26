import { describe, it, expect, vi, beforeEach } from 'vitest';

const insert = vi.fn();

vi.mock('@/lib/actions/db', () => ({
  adminDb: () => ({
    from: () => ({
      insert: (row: unknown) => {
        insert(row);
        return {
          select: () => ({
            maybeSingle: () => Promise.resolve({ data: { id: 'row-1' }, error: null }),
          }),
        };
      },
    }),
  }),
}));

import { submitContactForm } from '@/lib/actions/contact';

const valid = {
  name: 'Test Person',
  email: 'test@example.com',
  subject: 'Hello',
  message: 'This is a test message.',
};

describe('submitContactForm spam guard', () => {
  beforeEach(() => {
    insert.mockClear();
  });

  it('silently accepts but drops a filled honeypot', async () => {
    const res = await submitContactForm({ ...valid, website: 'http://spam' }, { ip: '10.0.0.1', userAgent: null });
    expect(res).toEqual({ ok: true, data: { id: null } });
    expect(insert).not.toHaveBeenCalled();
  });

  it('drops submissions faster than the minimum time', async () => {
    const res = await submitContactForm({ ...valid, startedAt: Date.now() - 500 }, { ip: '10.0.0.2', userAgent: null });
    expect(res).toEqual({ ok: true, data: { id: null } });
    expect(insert).not.toHaveBeenCalled();
  });

  it('stores a normal submission without the honeypot fields', async () => {
    const res = await submitContactForm(
      { ...valid, website: '', startedAt: Date.now() - 10_000 },
      { ip: '10.0.0.3', userAgent: null }
    );
    expect(res.ok).toBe(true);
    expect(insert).toHaveBeenCalledTimes(1);
    const row = insert.mock.calls[0]?.[0] as Record<string, unknown>;
    expect(row).not.toHaveProperty('website');
    expect(row).not.toHaveProperty('startedAt');
  });
});
