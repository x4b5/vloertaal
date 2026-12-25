import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Clipboard } from './parts';
import { Rek } from '../echt/magazijn';

export default {
  // "de inventarisatie": the stocktake (everybody counts all the stock) — the warehouse rack full of
  // boxes, and in front of it the count list on a clipboard, row after row ticked off, with a pen:
  // all the stock is counted and written down.
  'w.inventarisatie': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={106} rx={50} ry={4} />
      <g transform="translate(17 2) scale(.96)"><Rek lang={250} /></g>
      <Clipboard x={8} y={42} w={46} h={60} rows={4} ticked={3} />
      {/* The pen */}
      <path d="M58 52L40 86" stroke={PAL.blue} strokeWidth="5" />
      <path d="M40 86L38 92L42 88Z" fill={PAL.slate} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
