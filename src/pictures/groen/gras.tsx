import { graszode } from '../echt/negende';
import type { JSX } from 'react';

export default {
  // "het gras": the grass — a square of turf seen a little from above: soil with roots, and dense green
  // blades of many lengths on it.
  'w.gras': () => graszode(),
} as Record<string, () => JSX.Element>;
