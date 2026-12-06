import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { DateLabel, Meat } from './parts';

export default {
  // "te gebruiken tot": use by (after this date, do not use it any more) — a pack of fresh meat (the
  // steak on its tray under film) with a big date label in alarm red, and an hourglass beside it whose
  // sand has nearly run out: after the date it may not be used.
  'w.tgt': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={52} ry={4} />
      {/* The pack: the tray, the meat, the film */}
      <path d="M6 66H82L77 100H11Z" fill={PAL.paperShade} />
      <path d="M6 66H82L80 73H8Z" fill={PAL.mist} />
      <Meat cx={44} cy={62} s={0.8} />
      <path d="M8 60Q44 48 80 60" fill="none" stroke={PAL.white} strokeWidth="2.2" opacity=".8" />
      <DateLabel x={34} y={70} w={44} h={28} />
      {/* The hourglass */}
      <rect x="84" y="24" width="30" height="6" rx="1.5" fill={PAL.wood} />
      <rect x="84" y="96" width="30" height="6" rx="1.5" fill={PAL.wood} />
      <path d="M88 30H110Q110 50 101 63Q110 76 110 96H88Q88 76 97 63Q88 50 88 30Z" fill={PAL.ice} opacity=".6" />
      <path d="M95 56H103L99 63Z" fill={PAL.card} />
      <path d="M99 63V88" stroke={PAL.card} strokeWidth="1.6" />
      <path d="M89 96Q90 82 99 80Q108 82 109 96Z" fill={PAL.card} />
      <path d="M87 30V96M111 30V96" stroke={PAL.woodShade} strokeWidth="2.6" />
      <Shine d="M92 36Q92 46 96 52" width={2.2} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
