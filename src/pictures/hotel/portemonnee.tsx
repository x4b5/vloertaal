import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

export default {
  // "de portemonnee": the wallet — a brown leather wallet, its top a little open: a blue bank card and a
  // green banknote stick out of it; a strap with a brass press stud on the front.
  'w.portemonnee': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The back half of the wallet, seen inside the opening */}
      <path d="M16 46Q16 42 20 42H100Q104 42 104 46V60H16Z" fill={PAL.brown} />
      {/* The banknote and the card sticking out */}
      <g transform="rotate(5 70 40)">
        <rect x="46" y="22" width="50" height="34" rx="1" fill={PAL.lime} />
        <rect x="46" y="22" width="50" height="34" rx="1" fill="none" stroke={PAL.leafShade} strokeWidth="1.6" />
        <circle cx="71" cy="36" r="7" fill="none" stroke={PAL.leafShade} strokeWidth="1.6" />
        <path d="M52 28H60M84 46H90" stroke={PAL.leafShade} strokeWidth="1.6" />
      </g>
      <g transform="rotate(-8 38 42)">
        <rect x="20" y="28" width="38" height="26" rx="2" fill={PAL.blue} />
        <rect x="20" y="32" width="38" height="5" fill={PAL.navy} />
        <rect x="25" y="41" width="8" height="6" rx="1" fill={PAL.brass} />
      </g>
      {/* The front half */}
      <path d="M14 56Q14 52 18 52H102Q106 52 106 56V96Q106 100 102 100H18Q14 100 14 96Z" fill={PAL.cardShade} transform="translate(0 3)" />
      <Shade color={PAL.brown} opacity={0.45} at={[112, 92, 30, 20]}>
        <path d="M14 56Q14 52 18 52H102Q106 52 106 56V96Q106 100 102 100H18Q14 100 14 96Z" fill={PAL.cardDark} />
      </Shade>
      <path d="M18 57H102" stroke={PAL.card} strokeWidth="1.8" opacity=".8" />
      {/* The strap with the press stud */}
      <path d="M78 52H106V80H86Q78 80 78 72Z" fill={PAL.brown} />
      <circle cx="88" cy="66" r="4" fill={PAL.brass} />
      <circle cx="87" cy="65" r="1.4" fill={PAL.yellowShine} />
      <Shine d="M20 64V90" width={2.6} color={PAL.card} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
