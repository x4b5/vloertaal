import { Loopt } from '../loopt';
import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine, Move } from '../kit';

export default {
  // "omlopen": to walk around — the way ahead is blocked by a traffic cone; Henk walks towards it and
  // a dashed blue arrow on the floor shows the way round it: out to the front, past the cone and
  // back in on the far side.
  // On the intro card the way round the cone is drawn.
  'w.omlopen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={90} rx={50} ry={3.4} />
      {/* The way round, on the floor: a dashed arrow passing in front of the cone */}
      <Move kind="grow" once>
      <path d="M42 94Q50 108 66 107Q84 106 92 96" fill="none" stroke={PAL.sky} strokeWidth="5.4" strokeDasharray="8 7" />
      <path d="M98.3 88.2L96.9 101.2L85.9 92.4Z" fill={PAL.sky} stroke={PAL.sky} strokeWidth="3" />
      </Move>
      {/* The cone in the way */}
      <g transform="translate(66 90) scale(0.72) translate(-66 -90)"><path d="M50 90L54 84H78L82 90Z" fill={PAL.slate} />
      <Shade color={PAL.orangeShade} opacity={1} at={[76, 60, 6, 30]}>
        <path d="M64 40Q66 38.4 68 40L77 84H55Z" fill={PAL.orange} />
      </Shade>
      <path d="M61.2 54H70.8L72.6 63H59.4Z" fill={PAL.white} />
      <path d="M58.2 69H73.8L75.4 76H56.6Z" fill={PAL.white} />
      <Shine d="M63.6 45L59.6 64" color={PAL.orangeLight} width={2.6} opacity={0.9} /></g>
      {/* Henk on his way */}
      <Loopt n={3} who="henk" x={24} y={90} s={0.72} step={0.8} expr="neutral" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
