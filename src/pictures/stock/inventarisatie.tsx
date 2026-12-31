import type { JSX } from 'react';
import { WritingHand } from '../handwerk';
import { Ground, PAL, SKIN } from '../kit';
import { Clipboard } from './parts';
import { Rek } from '../echt/magazijn';

export default {
  // "de inventarisatie": the stocktake (everybody counts all the stock) — the warehouse rack full of
  // boxes, and in front of it the count list on a clipboard, row after row ticked off, a hand with a pen at the last one:
  // all the stock is counted and written down.
  'w.inventarisatie': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={106} rx={50} ry={4} />
      <g transform="translate(17 2) scale(.96)"><Rek lang={250} /></g>
      <Clipboard x={8} y={42} w={46} h={60} rows={4} ticked={3} />
      {/* A hand ticks off what is there */}
      <WritingHand x={16} y={92} scale={0.62} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} arm={120} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
