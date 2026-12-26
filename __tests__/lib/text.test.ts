import { describe, it, expect } from 'vitest';
import { firstParagraph, stripMarkdown, truncate } from '@/lib/text';

describe('stripMarkdown', () => {
  it('removes emphasis asterisks and underscores', () => {
    expect(stripMarkdown('*Raabta* — **connection** and _memory_')).toBe(
      'Raabta — connection and memory'
    );
  });
  it('removes headings, links and stray asterisks', () => {
    expect(stripMarkdown('# Title\n[Instagram](https://x.y) * note')).toBe(
      'Title Instagram note'
    );
  });
});

describe('firstParagraph', () => {
  it('returns only the first paragraph as plain text', () => {
    expect(firstParagraph('*One* para.\n\nSecond para.')).toBe('One para.');
  });
});

describe('truncate', () => {
  it('leaves short strings alone', () => {
    expect(truncate('short', 20)).toBe('short');
  });
  it('cuts on a word boundary with an ellipsis', () => {
    const out = truncate('one two three four five six seven', 16);
    expect(out.endsWith('…')).toBe(true);
    expect(out.length).toBeLessThanOrEqual(16);
  });
});
