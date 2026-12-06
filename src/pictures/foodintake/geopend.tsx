import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';
import { DateLabel } from './parts';

export default {
  // "geopend": opened — a white food tub with its lid off, leaning against it, so the yellow sauce in it
  // shows; on the tub a label with the date it was opened.
  'w.geopend': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={48} ry={4} />
      {/* The lid, leaning on the right */}
      <g transform="rotate(14 96 72)">
        <ellipse cx="97" cy="72" rx="14" ry="31" fill={PAL.blueShade} />
        <ellipse cx="94" cy="72" rx="12" ry="29" fill={PAL.blue} />
        <ellipse cx="94" cy="72" rx="7" ry="22" fill={PAL.blueLight} opacity=".6" />
      </g>
      {/* The tub */}
      <Shade color={PAL.paperShade} opacity={1} at={[82, 80, 12, 30]}>
        <path d="M14 46H82L76 104H20Z" fill={PAL.paper} />
      </Shade>
      <ellipse cx="48" cy="46" rx="34" ry="9" fill={PAL.mist} />
      <ellipse cx="48" cy="47" rx="30" ry="7" fill={PAL.yellow} />
      <path d="M26 46Q40 42 54 46" fill="none" stroke={PAL.yellowLight} strokeWidth="2.4" strokeLinecap="round" />
      <Shine d="M22 56L26 92" width={3} opacity={0.9} />
      <DateLabel x={32} y={66} w={32} h={22} band={PAL.orange} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
