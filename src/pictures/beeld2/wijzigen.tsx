import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL, Shade, Shine } from '../kit';

/** The padlock of "het wachtwoord" (group23), the bottom middle of its body at (x, y), `w` wide. */
function Padlock({ x, y, w = 26 }: { x: number; y: number; w?: number }) {
  const h = w * 0.82;
  return (
    <g>
      <path d={`M${x - w * 0.3} ${y - h}V${y - h - w * 0.28}A${w * 0.3} ${w * 0.3} 0 0 1 ${x + w * 0.3} ${y - h - w * 0.28}V${y - h}`} fill="none" stroke={PAL.steel} strokeWidth={w * 0.16} />
      <Shade color={PAL.yellowShade} opacity={1} at={[x + w * 0.6, y - h / 2, w * 0.3, h]}>
        <rect x={x - w / 2} y={y - h} width={w} height={h} rx={w * 0.12} fill={PAL.yellow} />
      </Shade>
      <circle cx={x} cy={y - h * 0.58} r={w * 0.1} fill={PAL.slateDark} />
      <rect x={x - w * 0.045} y={y - h * 0.58} width={w * 0.09} height={h * 0.3} rx={w * 0.04} fill={PAL.slateDark} />
    </g>
  );
}

export default {
  // "wijzigen": to change (your password) — the password field of "het wachtwoord" twice: the old one
  // above, grey and small with four dots; a sky-blue arrow comes down from it to the new one, white
  // and large, with more dots and the yellow padlock.
  'w.wijzigen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The old password: grey */}
      <rect x="14" y="20" width="62" height="22" rx="4" fill={PAL.mist} transform="translate(0 3)" />
      <rect x="14" y="20" width="62" height="22" rx="4" fill={PAL.paperShade} />
      {Array.from({ length: 4 }, (_, i) => <circle key={i} cx={27 + i * 11} cy={31} r={3.4} fill={PAL.line} />)}
      {/* The change */}
      <CurveArrow from={[82, 30]} to={[96, 58]} bend={-10} color={PAL.sky} width={6} head={11} />
      {/* The new password */}
      <rect x="12" y="66" width="96" height="34" rx="4" fill={PAL.mist} transform="translate(0 4)" />
      <rect x="12" y="66" width="96" height="34" rx="4" fill={PAL.white} />
      <rect x="15" y="69" width="90" height="28" rx="3" fill="#e3f5ff" />
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={46 + i * 10} cy={83} r={3.8} fill={PAL.slateDark} />)}
      <Padlock x={27} y={92} w={18} />
      <Shine d="M17 73Q18 70 22 70" opacity={0.5} width={2.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
