import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../services/api';
import { useRandomJoke } from './useRandomJoke';

vi.mock('../services/api', () => ({
  api: {
    getRandomJoke: vi.fn(),
  },
}));

describe('useRandomJoke', () => {
  beforeEach(() => {
    vi.mocked(api.getRandomJoke).mockReset();
  });

  it('loads a joke on mount', async () => {
    vi.mocked(api.getRandomJoke).mockResolvedValue('Test joke');

    const { result } = renderHook(() => useRandomJoke());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.joke).toBe('Test joke');
    expect(result.current.error).toBeNull();
    expect(api.getRandomJoke).toHaveBeenCalledTimes(1);
  });

  it('sets error when the API fails', async () => {
    vi.mocked(api.getRandomJoke).mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useRandomJoke());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.joke).toBeNull();
    expect(result.current.error).toBe('Network error');
  });

  it('refetches when fetchJoke is called', async () => {
    vi.mocked(api.getRandomJoke)
      .mockResolvedValueOnce('First joke')
      .mockResolvedValueOnce('Second joke');

    const { result } = renderHook(() => useRandomJoke());

    await waitFor(() => {
      expect(result.current.joke).toBe('First joke');
    });

    await act(async () => {
      await result.current.fetchJoke();
    });

    expect(result.current.joke).toBe('Second joke');
    expect(result.current.error).toBeNull();
    expect(api.getRandomJoke).toHaveBeenCalledTimes(2);
  });

  it('clears a previous error on a successful refetch', async () => {
    vi.mocked(api.getRandomJoke)
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce('Recovered joke');

    const { result } = renderHook(() => useRandomJoke());

    await waitFor(() => {
      expect(result.current.error).toBe('Network error');
    });

    await act(async () => {
      await result.current.fetchJoke();
    });

    expect(result.current.joke).toBe('Recovered joke');
    expect(result.current.error).toBeNull();
  });
});
