import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "de dakgoot": the gutter — the foot of a tiled roof and under it the grey zinc gutter along the edge,
  // rain falling on the roof and running into the gutter, and out of the bottom of the downpipe at the
  // corner a stream of water.
  'w.dakgoot': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The wall */}
      <rect x="6" y="54" width="108" height="56" fill={PAL.cardLight} />
      <path d="M6 68H114M6 82H114M6 96H114" stroke={PAL.card} strokeWidth="1.6" />
      {/* The roof: rows of tiles down to the edge */}
      <path d="M6 10H114V46H6Z" fill={PAL.clay} />
      <path d="M6 20H114M6 31H114M6 42H114" stroke={PAL.clayShade} strokeWidth="2.6" />
      {/* The rain */}
      <g stroke={PAL.sky} strokeWidth="2.6">
        <path d="M20 4L16 12M44 2L40 10M68 4L64 12M92 2L88 10" />
      </g>
      {/* The gutter: half round, the water in it */}
      <path d="M4 46H104V50Q104 58 96 58H12Q4 58 4 50Z" fill={PAL.steel} />
      <path d="M4 46H104V49H4Z" fill={PAL.mist} />
      <path d="M8 49H100" stroke={PAL.sky} strokeWidth="2" />
      {/* The downpipe, its bend at the foot, and the water coming out */}
      <rect x="88" y="56" width="11" height="40" fill={PAL.steel} />
      <rect x="95" y="56" width="4" height="40" fill={PAL.steelDark} opacity=".5" />
      <path d="M88 94Q88 104 98 104H106V93H99Z" fill={PAL.steel} />
      <path d="M106 96Q114 98 116 108" fill="none" stroke={PAL.sky} strokeWidth="4.4" />
      <path d="M110 112L114 110M116 113L118 109" stroke={PAL.sky} strokeWidth="2.4" />
      <Shine d="M90 62V88" width={2} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
