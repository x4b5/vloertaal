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
      {/* Her fingertips on both temples, the back of the hands to us, her arms from the shoulders with
          the elbows down and out */}
      <Bust who="amina" x={60} y={126} scale={0.82} emotion="pain" bold reach={[
        { side: 'l', pose: 'slaap', x: 33.5, y: 85.5, rotate: 8, scale: 0.62, elbow: [18.5, 106.5] },
        { side: 'r', pose: 'slaap', x: 86.5, y: 85.5, rotate: -8, scale: 0.62, mirror: true, elbow: [101.5, 106.5] },
      ]} />
      {throb(20, 46, -1)}
      {throb(100, 46, 1)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
