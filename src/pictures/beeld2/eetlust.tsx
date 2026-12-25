import type { JSX } from 'react';
import { Motion, Ground, PAL, Shine } from '../kit';
import { EetHond } from '../echt/dieren';

/** Kibble on the heap, behind the head: [x, y, r, colour]. */
const KIBBLE: [number, number, number, string][] = [
  [90, 87.4, 3.2, PAL.card], [97, 86.4, 3.4, PAL.cardShade], [103, 88.4, 2.8, PAL.card], [84, 89, 2.8, PAL.cardShade],
];

export default {
  // "de eetlust": the appetite — the brown dog of the lesson stands at its red food bowl, full of
  // kibble, and eats with its head right down in it; its tail is high and wags (motion lines). A
  // memory picture ('hook'), a pair with "lusteloos" (the same dog lying flat).
  'w.eetlust': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      {/* The bowl's inside and the heap of kibble, behind the head */}
      <ellipse cx="89" cy="91" rx="18" ry="4.4" fill={PAL.redShade} />
      <path d="M73 91Q76 82 91 81Q104 82 106 91Z" fill={PAL.cardDark} />
      {KIBBLE.map(([x, y, r, c]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={c} />)}
      <EetHond x={46} y={104} s={0.84} />
      {/* The front of the flared bowl, over the dog's snout */}
      <path d="M66 102L71 91Q89 98 107 91L111 101Q111 104 108 104H69Q65 104 66 102Z" fill={PAL.red} />
      <path d="M103 92.4L107 91L111 101Q111 104 108 104H104Z" fill={PAL.redShade} />
      <Shine d="M72 95Q76 97 82 98" color={PAL.redLight} width={2.2} opacity={0.9} />
      {/* The tail wags */}
      <Motion x={16} y={42} dir={-90} spread={64} n={3} len={7} gap={6} color={PAL.steel} width={3.2} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
