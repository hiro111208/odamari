import { pickRandomTmpJoke } from './jokes/tmpJokes';

const apiBaseUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:8003';

const MOCK_DELAY_MS = 300;

const fetchRandomJokeFromApi = async (): Promise<string> => {
  //   const response = await fetch(`${apiBaseUrl}/jokes`);

  //   if (!response.ok) {
  //     throw new Error(`Failed to fetch joke from API: ${response.statusText}`);
  //   }

  //   const data = (await response.json()) as JokeResponse;
  //   return data.joke;
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));
  return pickRandomTmpJoke();
};

export const api = {
  getRandomJoke: async (): Promise<string> => {
    try {
      return await fetchRandomJokeFromApi();
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to load joke');
    }
  },
};
