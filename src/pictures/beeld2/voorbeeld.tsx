import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

/** A photo card (white border) of a pallet stacked the right way: three boxes, two below and one on
 *  top, square on a wooden pallet. Its box w x h from (x, y). */
function ExampleCard({ x, y }: { x: number; y: number }) {
  const box = (bx: number, by: number) => (
    <g key={`${bx}-${by}`}>
      <rect x={bx} y={by} width="16" height="13" rx="1" fill={PAL.card} />
      <rect x={bx + 12} y={by} width="4" height="13" fill={PAL.cardShade} />
      <rect x={bx + 6} y={by} width="4" height="5" fill={PAL.tape} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(1.06)`}>
      <rect x="2" y="3" width="46" height="42" rx="2" fill={PAL.paperShade} />
      <rect x="0" y="0" width="46" height="42" rx="2" fill={PAL.white} />
      <rect x="3.5" y="3.5" width="39" height="35" rx="1" fill="#e3f5ff" />
      <rect x="3.5" y="31" width="39" height="7.5" fill={PAL.mist} />
      {/* The pallet */}
      <rect x="7" y="30" width="32" height="3" fill={PAL.wood} />
      <rect x="8" y="33" width="4" height="3" fill={PAL.woodShade} />
      <rect x="21" y="33" width="4" height="3" fill={PAL.woodShade} />
      <rect x="34" y="33" width="4" height="3" fill={PAL.woodShade} />
      {box(7, 17)}
      {box(23, 17)}
      {box(15, 4)}
    </g>
  );
}

export default {
  // "het voorbeeld": the example — Henk holds up a picture (een beeld) for Bram: a photo of a pallet
  // stacked the right way. This is how it must look. A memory picture ('hook'): "voor" + "beeld", a
  // picture held up in front of you.
  'w.voorbeeld': () => (
    <g transform="translate(-7.2 -13.44) scale(1.12)">
      <Bust who="bram" x={27} y={126} scale={0.52} bold expr="thinking" />
      <Bust who="henk" x={93} y={126} scale={0.52} bold flip talk reach={[{ side: 'l', mirror: true, pose: 'hold', x: 61, y: 78, rotate: -4, scale: 0.4, elbow: [76, 106], keep: true, hold: <ExampleCard x={36} y={27} /> }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
