import { kousboord, steunbeen, steunkous } from '../echt/plaatsen';
import { type JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Hand, PAL, r1, SKIN } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "de steunkous": the support stocking — a bare lower leg from the side; a beige support stocking covers the
  // foot and the lower calf, with darker rings that show how tight it is; two hands hold its ribbed top band
  // and pull it up the leg (an arrow up).
  'w.steunkous': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {steunbeen()}
      <Film ms={4200} draw={(t) => {
        // Bit by bit the stocking comes up over the calf; the edge gets wider with the leg
        const op = (zacht(t, 0.06, 0.34) + zacht(t, 0.38, 0.64) + zacht(t, 0.68, 0.94)) / 3;
        const y = r1(21 * (1 - op));
        const s = 0.6 + 0.4 * op ** 1.3;
        const mid = 55.300 + 2.2 * (1 - op);
        return (
          <>
            <clipPath id="kous-op"><path d={`M20 ${53 + y}H118V118H20Z`} /></clipPath>
            <g clipPath="url(#kous-op)">{steunkous()}</g>
            <g transform={`translate(${r1(mid)} ${y}) scale(${s.toFixed(3)} 1) translate(-55.300 0)`}>{kousboord()}</g>
      {/* The hands pulling it up, one at each side of the edge */}
            <g transform={`translate(${r1(18.700 * (1 - s) + mid - 55.300)} ${y})`}>
      <Hand pose="pinch" x={13} y={51} rotate={90} scale={0.7} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={64} />
            </g>
            <g transform={`translate(${r1(-18.700 * (1 - s) + mid - 55.300)} ${y})`}>
              <Hand pose="pinch" x={98} y={51} rotate={-90} mirror scale={0.7} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={64} />
            </g>
          </>
        );
      }} />
      <Arrow from={[100, 34]} to={[100, 10]} width={5} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
