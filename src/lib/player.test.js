import { describe, expect, it } from 'vitest';
import { parsePlayerMessage } from './player.js';
import { createSourceAdvisor } from './storage.js';

describe('parsePlayerMessage', () => {
  it('normalizes wrapped playback events', () => {
    expect(parsePlayerMessage({
      type: 'PLAYER_EVENT',
      data: { event: 'timeupdate', currentTime: 42, duration: 120 },
    })).toEqual({ event: 'timeupdate', currentTime: 42, duration: 120 });
  });

  it('returns null for malformed messages', () => {
    expect(parsePlayerMessage('{not-json')).toBeNull();
    expect(parsePlayerMessage(null)).toBeNull();
  });
});

describe('sourceAdvisor', () => {
  const createMemoryAdvisor = () => {
    const records = {};
    const advisor = createSourceAdvisor({
      readRatings: (key) => records[key] || {},
      writeRatings: (key, ratings) => { records[key] = ratings; },
    });
    return { advisor, records };
  };

  it('starts with provider order, then prefers a source reported working', () => {
    const { advisor } = createMemoryAdvisor();
    const sources = ['source-a', 'source-b'];
    expect(advisor.getBest('movie', '10', sources)).toBe('source-a');
    advisor.report('movie', '10', 'source-b', 'works');
    expect(advisor.getBest('movie', '10', sources)).toBe('source-b');
  });

  it('moves away from unavailable or ad-heavy sources', () => {
    const { advisor } = createMemoryAdvisor();
    const sources = ['source-a', 'source-b'];
    advisor.report('movie', '10', 'source-a', 'unavailable');
    expect(advisor.getBest('movie', '10', sources)).toBe('source-b');

    advisor.report('movie', '11', 'source-a', 'works');
    advisor.report('movie', '11', 'source-a', 'ads');
    expect(advisor.getBest('movie', '11', sources)).toBe('source-b');
  });
});
