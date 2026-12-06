import type { JSX } from 'react';
import { Box, PAL } from '../kit';

export default {
  // "de retourbon": the returns slip (the paper in a returned parcel, with the reason) — a slip sticking
  // up out of an opened parcel: at its top the sky-blue arrow that turns back (the return), below it
  // rows with a tick box each, one box ticked: the reason it came back.
  'w.retourbon': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Box x={14} y={66} w={70} h={38} depth={20} open />
      <g transform="rotate(-6 60 50)">
        <rect x="34" y="12" width="52" height="66" rx="2" fill={PAL.paperShade} transform="translate(2 3)" />
        <rect x="34" y="12" width="52" height="66" rx="2" fill={PAL.white} />
        {/* The return arrow */}
        <path d="M50 30H68Q76 30 76 23Q76 17 68 17H52" fill="none" stroke={PAL.sky} strokeWidth="4.4" />
        <path d="M42 17L53 10V24Z" fill={PAL.sky} />
        {/* The reasons, one ticked */}
        {[42, 53, 64].map((ry, i) => (
          <g key={ry}>
            <rect x="41" y={ry - 4} width="8" height="8" rx="1" fill="none" stroke={PAL.slate} strokeWidth="1.8" />
            <path d={`M54 ${ry}H${[78, 74, 76][i]}`} stroke={PAL.line} strokeWidth="2.6" />
          </g>
        ))}
        <path d="M42 53L45 56L51 48" fill="none" stroke={PAL.blue} strokeWidth="2.8" />
      </g>
      {/* The box's front again, over the foot of the slip */}
      <rect x="14" y="66" width="70" height="38" rx="1" fill={PAL.card} />
      <path d="M16 67.6H82" stroke={PAL.cardLight} strokeWidth="1.6" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
