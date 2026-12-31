import { glasscherven } from '../echt/huisspul';
import type { JSX } from 'react';

export default {
  // "de scherf": the shard (a sharp piece of broken glass) — round 8, 5 December 2026: one big sharp,
  // pointed piece of glass lying on the floor, ice-blue with its darker side, white glints along its
  // edges and a sparkle on its point. Before, a broken tile, two shards, a brush and a dustpan: four things.
  'w.scherf': () => glasscherven(),
} as Record<string, () => JSX.Element>;
