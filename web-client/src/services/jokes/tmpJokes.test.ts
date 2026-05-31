import { afterEach, describe, expect, it, vi } from 'vitest';
import { TMP_JOKES, pickRandomTmpJoke } from './tmpJokes';

describe('pickRandomTmpJoke', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns a joke from TMP_JOKES', () => {
    const joke = pickRandomTmpJoke();
    expect(TMP_JOKES).toContain(joke);
  });

  it('returns the joke at the index chosen by Math.random', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.4);
    expect(pickRandomTmpJoke()).toBe(TMP_JOKES[2]);
  });

  it('falls back to the first joke when the index is out of range', () => {
    vi.spyOn(Math, 'random').mockReturnValue(1);
    expect(pickRandomTmpJoke()).toBe(TMP_JOKES[0]);
  });
});
