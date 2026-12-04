import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** A tractor wheel: the tyre with its lugs, a yellow rim, the hub. */
function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const lugs = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    return `M${(cx + Math.cos(a) * (r - 1.6)).toFixed(1)} ${(cy + Math.sin(a) * (r - 1.6)).toFixed(1)}L${(cx + Math.cos(a) * (r + 1.2)).toFixed(1)} ${(cy + Math.sin(a) * (r + 1.2)).toFixed(1)}`;
  }).join('');
  return (
    <g>
      <path d={lugs} stroke={PAL.tyre} strokeWidth={r > 15 ? 5 : 3.6} strokeLinecap="butt" />
      <circle cx={cx} cy={cy} r={r} fill={PAL.tyre} stroke={PAL.steelDark} strokeWidth="1.4" />
      <circle cx={cx} cy={cy} r={r * 0.52} fill={PAL.yellow} />
      <circle cx={cx} cy={cy} r={r * 0.52} fill={PAL.yellowShade} opacity=".5" clipPath="none" />
      <circle cx={cx - r * 0.06} cy={cy - r * 0.06} r={r * 0.44} fill={PAL.yellow} />
      <circle cx={cx} cy={cy} r={r * 0.17} fill={PAL.yellowDark} />
    </g>
  );
}

export default {
  // "de trekker": the tractor — a green farm tractor, side view, front to the left: the big rear
  // wheel under the cab and the small front wheel, both with lugs and yellow rims, the long engine
  // hood with its grille, the exhaust pipe, the cab with its windows and roof.
  'w.trekker': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      {/* The cab: posts and roof, glass */}
      <path d="M60 64V28H98L102 64Z" fill={PAL.ice} opacity=".9" />
      <path d="M60 64V28M98 28L102 64M80 28V64" stroke={PAL.slate} strokeWidth="3" />
      <path d="M56 28Q56 22 62 22H100Q106 22 106 28Z" fill={PAL.green} />
      <path d="M96 22H100Q106 22 106 28H96Z" fill={PAL.greenShade} />
      <Shine d="M66 34L72 44" width={2.6} opacity={0.8} />
      {/* The exhaust pipe */}
      <path d="M44 56V30" stroke={PAL.slate} strokeWidth="4" />
      <path d="M44 32V26" stroke={PAL.slateDark} strokeWidth="4" />
      {/* Body: the hood out to the front, the seat box and the fender */}
      <path d="M14 60Q14 56 18 56H62V82H18Q14 82 14 78Z" fill={PAL.green} />
      <path d="M58 60H106V74H58Z" fill={PAL.green} />
      <path d="M58 70H106V74H58Z" fill={PAL.greenShade} />
      <path d="M14 76H62V82H18Q14 82 14 78Z" fill={PAL.greenShade} />
      <path d="M14 58H20V80H14Z" fill={PAL.slateDark} />
      <path d="M16 62H19M16 67H19M16 72H19" stroke={PAL.steel} strokeWidth="1.4" />
      <path d="M26 62H54" stroke={PAL.greenShade} strokeWidth="1.6" />
      <Shine d="M24 59H52" width={2.4} opacity={0.6} />
      {/* The rear fender over the big wheel */}
      <path d="M60 78Q60 54 82 54Q104 54 104 78" fill="none" stroke={PAL.greenShade} strokeWidth="6" strokeLinecap="butt" />
      <Wheel cx={82} cy={80} r={22} />
      <Wheel cx={30} cy={91} r={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
