import { describe, expect, it } from 'vitest';
import fishData from '@/scripts/fish-data-backup.json';
import { fishStories } from './data';

const expectedIds = ['otocinclus', 'cherry', 'oscar', 'goldfish', 'betta-crowntail', 'guppy'];

describe('Detrás del cristal: pilots', () => {
  it('contains exactly the six approved pilots', () => {
    expect(Object.keys(fishStories).sort()).toEqual([...expectedIds].sort());
  });

  it('uses only valid fish IDs from the atlas', () => {
    const catalog = new Set(fishData.map((fish) => fish.id));
    for (const id of Object.keys(fishStories)) {
      expect(catalog.has(id)).toBe(true);
    }
  });

  it('has distinct titles, meaningful paragraphs and transparent fiction disclosure', () => {
    const titles = new Set<string>();
    for (const story of Object.values(fishStories)) {
      expect(story).toBeDefined();
      if (!story) continue;
      expect(story.paras.length).toBeGreaterThanOrEqual(8);
      expect(story.paras.every((paragraph) => paragraph.trim().length > 40)).toBe(true);
      expect(story.lesson.length).toBeGreaterThan(180);
      expect(story.disclosure).toMatch(/ficticios/i);
      expect(story.reviewStatus).toBe('pending-human-review');
      expect(titles.has(story.title)).toBe(false);
      titles.add(story.title);
    }
  });
});
