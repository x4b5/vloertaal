import type { JSX } from 'react';
import { Motion, PAL, Shine } from '../kit';

export default {
  // "knipperen": a light flashing — the amber warning lamp on top of a machine, lit, with flash lines
  // all round it. The machine is only its top: a grey housing with a small control panel. Still, no
  // blinking (the owner's rule: nothing in a picture flashes).
  'w.knipperen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The top of the machine: the housing, its shade side and the control panel */}
      <rect x="12" y="78" width="96" height="30" rx="1.6" fill={PAL.steel} />
      <rect x="88" y="78" width="20" height="30" rx="1.6" fill={PAL.steelDark} />
      <rect x="12" y="78" width="96" height="4" rx="1.2" fill={PAL.mist} />
      <rect x="20" y="88" width="22" height="12" rx="1.2" fill={PAL.slate} />
      <rect x="23" y="91" width="10" height="6" rx="1" fill={PAL.ice} opacity=".8" />
      <circle cx="74" cy="94" r="4.4" fill={PAL.ok} />
      <circle cx="86" cy="94" r="4.4" fill={PAL.red} />
      {/* The lamp: its black foot and the amber dome, lit inside */}
      <path d="M42 78L45 68H75L78 78Z" fill={PAL.slate} />
      <path d="M68 68H75L78 78H70Z" fill={PAL.slateDark} />
      <path d="M46 68V46Q46 30 60 30Q74 30 74 46V68Z" fill={PAL.orange} />
      <path d="M66 31.6Q74 35 74 46V68H66Z" fill={PAL.orangeShade} />
      <rect x="53" y="40" width="14" height="24" rx="2" fill={PAL.yellowLight} />
      <rect x="56.6" y="43" width="6.8" height="18" rx="1.4" fill={PAL.yellowShine} />
      <path d="M46 56H74" stroke={PAL.orangeShade} strokeWidth="1.4" />
      <Shine d="M49.6 60V46Q49.6 38 54 35" color={PAL.yellowShine} width={2.6} opacity={0.8} />
      {/* The flash lines */}
      <Motion x={60} y={48} dir={180} spread={64} n={3} len={11} gap={20} color={PAL.yellow} width={4.2} />
      <Motion x={60} y={48} dir={0} spread={64} n={3} len={11} gap={20} color={PAL.yellow} width={4.2} />
      <Motion x={60} y={46} dir={-90} spread={0} n={1} len={10} gap={20} color={PAL.yellow} width={4.2} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
