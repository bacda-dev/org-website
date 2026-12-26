import { describe, it, expect } from 'vitest';
import { serializeJsonLd } from '@/lib/seo/json-ld';

describe('serializeJsonLd', () => {
  it('escapes < so stored content cannot close the script tag', () => {
    const out = serializeJsonLd({ description: '</script><script>alert(1)</script>' });
    expect(out).not.toContain('<');
    expect(out).toContain('\\u003c/script>');
  });
  it('still round-trips through JSON.parse', () => {
    const data = { name: 'A < B', n: 1 };
    expect(JSON.parse(serializeJsonLd(data))).toEqual(data);
  });
});
