import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';

export const useRandomJoke = () => {
  const [joke, setJoke] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchJoke = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.getRandomJoke();
      setJoke(response);
    } catch (err) {
      setJoke(null);
      setError(err instanceof Error ? err.message : 'Failed to load joke');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchJoke();
  }, [fetchJoke]);

  return { joke, error, isLoading, fetchJoke };
};
