import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

/** A white envelope seen from the front, its flap as a V; (x, y) = top left. */
function Envelope({ x, y, w, h, rot = 0 }: { x: number; y: number; w: number; h: number; rot?: number }) {
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`} strokeLinejoin="round">
      <rect x={x} y={y + 3} width={w} height={h} rx="2" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.white} />
      <path d={`M${x + 2} ${y + 2}L${x + w / 2} ${y + h * 0.58}L${x + w - 2} ${y + 2}`} fill="none" stroke={PAL.mist} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "ontslag nemen": to quit your job — Bram himself hands his letter (an envelope) to Henk, the boss,
  // behind his desk: he stops, it is his own step. A memory picture ('hook'): "het ontslag" (another
  // lesson) is the box with your things going out of the door.
  'w.ontslagnemen': () => (
    <g>
      <Bust who="henk" x={90} y={110} scale={0.66} expr="thinking" flip />
      <rect x="56" y="90" width="64" height="8" rx="1" fill={PAL.wood} />
      <rect x="56" y="98" width="64" height="22" fill={PAL.woodShade} />
      <Bust who="bram" x={30} y={122} scale={0.7} expr="neutral" reach={[{ side: 'r', pose: 'pinch', x: 46, y: 110, rotate: 12, scale: 0.7, elbow: [52, 132], keep: true, hold: (
        <Envelope x={42} y={62} w={34} h={24} rot={-8} />
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
