import { describe, it, expect } from 'vitest';
import { FALLBACK_MISSION, parseMission } from '@/lib/data/about-fallback';

describe('parseMission', () => {
  it('splits the fallback mission into intro + B·A·C·D pillars', () => {
    const { intro, pillars } = parseMission(FALLBACK_MISSION);
    expect(intro).toMatch(/^We are Bay Area Creative Dance Academy \(BACDA\)/);
    expect(intro).not.toContain('**');
    expect(pillars.map((p) => p.letter).join('')).toBe('BACD');
    expect(pillars[0]?.word).toBe('Bridge');
  });
  it('returns the whole text as intro when there are no pillars', () => {
    expect(parseMission('Just a sentence.')).toEqual({ intro: 'Just a sentence.', pillars: [] });
  });
});
