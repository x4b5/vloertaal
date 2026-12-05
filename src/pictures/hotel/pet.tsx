import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

export default {
  // "de pet": the cap — a blue baseball cap on its own, seen from the front and a little from the
  // side (the cap of the lost boy in "verdwaald"): a round crown of panels with their seams and a
  // button on top, the stiff bill sticking out to the front left with its dark underside, and at the
  // back the opening over the strap.
  'w.pet': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={95} rx={46} ry={5} />
      {/* The crown */}
      <Shade color={PAL.blueShade} opacity={1} at={[110, 62, 24, 40]}>
        <path d="M30 76C29 48 44 30 66 30C88 30 103 46 102 72Q68 86 30 76Z" fill={PAL.blue} />
      </Shade>
      {/* The opening at the back, over the strap */}
      <path d="M90 76Q90 64 97 63Q101.6 64 102 72Q97 75 90 76Z" fill={PAL.slateDark} />
      <path d="M90 76Q96 74.6 102 72" stroke={PAL.navy} strokeWidth="2.4" />
      {/* The seams of the panels, two air holes, the button */}
      <path d="M66 31Q50 44 48 80M66 31Q80 46 84 78M66 31Q64 52 66 82" fill="none" stroke={PAL.blueShade} strokeWidth="1.6" />
      <circle cx="56" cy="48" r="1.6" fill={PAL.navy} />
      <circle cx="77" cy="48" r="1.6" fill={PAL.navy} />
      <ellipse cx="66" cy="30.6" rx="5" ry="2.6" fill={PAL.blueShade} />
      {/* The bill: its top, lit, and its dark underside */}
      <path d="M10 85Q11 92 20 92Q44 92 68 81L66 83Q44 96 18 96Q9 95 10 85Z" fill={PAL.navy} />
      <path d="M32 70Q17 72 10 85Q11 92 20 92Q44 92 68 81Q50 72 32 70Z" fill={PAL.blue} />
      <path d="M44 72.4Q57 75 68 81Q57 86 46 89Z" fill={PAL.blueShade} opacity=".7" />
      <path d="M16 84Q22 76 32 74" fill="none" stroke={PAL.blueLight} strokeWidth="1.4" />
      <Shine d="M38 56Q42 42 54 36" color={PAL.blueLight} width={3.4} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
