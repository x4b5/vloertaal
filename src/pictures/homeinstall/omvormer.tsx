import type { JSX } from 'react';
import { PAL, Shine } from '../kit';
import { AtticWall, Sun } from './parts';

export default {
  // "de omvormer": the inverter — on the boarded attic wall under a roof beam, a grey-white box with
  // cooling fins down its side, a small sun mark and a green status light on its front, and its cables
  // going in at the bottom through their glands.
  'w.omvormer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <AtticWall />
      {/* The cables in at the bottom */}
      <path d="M44 84V108M54 84V108M68 84V108" stroke={PAL.slate} strokeWidth="4" />
      <path d="M78 84V108" stroke={PAL.red} strokeWidth="4" />
      {/* The box: depth, body, the fins on its side */}
      <rect x="34" y="30" width="54" height="56" rx="3" fill={PAL.steel} transform="translate(2.6 3)" />
      <rect x="34" y="30" width="54" height="56" rx="3" fill={PAL.paper} />
      <rect x="80" y="30" width="8" height="56" rx="2" fill={PAL.paperShade} />
      <path d="M82 36V80M85 36V80" stroke={PAL.mist} strokeWidth="1.4" />
      {/* The glands under the box */}
      <g fill={PAL.slateDark}>
        <rect x="41" y="84" width="6" height="4" rx="1" />
        <rect x="51" y="84" width="6" height="4" rx="1" />
        <rect x="65" y="84" width="6" height="4" rx="1" />
        <rect x="75" y="84" width="6" height="4" rx="1" />
      </g>
      {/* The front: the sun mark and the status light */}
      <Sun cx={52} cy={50} r={7} />
      <rect x="44" y="66" width="28" height="8" rx="1.4" fill={PAL.slateDark} />
      <circle cx="49" cy="70" r="2.4" fill={PAL.lime} />
      <Shine d="M38 36V58" width={2.2} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
