import { mitellaBand, mitellaSchoon } from '../echt/lijfdingen';
import type { JSX, ReactNode } from 'react';
import { PAL, SKIN, Hand, limb } from '../kit';
import { Bust } from '../bust';

/** Draws in the bust's own box (120 x 134, the neck base at (60, 96)). */
function InBust({ x, y, scale, children }: { x: number; y: number; scale: number; children: ReactNode }) {
  return <g transform={`translate(${x} ${y}) scale(${scale}) translate(-60 -134)`}>{children}</g>;
}

export default {
  // "het letsel": the injury (harm to your body) — Bram, in pain, his forearm in a white plaster cast
  // across his chest in a blue sling round his neck, his fingers sticking out of the cast, a
  // plaster on his cheek: his body got hurt at work. A memory picture ('hook'): the lesson is about the
  // accident report and the insurance, and "gewond" (l.accident) is Jada with her arm in a sling.
  'w.letsel': () => (
    <g>
      <Bust who="bram" x={60} y={126} scale={0.88} emotion="pain" bold bare />
      <InBust x={60} y={126} scale={0.88}>
        {/* Crossed plaster on his cheek */}
        <g transform="translate(53 71) scale(.66)">
          <rect x="-9" y="-3.2" width="18" height="6.4" rx="2" fill={PAL.white} stroke={PAL.line} strokeWidth="1.2" transform="rotate(40)" />
          <rect x="-9" y="-3.2" width="18" height="6.4" rx="2" fill={PAL.white} stroke={PAL.line} strokeWidth="1.2" transform="rotate(-40)" />
        </g>
        {mitellaBand()}
        <path d={limb([24, 119], [86, 114], 15, 11)} fill={SKIN.bram[0]} />
        <Hand pose="fist" x={86} y={114} rotate={80} scale={0.62} skin={SKIN.bram} mirror />
        {mitellaSchoon()}
      </InBust>
    </g>
  ),
} as Record<string, () => JSX.Element>;
