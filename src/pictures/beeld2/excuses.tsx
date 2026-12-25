import type { JSX } from 'react';
import { Dots } from '../kitMeer';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "de excuses" ("mijn excuses": I am sorry) — the scene of "klagen" afterwards, the roles turned:
  // now the worker Bram (right) talks. He bows his head, sorry, his hand flat on his heart; the
  // customer Amina (left) listens, calm again. A memory picture ('hook').
  'w.excuses': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bust who="amina" x={30} y={124} scale={0.5} expr="neutral" bold />
      <Bust who="bram" x={80} y={124} scale={0.72} emotion="sad" tilt={-12} bold flip
        reach={[{ side: 'l', pose: 'side', x: 66, y: 114, rotate: 44, scale: 0.62, mirror: true, elbow: [54, 128] }]} />
      <Bubble x={10} y={10} w={46} h={28} naar={[70.3, 79.8, 46]} zak={27}>
        <Dots cx={33} cy={24} gap={11} r={3.8} />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
