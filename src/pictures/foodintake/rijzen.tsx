import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, PAL, Shade, Shine } from '../kit';
import { DoughBall } from './parts';

export default {
  // "rijzen": to rise (the dough gets bigger) — dough in a bowl has risen high over its rim, the dashed
  // outline of how small it was before, and a sky-blue arrow going up.
  'w.rijzen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={52} cy={104} rx={42} ry={4} />
      <DoughBall cx={50} foot={66} w={78} h={52} />
      {/* The bowl */}
      <Shade color={PAL.blueShade} opacity={1} at={[90, 84, 14, 24]}>
        <path d="M10 64H90Q88 96 70 102H30Q12 96 10 64Z" fill={PAL.blue} />
      </Shade>
      <rect x="8" y="62" width="84" height="6" rx="2" fill={PAL.blueLight} />
      <Shine d="M20 74Q22 86 30 94" width={3} opacity={0.6} />
      {/* How small it was: a dashed outline */}
      <path d="M24 64Q28 50 50 49Q72 50 76 64" fill="none" stroke={PAL.slate} strokeWidth="2.4" strokeDasharray="4 4" />
      <Arrow from={[104, 70]} to={[104, 16]} color={PAL.sky} width={8} head={13} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
