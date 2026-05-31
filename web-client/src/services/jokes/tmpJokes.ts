/** Temporary jokes until the backend API is connected. */
export const TMP_JOKES: readonly string[] = [
  'Why did the chicken cross the road? To get to the other side.',
  'Why do programmers prefer dark mode? Because light attracts bugs.',
  'I told my wife she was drawing her eyebrows too high. She looked surprised.',
  'Why do Java developers wear glasses? Because they do not C#.',
  'How do you comfort a JavaScript bug? You console it.',
];

export const pickRandomTmpJoke = (): string => {
  const index = Math.floor(Math.random() * TMP_JOKES.length);
  return TMP_JOKES[index] ?? TMP_JOKES[0];
};
