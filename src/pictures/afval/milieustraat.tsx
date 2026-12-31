import { milieustraat } from '../echt/zalen';
import type { JSX } from 'react';

export default {
  // "de milieustraat": the recycling yard — two big open skips side by side on the concrete, a green one with
  // wood planks and branches sticking out and a blue one with a broken chair and bricks; above them a sign on
  // a post with the round three-arrow recycling symbol (no text).
  'w.milieustraat': () => milieustraat(),
} as Record<string, () => JSX.Element>;
