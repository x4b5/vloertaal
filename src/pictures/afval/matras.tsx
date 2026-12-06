import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "de matras": the mattress — a thick mattress lying flat on a low wooden bed base, seen from the front
  // and a little above: the quilted top with its button tufts, the deep front band with its piped edges
  // and a carrying strap, and its shaded side. Lying, and thick: not a sheet of glass standing up.
  'w.matras': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={50} ry={4.5} />
      {/* The low bed base: the frame and two legs */}
      <path d="M10 82H96L110 70V80L96 92H10Z" fill={PAL.wood} />
      <path d="M96 82L110 70V80L96 92Z" fill={PAL.woodShade} />
      <rect x="13" y="91" width="6" height="11" rx="1" fill={PAL.woodShade} />
      <rect x="88" y="91" width="6" height="11" rx="1" fill={PAL.woodShade} />
      {/* The mattress: its side, its front band, its top */}
      <path d="M98 56L112 38V64L98 82Z" fill={PAL.blueLight} />
      <rect x="8" y="56" width="90" height="26" rx="3" fill="#cfe9f7" />
      <path d="M11 61H95M11 77H95" stroke={PAL.blueLight} strokeWidth="1.8" />
      <rect x="46" y="64" width="16" height="6" rx="1.5" fill={PAL.blueLight} />
      <path d="M10 56Q10 40 26 38H112L98 56Z" fill="#eef8fd" />
      <path d="M8 56H98L112 38" fill="none" stroke={PAL.ice} strokeWidth="2.4" />
      {/* The quilting: two seams and the button tufts */}
      <path d="M40 40L32 54M72 40L64 54" stroke={PAL.ice} strokeWidth="1.8" />
      <g fill={PAL.blueLight}>
        <circle cx="26" cy="47" r="2" />
        <circle cx="54" cy="47" r="2" />
        <circle cx="86" cy="47" r="2" />
      </g>
      <Shine d="M16 52Q18 44 28 42" width={3} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
