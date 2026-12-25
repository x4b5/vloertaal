import type { JSX, ReactNode } from 'react';
import { PAL, SKIN, Hand } from '../kit';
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
        {/* The sling: a cloth round the neck. First the half behind the arm, up to the far shoulder */}
        <path d="M71 90Q78 94 82 99Q88 104 90 110L82 118Q78 104 66 94Z" fill={PAL.navyShade} />
        {/* His hand out of the cast */}
        <Hand pose="fist" x={90} y={106.6} rotate={74} scale={0.54} skin={SKIN.bram} mirror />
        {/* The cast: the forearm across the chest, a little up to the hand, its edge soft and uneven */}
        <path d="M34 114Q60 108 86 99Q91 98.6 92.6 104Q93.6 110.6 90 113Q64 126 36 131Z" fill={PAL.white} />
        <path d="M88.6 99.4Q92 105 89.4 112.8" fill="none" stroke={PAL.paperShade} strokeWidth="2" />
        <path className="pic-fine" d="M82 101.4Q85 107 83 116M76 104Q79 110 77 119" fill="none" stroke={PAL.paperShade} strokeWidth="1.2" />
        {/* The half in front: from the near side of the neck down round the elbow and under the arm */}
        <path d="M49 91Q43 99 32 107Q21 113 19.4 122Q18.6 131 27 135Q35 137.6 46 135Q66 130 82 117.6Q80.6 109.6 77 105.4Q62 113 46 113Q47 103 55 94Z" fill={PAL.navy} />
        <path d="M77 105.4Q62 113 46 113Q38 113.4 30 110" fill="none" stroke={PAL.navyLight} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M82 117.6Q66 130 46 135Q35 137.6 27 135Q36 131 50 128Q68 122 80 111.6Z" fill={PAL.navyShade} opacity=".75" />
        {/* The folds run from the neck to the elbow and along the arm */}
        <path className="pic-fine" d="M46 100Q38 110 27 117M24 124Q34 121 42 116M30 130Q46 127 58 119M52 129Q66 123 74 114" fill="none" stroke={PAL.navyShade} strokeWidth="1.5" strokeLinecap="round" />
        <path className="pic-fine" d="M43 104Q35 113 25.6 119.6M34 128Q48 124.6 58 117" fill="none" stroke={PAL.navyLight} strokeWidth="1" strokeLinecap="round" opacity=".8" />
      </InBust>
    </g>
  ),
} as Record<string, () => JSX.Element>;
