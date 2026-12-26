import { sportveld } from '../echt/zestiende';
import type { JSX } from 'react';

export default {
  // "de sportclub": the sports club — its canteen with the flag of the club, the field with a goal and a football.
  'w.sportclub': sportveld,
} as Record<string, () => JSX.Element>;
