import { pomp, pompwiel } from '../echt/tweede';
import type { JSX } from 'react';

export default {
  // "de fietspomp": the bike pump — a standing floor pump (a red barrel on two feet, the T-handle on top,
  // a small gauge at its foot) with its black hose running to the valve of a bike wheel beside it.
  'w.fietspomp': () => <g>{pompwiel()}{pomp()}</g>,
} as Record<string, () => JSX.Element>;
