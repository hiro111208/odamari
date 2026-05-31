import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from './api';
import * as tmpJokes from './jokes/tmpJokes';
import { TMP_JOKES } from './jokes/tmpJokes';

describe('api.getRandomJoke', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('returns a joke from temporary data after the mock delay', async () => {
    const promise = api.getRandomJoke();

    await vi.advanceTimersByTimeAsync(300);
    const joke = await promise;

    expect(TMP_JOKES).toContain(joke);
  });

  it('wraps errors in a consistent message', async () => {
    vi.spyOn(tmpJokes, 'pickRandomTmpJoke').mockImplementation(() => {
      throw new Error('pick failed');
    });

    const promise = api.getRandomJoke();
    const assertion = expect(promise).rejects.toThrow('pick failed');

    await vi.advanceTimersByTimeAsync(300);
    await assertion;
  });
});
