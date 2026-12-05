import type { JSX } from 'react';
import { Ground, PAL, SKIN, Shade, Shine } from '../kit';
import { Child } from '../child';

export default {
  // "overgeven": to throw up — a toddler (the style-B child of child.tsx) with a sick face leans over a blue bucket; a pale green stream
  // goes from its mouth into the bucket. Kept mild: no mess, only the stream and the bucket.
  'w.overgeven': () => (
    <g strokeLinejoin="round" strokeLinecap="round" transform="translate(-6 -10) scale(1.1)">
      <Ground cx={70} cy={105} rx={36} ry={4} />
      {/* The bucket */}
      <Shade color={PAL.skyShade} opacity={1} at={[100, 92, 6, 20]}>
        <path d="M60 78H100L96 104H64Z" fill={PAL.sky} />
      </Shade>
      <ellipse cx="80" cy="78" rx="20" ry="5" fill={PAL.skyShade} />
      <Shine d="M66 84L68 98" width={2.6} opacity={0.6} />
      {/* The toddler (child.tsx), sick, bending over the bucket */}
      <Child
        x={34} y={104} s={1.46} age="toddler" lean={38} skin={SKIN.henk} hair="short" tone="blond"
        top={[PAL.red, PAL.redShade]} legs={[PAL.navyLight, PAL.navy]} emotion="sick" mouth="open"
        near={[[10.4, -24.6], [15.4, -29.2]]} far={[[6.4, -23.4], [9.6, -18]]}
      />
      {/* The stream into the bucket */}
      <path d="M55.2 55.6Q75 58 80 79.4" fill="none" stroke={PAL.lime} strokeWidth="6.4" strokeLinecap="butt" />
      <path d="M66 64Q74 68 77 76" fill="none" stroke={PAL.leaf} strokeWidth="2" opacity=".7" />
      {/* The liquid surface hides the end of the stream: it goes into the bucket */}
      <ellipse cx="80" cy="79" rx="16" ry="3" fill={PAL.lime} opacity=".7" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
