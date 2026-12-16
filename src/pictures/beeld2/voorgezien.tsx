import type { JSX } from 'react';
import { Hand, PAL, SKIN, Shade } from '../kit';

/** A five-pointed star centred on (cx, cy), outer radius r (as on the sheet of "het beoordelingsgesprek"). */
function star(cx: number, cy: number, r: number) {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const k = i % 2 ? r * 0.46 : r;
    p.push(`${(cx + Math.cos(a) * k).toFixed(1)} ${(cy + Math.sin(a) * k).toFixed(1)}`);
  }
  return `M${p.join('L')}Z`;
}

/** A round badge with an open eye: "seen" (not a tick: seen is not the same as agreed). */
function EyeBadge({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const k = r / 16;
  return (
    <g>
      <circle cx={cx} cy={cy + r * 0.12} r={r} fill={PAL.skyShade} />
      <circle cx={cx} cy={cy} r={r} fill={PAL.sky} />
      <g transform={`translate(${cx} ${cy}) scale(${k})`}>
        <path d="M-12.5 0Q0 -12 12.5 0Q0 12 -12.5 0Z" fill={PAL.white} stroke={PAL.white} strokeWidth="1.5" />
        <circle cx="0" cy="0" r="5.6" fill={PAL.navy} />
        <circle cx="0" cy="0" r="2.6" fill={PAL.ink} />
        <circle cx="-1.8" cy="-1.9" r="1.3" fill={PAL.white} />
      </g>
    </g>
  );
}

export default {
  // "voor gezien tekenen": to sign "as seen" — the sheet of "het beoordelingsgesprek" (the stars of the
  // score, lines), a hand with a pen signs it at the bottom, and at its corner a round badge with an
  // open eye: I have seen it. No tick or thumbs up: signing "as seen" does not mean you agree.
  'w.voorgezien': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-4 52 56)">
        <rect x="16" y="14" width="68" height="84" rx="3" fill={PAL.mist} />
        <Shade color={PAL.paperShade} opacity={1} at={[90, 56, 12, 86]}>
          <rect x="16" y="10" width="68" height="84" rx="3" fill={PAL.paper} />
        </Shade>
        <path d={star(31, 26, 9)} fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="1.6" />
        <path d={star(50, 26, 9)} fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="1.6" />
        <path d={star(69, 26, 9)} fill={PAL.mist} stroke={PAL.mist} strokeWidth="1.6" />
        <path d="M25 45H74M25 54H64" stroke={PAL.line} strokeWidth="3" />
        {/* The line to sign on and the signature */}
        <path d="M24 82H76" stroke={PAL.steel} strokeWidth="2.2" />
        <path d="M26 79C29 67 34 64 34 71S30 82 37 77 43 68 46 74 49 80 53 75 57 71 60 76" fill="none" stroke={PAL.navy} strokeWidth="3.2" />
      </g>
      {/* The pen, its tip at the end of the signature (as in "invullen") */}
      <g transform="translate(61 74) rotate(38.8)">
        <path d="M0 0L9 -4V4Z" fill={PAL.mist} />
        <path d="M0 0L3 -1.4V1.4Z" fill={PAL.ink} />
        <rect x="9" y="-4.2" width="44" height="8.4" rx="2" fill={PAL.blue} />
        <rect x="9" y="0.8" width="44" height="3.4" rx="1.4" fill={PAL.blueShade} />
        <rect x="50" y="-4.6" width="9" height="9.2" rx="2.4" fill={PAL.slate} />
      </g>
      {/* The pen between thumb and index finger (pose "pinch"), the arm in from the right */}
      <Hand pose="pinch" x={109.2} y={84.3} rotate={-78} scale={0.9} skin={SKIN.jada} sleeve={['#f0bb22', PAL.yellowShade]} arm={30} mirror />
      <EyeBadge cx={93} cy={23} r={16} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
