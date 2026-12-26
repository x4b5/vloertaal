import { papierenTasAchter, papierenTasVoor } from '../echt/bijmensen';
import type { JSX } from 'react';
import { PAL, Ground } from '../kit';
import { Figure } from '../bust';

export default {
  // "de personeelsaankoop": the staff purchase (what you buy in your own shop) — Jada in her work shirt
  // with the shop's name badge on her chest (a blue staff badge with lines), next to her own orange
  // shopping bag with a long receipt and a green tick (paid). The badge says: she works here, and she
  // buys here. A person and her bag: it stays still.
  'w.personeelsaankoop': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={111} rx={40} ry={3.600} />
      {/* The bag with the receipt hangs by its handles from her hand */}
      <g transform="translate(70.6 60.3) scale(.56) translate(-85 -48)">
        {papierenTasAchter()}
        <rect x="92" y="38" width="14" height="36" rx="1.4" fill={PAL.white} stroke={PAL.line} strokeWidth=".8" transform="rotate(8 98 60)" />
        <path d="M95 44H103M95 50H103M95 56H100" stroke={PAL.steelDark} strokeWidth="2" transform="rotate(8 98 60)" />
        {papierenTasVoor()}
      </g>
      <Figure who="jada" x={50} y={110} s={1.08} step={0.12} near={[[12.8, -57.4], [18.5, -45.5]]}>
        {/* The staff badge on her chest */}
        <rect x="-5" y="-58.500" width="8.500" height="6" rx="1" fill={PAL.white} stroke={PAL.line} strokeWidth=".5" />
        <circle cx="-2.700" cy="-55.500" r="1.300" fill={PAL.blue} />
        <path d="M-.5 -56.500H2.500M-.5 -54.500H1.700" stroke={PAL.steelDark} strokeWidth=".8" />
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
