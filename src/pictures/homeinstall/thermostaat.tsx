import type { JSX } from 'react';
import { PAL, r1 } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

const dot = (deg: number, r: number): [number, number] => [r1(60 + Math.cos((deg * Math.PI) / 180) * r), r1(60 + Math.sin((deg * Math.PI) / 180) * r)];

export default {
  // "de thermostaat": the thermostat — a white room thermostat: a square base and on it a big
  // round turning ring round a dark display with an orange flame. Round the ring, marks from blue (cold,
  // left) to red (warm, right). No digits.
  'w.thermostaat': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The base */}
      <rect x="22" y="22" width="76" height="76" rx="6" fill={PAL.steel} transform="translate(2.6 3)" />
      <rect x="22" y="22" width="76" height="76" rx="6" fill={PAL.white} />
      {/* The marks: blue on the cold side, red on the warm side */}
      {[150, 172, 194, 216, 238, 260].map((a, i) => {
        const [x, y] = dot(a, 32);
        return <circle key={a} cx={x} cy={y} r="2.4" fill={i < 3 ? PAL.sky : PAL.skyShade} />;
      })}
      {[280, 302, 324, 346, 368, 390].map((a, i) => {
        const [x, y] = dot(a, 32);
        return <circle key={a} cx={x} cy={y} r="2.4" fill={i < 3 ? PAL.orange : PAL.red} />;
      })}
      {/* The ring and the display */}
      <circle cx="60" cy="61.6" r="25" fill={PAL.steelDark} />
      <circle cx="60" cy="60" r="25" fill={PAL.silver} />
      {/* The mark on the ring goes from the cold side to the warm one, and the flame grows */}
      <Film ms={3400} draw={(t) => {
        const u = zacht(t, 0.14, 0.86);
        const a = 172 + 152 * u;
        const s = 0.45 + 0.55 * u;
        return (
          <>
            <path d={`M${dot(a, 19.500).join(' ')}L${dot(a, 23.500).join(' ')}`} stroke={PAL.red} strokeWidth="3.4" />
            <circle cx="60" cy="60" r="18" fill={PAL.slateDark} />
            <g transform={`translate(60 71) scale(${s.toFixed(3)}) translate(-60 -71)`}>
      <path d="M60 46Q72 58 68 66Q65 71 60 71Q53 71 52 66Q50 58 57 52Q57 58 60 60Q62 54 60 46Z" fill={PAL.orange} />
      <path d="M60 71Q56 71 56 67Q57 63 60 61Q63 64 63 67Q63 71 60 71Z" fill={PAL.yellow} />
            </g>
          </>
        );
      }} />
      <path d="M40 50Q44 40 54 36" fill="none" stroke={PAL.white} strokeWidth="3" opacity=".8" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
