import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';
import { Figure } from '../bust';

export default {
  // "de technische dienst": the maintenance department (round 8, 5 December 2026) — Bram, the
  // technician, has opened the side panel of a grey machine: the panel hangs open on its hinges, the
  // cogs and wires inside show, and he reaches in with a screwdriver; his red toolbox stands open at
  // his feet. Before, Amina and Bram stiff beside a door: it read as "team".
  'w.technischedienst': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={56} ry={4} />
      {/* The machine and its open inside */}
      <Shade color={PAL.slateDark} opacity={1} at={[64, 64, 10, 80]}>
        <rect x="14" y="22" width="52" height="82" rx="2" fill={PAL.slate} stroke={PAL.steel} strokeWidth="1.6" paintOrder="stroke" />
      </Shade>
      <rect x="22" y="34" width="36" height="44" rx="1.6" fill={PAL.slateDark} />
      <circle cx="34" cy="48" r="7" fill={PAL.steel} stroke={PAL.mist} strokeWidth="2" strokeDasharray="3 2" />
      <circle cx="46" cy="60" r="5" fill={PAL.steel} stroke={PAL.mist} strokeWidth="2" strokeDasharray="3 2" />
      <path d="M26 70Q36 64 40 72T56 68" fill="none" stroke={PAL.red} strokeWidth="2.4" />
      <path d="M26 74Q38 70 44 76T56 74" fill="none" stroke={PAL.yellow} strokeWidth="2.4" />
      <circle cx="58" cy="28" r="3" fill={PAL.orange} />
      {/* The panel, hanging open on the left */}
      <path d="M22 34L6 40V84L22 78Z" fill={PAL.steel} stroke={PAL.mist} strokeWidth="1.6" paintOrder="stroke" />
      <circle cx="10" cy="44" r="1.6" fill={PAL.slateDark} />
      <circle cx="10" cy="78" r="1.6" fill={PAL.slateDark} />
      {/* Bram reaching in with the screwdriver */}
      <Figure who="bram" x={84} y={104} s={0.92} step={0.3} left expr="thinking" near={[[16, -66], [28, -64]]}>
        <g transform="translate(28 -64) rotate(180)">
          <rect x="-2" y="-3" width="12" height="6" rx="1.4" fill={PAL.red} />
          <path d="M10 0H22" stroke={PAL.steel} strokeWidth="2.4" />
        </g>
      </Figure>
      {/* The red toolbox, open, at his feet */}
      <path d="M96 88V84Q96 81 99 81H107Q110 81 110 84V88" fill="none" stroke={PAL.slate} strokeWidth="2.6" />
      <rect x="90" y="88" width="26" height="16" rx="2" fill={PAL.red} />
      <rect x="110" y="88" width="6" height="16" rx="1.6" fill={PAL.redShade} />
      <rect x="90" y="88" width="26" height="4" rx="1.4" fill={PAL.redShade} />
      <Shine d="M93 97H102" width={2.2} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
