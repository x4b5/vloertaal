import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

/** A red zigzag of throbbing pain, from (x, y), pointing out to the side `dir` (-1 left, 1 right). */
const throb = (x: number, y: number, dir: number) => (
  <path
    d={`M${x} ${y - 12}L${x + dir * 8} ${y - 6}L${x + dir * 2} ${y}L${x + dir * 10} ${y + 6}L${x + dir * 4} ${y + 12}`}
    fill="none"
    stroke={PAL.red}
    strokeWidth="3.6"
    strokeLinecap="round"
  />
);

export default {
  // "de hoofdpijn": the headache — Amina with her eyes squeezed shut presses both hands to her temples;
  // red zigzags of throbbing pain stand out on both sides of her head.
  'w.hoofdpijn': () => (
    <g strokeLinejoin="round">
      {/* Both flat hands seen from the side (pose "side"), the palms on her temples, her arms from the
          shoulders, the elbows down and out (6 December 2026) */}
      <Bust who="amina" x={60} y={126} scale={0.82} emotion="pain" bold reach={[
        { side: 'l', pose: 'side', x: 36, y: 92, rotate: 6, scale: 0.62, elbow: [24, 122] },
        { side: 'r', pose: 'side', x: 84, y: 92, rotate: -6, scale: 0.62, mirror: true, elbow: [96, 122] },
      ]} />
      {throb(20, 46, -1)}
      {throb(100, 46, 1)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
