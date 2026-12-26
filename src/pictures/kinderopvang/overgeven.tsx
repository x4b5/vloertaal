import { overgeefsel } from '../echt/figspul2';
import { emmer } from '../echt/bijplekken';
import type { JSX } from 'react';
import { Ground, PAL, SKIN } from '../kit';
import { Child } from '../child';

export default {
  // "overgeven": to throw up — a toddler (the style-B child of child.tsx) with a sick face leans over a blue bucket; a pale green stream
  // goes from its mouth into the bucket. Kept mild: no mess, only the stream and the bucket.
  'w.overgeven': () => (
    <g strokeLinejoin="round" strokeLinecap="round" transform="translate(-6 -10) scale(1.1)">
      <Ground cx={70} cy={105} rx={36} ry={4} />
      {/* The bucket */}
      {emmer()}
      {/* The toddler (child.tsx), sick, bending over the bucket */}
      <Child
        x={34} y={104} s={1.46} age="toddler" lean={38} skin={SKIN.henk} hair="short" tone="blond"
        top={[PAL.red, PAL.redShade]} legs={[PAL.navyLight, PAL.navy]} emotion="sick" mouth="open"
        near={[[10.4, -24.6], [15.4, -29.2]]} far={[[9, -27], [14, -32]]}
      />
      {/* The stream into the bucket */}
      <g transform="translate(28 0) scale(.55 1)">{overgeefsel()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
