import type { JSX } from 'react';
import { Bubble, Dots, Motion, Move, PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "aan de lijn blijven": to stay on the line — Henk keeps his mobile phone at his ear and listens
  // calmly; out of the phone comes a speech bubble with talking dots (the emergency room still talks
  // to him). On the intro card the sound lines from the phone come up (three rounds: the call goes on).
  'w.aandelijn': () => (
    <g strokeLinejoin="round">
      {/* The phone at his ear, his fingers round it; his arm from the shoulder, the elbow down */}
      <Bust who="henk" look="l" x={50} y={124} scale={0.7} expr="neutral" bold reach={[{ side: 'r', pose: 'hold', x: 76, y: 95, rotate: 2, scale: 0.62, elbow: [89, 121], hold: (
        <g transform="rotate(4 72 66)">
          <rect x="65" y="48" width="14.6" height="33" rx="3" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="2" />
          <rect x="67.4" y="51.4" width="9.8" height="24" rx="1.4" fill={PAL.skyShade} />
        </g>
      ) }]} />
      <Move kind="show">
        <Motion x={90} y={72} dir={-10} spread={70} n={3} len={7} gap={5} color={PAL.sky} width={3.2} />
      </Move>
      {/* What the other side says */}
      <Bubble x={74} y={12} w={38} h={28} tail="left">
        <Dots cx={93} cy={26} gap={9} r={3.4} />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
