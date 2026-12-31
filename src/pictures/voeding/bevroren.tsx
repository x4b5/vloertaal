import { bevroren } from '../echt/hapje';
import type { JSX } from 'react';

export default {
  // "bevroren": frozen — a piece of meat frozen hard inside a pale blue block of ice, with frost on top,
  // icicles hanging from its edge and a snowflake.
  'w.bevroren': () => bevroren(),
} as Record<string, () => JSX.Element>;
