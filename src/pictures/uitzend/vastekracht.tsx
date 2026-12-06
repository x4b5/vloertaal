import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';
import { Bust } from '../bust';

export default {
  // "de vaste kracht": the permanent worker (a worker employed by the hirer itself) — Jada with the
  // company's green badge on her chest; beside her a contract with a closed padlock on it (it is fixed,
  // permanent); small behind her, the company's green factory.
  'w.vastekracht': () => (
    <g strokeLinejoin="round">
      {/* The factory, small */}
      <rect x="28" y="12" width="5" height="12" rx="1" fill={PAL.slate} />
      <path d="M8 46V26L18 20V26L28 20V26L40 20V46Z" fill={PAL.green} />
      <rect x="30" y="32" width="6" height="6" rx="1" fill={PAL.ice} />
      <Bust who="jada" x={42} y={120} scale={0.7} expr="pleased" bold />
      {/* The badge on her chest */}
      <rect x="43" y="96" width="14" height="18" rx="2" fill={PAL.white} />
      <rect x="43" y="96" width="14" height="5" rx="2" fill={PAL.green} />
      <rect x="46" y="103" width="5" height="6" rx="1" fill={PAL.mist} />
      {/* The contract */}
      <rect x="76" y="30" width="34" height="46" rx="3" fill={PAL.mist} transform="translate(1.6 2.6)" />
      <Shade color={PAL.paperShade} opacity={1} at={[112, 50, 6, 36]}>
        <rect x="76" y="30" width="34" height="46" rx="3" fill={PAL.paper} />
      </Shade>
      <path d="M81 38H100M81 45H104M81 52H96" stroke={PAL.line} strokeWidth="2.2" strokeLinecap="round" />
      {/* The padlock, closed */}
      <path d="M90 74V67A8 8 0 0 1 106 67V74" fill="none" stroke={PAL.steel} strokeWidth="4" />
      <rect x="85" y="72" width="26" height="20" rx="3" fill={PAL.yellowShade} />
      <rect x="85" y="72" width="26" height="17" rx="3" fill={PAL.yellow} />
      <circle cx="98" cy="79" r="2.6" fill={PAL.ink} />
      <rect x="97" y="80" width="2" height="5" rx="1" fill={PAL.ink} />
      <Shine d="M88 76V84" width={2} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
