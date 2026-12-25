import type { JSX, ReactNode } from 'react';
import { PAL, SKIN, limb, Hand } from '../kit';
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
        {/* The sling's straps, from the neck down to both ends of the cloth */}
        <path d="M47 95L30 116M73 95L88 104" stroke={PAL.navy} strokeWidth="6" strokeLinecap="round" />
        {/* His hand out of the cast */}
        <Hand pose="fist" x={88} y={106.6} rotate={74} scale={0.56} skin={SKIN.bram} mirror />
        {/* The cast: the forearm across the chest, a little up to the hand, the elbow on the left */}
        <path d={limb([32, 122], [90, 106], 20, 15)} fill={PAL.white} />
        <path d={limb([34, 126.6], [90, 110.4], 10, 6)} fill={PAL.paperShade} />
        {/* The cloth of the sling, folded up round the elbow and under the arm */}
        <path d="M24 112Q50 112 84 101.6L82 116Q62 134 34 136Q22 134 20 122Q20 114 24 112Z" fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="2.4" paintOrder="stroke" />
        <path d="M84 101.6L82 116Q62 134 34 136Q62 124 72 105.4Z" fill={PAL.navyShade} />
        <path d="M30 118Q34 126 44 129" fill="none" stroke={PAL.navyLight} strokeWidth="1.8" strokeLinecap="round" className="pic-fine" />
      </InBust>
    </g>
  ),
} as Record<string, () => JSX.Element>;
