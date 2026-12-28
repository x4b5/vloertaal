import { kruiplicht, kruipruimteOnder } from '../echt/werkdingen';
import type { JSX } from 'react';
import { Hand, PAL, SKIN, r1 } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "de kruipruimte": the crawl space — the floor of a house cut through: a hatch in the wooden floor
  // stands open, and under the floor the low dark space with its pipes (a grey drain pipe, a copper
  // pipe) and the sand at the bottom; a hand holds a torch above the hatch and its light shines down in.
  'w.kruipruimte': () => (
    <Film ms={4400} draw={(t) => {
      const h = t >= 1 ? 0 : 15 * Math.sin(t * Math.PI * 4) * (1 - zacht(t, 0.8, 1));
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {kruipruimteOnder()}
          <clipPath id="kruip"><path d="M15 46.500H105V110H4V101H15Z" /></clipPath>
          <g clipPath="url(#kruip)"><g transform={`rotate(${r1(h)} 62 42)`}>{kruiplicht()}</g></g>
          {/* The torch, held over the hatch, shining down and round */}
          <g transform={`rotate(${r1(h)} 62 42)`}>
            <rect x="57" y="9" width="10" height="29" rx="2" fill={PAL.slate} stroke={PAL.steel} strokeWidth="1.4" />
            <rect x="55.5" y="34" width="13" height="7" rx="1.6" fill={PAL.yellow} />
            <Hand pose="grip" x={71.500} y={22} rotate={-96} scale={0.62} skin={SKIN.henk} sleeve={[PAL.blue, PAL.blueShade]} arm={100} />
          </g>
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
