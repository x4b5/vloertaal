import { mengvat, vatRek } from '../echt/apparaten';
import type { JSX } from 'react';
import { Ground, PAL, Shade } from '../kit';

/** A small white tub with a lid, filled from the batch, and its tag; (x, y) = bottom centre. */
function Tub({ x, y, open = false }: { x: number; y: number; open?: boolean }) {
  return (
    <g>
      <Shade color={PAL.paperShade} opacity={1} at={[x + 12, y - 12, 5, 16]}>
        <path d={`M${x - 9} ${y - 24}H${x + 9}L${x + 8} ${y - 1}Q${x + 8} ${y} ${x + 7} ${y}H${x - 7}Q${x - 8} ${y} ${x - 8} ${y - 1}Z`} fill={PAL.white} />
      </Shade>
      {open ? (
        <ellipse cx={x} cy={y - 24} rx="9" ry="2.6" fill={PAL.yellow} />
      ) : (
        <rect x={x - 10.5} y={y - 27.5} width="21" height="5" rx="1.4" fill={PAL.yellowShade} />
      )}
      {/* The tag of the batch: the same on every tub */}
      <rect x={x - 6} y={y - 17} width="12" height="9" rx="1" fill={PAL.purple} />
      <path d={`M${x - 3} ${y - 12.5}H${x + 3}`} stroke={PAL.white} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "de batch": the batch — the mixing tank of "het mengvat" (smaller, a tap at the bottom) fills a
  // row of identical tubs, each with the same purple tag: one amount, made at one time, with one
  // recipe. A memory picture ('hook'); "het mengvat" of the same lesson is the tank alone.
  'w.batch': () => {
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={72} cy={106} rx={44} ry={4} />
        {/* The tank on its stand, the tap running into the first tub */}
        {vatRek()}
        <g transform="translate(3 -3.4) scale(.58)">{mengvat(false)}</g>
        {/* The batch: four tubs, all alike */}
        <Tub x={38} y={104} open />
        <Tub x={61} y={104} />
        <Tub x={84} y={104} />
        <Tub x={107} y={104} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
