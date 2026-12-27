import type { JSX } from 'react';
import { Dots } from '../kitMeer';
import { Motion, Move, PAL } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "aan de lijn blijven": to stay on the line — Henk keeps his mobile phone at his ear and listens
  // calmly; out of the phone comes a speech bubble with talking dots (the emergency room still talks
  // to him). On the intro card the sound lines from the phone come up (three rounds: the call goes on).
  'w.aandelijn': () => (
    <g strokeLinejoin="round">
      {/* The phone at his ear, his fingers round it; his arm from the shoulder, the elbow down */}
      <Bust who="henk" look="l" x={50} y={124} scale={0.7} expr="neutral" bold reach={[{ side: 'r', pose: 'bel', x: 77, y: 94.5, rotate: 1, scale: 0.62, elbow: [87.5, 116.5] }]} />
      <Move kind="show">
        <Motion x={90} y={72} dir={-10} spread={70} n={3} len={7} gap={5} color={PAL.sky} width={3.2} />
      </Move>
      {/* What the other side says */}
      <Bubble x={79} y={6} w={38} h={28} naar={[84, 62, 88.7]} zak={17}>
        <Dots cx={98} cy={20} gap={9} r={3.4} />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
