import { kartonstapel } from '../echt/zeventiende';
import type { JSX } from 'react';

export default {
  // "het karton": the cardboard — an empty open cardboard box with its flaps up, and in front of it a pile of
  // flattened brown boxes (not the white newspapers of "het papier").
  'w.karton': kartonstapel,
} as Record<string, () => JSX.Element>;
