import { Move } from '../kit';
import { pomp, pompgreep, pompwiel } from '../echt/tweede';
import type { JSX } from 'react';

export default {
  // "de fietspomp": the bike pump — a standing floor pump (a red barrel on two feet, the T-handle on top,
  // a small gauge at its foot) with its black hose running to the valve of a bike wheel beside it.
  // On the intro card the handle is pushed down.
  'w.fietspomp': () => <g>{pompwiel()}<Move kind="from" dy={-20}>{pompgreep()}</Move>{pomp()}</g>,
} as Record<string, () => JSX.Element>;
