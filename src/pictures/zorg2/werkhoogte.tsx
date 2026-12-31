import { bedBlad, bedOnderstel, bedSchaar } from '../echt/bijdingen';
import type { JSX } from 'react';
import { Figure } from '../bust';
import { Arrow } from '../kitMeer';
import { PAL, r1 } from '../kit';
import { Film } from '../film';
import { pose, zacht } from '../gang';

const MS = 3600;

export default {
  // "de werkhoogte": the working height — the carer (Henk, in a sky-blue tunic) stands straight next to a care
  // bed; the mattress is at the height of his hips (a dashed line); a double arrow under the bed: it goes up
  // and down.
  // On the intro card the bed goes up from low to his hip height. Once and slowly (it is set once).
  'w.werkhoogte': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The carer, standing straight */}
      <Film ms={MS} draw={(t) => {
        const [ex, ey, hx, hy] = pose(t, [0, { p: [12.6, -59, 13, -46] }], [0.62, { p: [12.6, -59, 13, -46] }], [0.94, { p: [14, -58, 25, -48] }], [1, { p: [14, -58, 25, -48] }]).p;
        return (
      <Figure who="henk" x={24} y={104} s={0.98} step={0.2} open near={[[r1(ex), r1(ey)], [r1(hx), r1(hy)]]} clothes={[PAL.sky, PAL.skyShade, PAL.sky, PAL.skyShade, PAL.navyLight, PAL.navy]} />
        );
      }} />
      {bedOnderstel()}
      {/* The bed's base and lift */}
      <Arrow from={[96, 80]} to={[96, 92]} color={PAL.orange} width={4} head={6} />
      <Arrow from={[96, 86]} to={[96, 74]} color={PAL.orange} width={4} head={6} />
      {/* The bed top: frame and mattress, at hip height */}
      <Film ms={MS} draw={(t) => {
        const laag = Math.round(32 * (1 - zacht(t, 0.08, 0.62))) / 2;
        return <>{bedSchaar(laag)}<g transform={`translate(0 ${laag})`}>{bedBlad()}</g></>;
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
