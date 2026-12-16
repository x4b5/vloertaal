import type { JSX, ReactNode } from 'react';
import { PAL, SKIN } from '../kit';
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
      <Bust who="bram" x={60} y={126} scale={0.88} emotion="pain" bold />
      <InBust x={60} y={126} scale={0.88}>
        {/* Crossed plaster on his cheek */}
        <g transform="translate(74 72)">
          <rect x="-9" y="-3.2" width="18" height="6.4" rx="2" fill="#f0c48a" transform="rotate(40)" />
          <rect x="-9" y="-3.2" width="18" height="6.4" rx="2" fill="#f0c48a" transform="rotate(-40)" />
        </g>
        {/* Sling strap round the neck, down to both ends of the sling */}
        <path d="M30 104L47 95M90 104L73 95" stroke={PAL.navy} strokeWidth="6" strokeLinecap="round" />
        {/* The fingers out of the cast, on the right: four finger ends and the thumb on top */}
        <path d="M94 97H104Q109 97 109 102Q109 107 104 107H94Z" fill={SKIN.bram[0]} />
        <path d="M94 103H106Q109 104 107 107H94Z" fill={SKIN.bram[1]} />
        <path d="M96 97Q95 91 99 91Q102 91 102 97Z" fill={SKIN.bram[0]} />
        {/* The cast: the forearm across the chest, the elbow on the left */}
        <rect x="18" y="98" width="80" height="22" rx="6" fill={PAL.paperShade} transform="translate(0 2)" />
        <rect x="18" y="96" width="80" height="22" rx="6" fill={PAL.white} />
        <path d="M80 96H92Q98 96 98 102V112Q98 118 92 118H80Z" fill={PAL.paper} />
        <path d="M24 100Q40 98 56 99" stroke={PAL.ice} strokeWidth="3" strokeLinecap="round" opacity=".7" />
        {/* The blue sling cradling it */}
        {/* Navy, not the blue of his shirt, so the sling stands apart from his clothes (review, 16 December 2026) */}
        <path d="M24 108H90L88 118Q60 134 28 118Z" fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="2.6" paintOrder="stroke" />
        <path d="M70 108H90L88 118Q80 124 70 127Z" fill={PAL.navyShade} />
        <path d="M36 118Q58 126 80 118" fill="none" stroke={PAL.navyLight} strokeWidth="1.8" strokeLinecap="round" className="pic-fine" />
      </InBust>
    </g>
  ),
} as Record<string, () => JSX.Element>;
