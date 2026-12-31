import { HENK, Vat } from '../vak/delen';
import { Strijkt } from '../film';
import { pomp, pompgreep, pompwiel } from '../echt/tweede';
import type { JSX } from 'react';

export default {
  // "de fietspomp": the bike pump — a standing floor pump (a red barrel on two feet, the T-handle on top,
  // a small gauge at its foot) with its black hose running to the valve of a bike wheel beside it.
  // On the intro card the handle is pushed down.
  'w.fietspomp': () => <g transform="translate(8 12) scale(.9)">{pompwiel()}<Strijkt zaag n={3} ms={3200} dy={-14}>{pompgreep()}<Vat v="reling" op={[5.5, 17]} as={180} s={0.72} arm={[-4, -40]} wie={HENK} /><Vat v="reling" op={[28.5, 17]} as={180} s={0.72} arm={[6, -40]} wie={HENK} /></Strijkt>{pomp()}</g>,
} as Record<string, () => JSX.Element>;
