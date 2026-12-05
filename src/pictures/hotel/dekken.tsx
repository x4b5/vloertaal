import type { JSX } from 'react';
import { Arrow, Hand, PAL, SKIN, Shade, Shine } from '../kit';

export default {
  // "dekken": to lay the table — a table top with a fork laid on the left and a knife on the right; a
  // hand from the right puts a white plate down in the space between them (its shadow already on the
  // table, a short arrow down).
  'w.dekken': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The table: the top seen from above at a slant, its front edge */}
      <path d="M4 104L18 58H102L116 104Z" fill={PAL.wood} />
      <path d="M102 58L116 104H100Z" fill={PAL.woodShade} opacity=".5" />
      <path d="M4 104H116V110H4Z" fill={PAL.woodShade} />
      <path d="M22 62H98" stroke={PAL.cardLight} strokeWidth="1.6" />
      {/* Where the plate goes: its shadow on the table */}
      <ellipse cx="60" cy="88" rx="27" ry="9" fill="#000" opacity=".11" />
      {/* The fork (left) and the knife (right), already laid */}
      <g fill="none" stroke={PAL.steel}>
        <path d="M23 100L26.4 82" strokeWidth="4.6" />
        <path d="M24.6 74L23.2 82Q23 86 26.6 86.6Q30.4 87 30.6 83L31.8 74.6M27.8 74.4L27.2 84" strokeWidth="2.2" />
        <path d="M96 100L93.4 82" strokeWidth="4.6" />
        <path d="M93.4 84L91.4 72Q91.6 69 94 70Q97 74 96.8 84Z" fill={PAL.steel} strokeWidth="1.4" />
      </g>
      {/* The plate, coming down: its rim and well */}
      <ellipse cx="60" cy="49" rx="30" ry="10" fill={PAL.steel} />
      <Shade color={PAL.mist} opacity={1} at={[92, 44, 16, 14]}>
        <ellipse cx="60" cy="46.6" rx="30" ry="10" fill={PAL.paper} />
      </Shade>
      <ellipse cx="60" cy="46.6" rx="25" ry="8" fill="none" stroke={PAL.blueLight} strokeWidth="1.8" />
      <ellipse cx="60" cy="47" rx="17" ry="5.4" fill={PAL.paperShade} />
      <Shine d="M36 44Q40 40 48 39" width={2.6} opacity={0.9} />
      <Arrow from={[60, 62]} to={[60, 78]} color={PAL.sky} width={5} head={8} />
      {/* The hand holding the plate's right rim between thumb and fingers (5 December 2026, pose "pinch") */}
      <Hand pose="pinch" x={115.6} y={54.2} rotate={-90} scale={0.8} skin={SKIN.henk} sleeve={[PAL.slate, PAL.slateDark]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
