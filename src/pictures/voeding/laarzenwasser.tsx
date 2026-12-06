import type { JSX } from 'react';
import { Ground, Move, PAL, Shade, Shine } from '../kit';

/** A brush roller (x, y, w, h): blue bristles in rows, a darker side, along its length. */
const brush = (x: number, y: number, w: number, h: number, upright: boolean) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={Math.min(w, h) / 2} fill={PAL.blue} />
    {upright ? (
      <rect x={x + w * 0.6} y={y} width={w * 0.4} height={h} rx={w * 0.2} fill={PAL.blueShade} />
    ) : (
      <rect x={x} y={y + h * 0.6} width={w} height={h * 0.4} rx={h * 0.2} fill={PAL.blueShade} />
    )}
    <path
      d={upright
        ? Array.from({ length: Math.floor(h / 6) }, (_, i) => `M${x + 3} ${y + 4 + i * 6}H${x + w - 3}`).join('')
        : Array.from({ length: Math.floor(w / 6) }, (_, i) => `M${x + 4 + i * 6} ${y + 3}V${y + h - 3}`).join('')}
      stroke={PAL.blueLight}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </g>
);

export default {
  // "de laarzenwasser": the boot washer (brushes that clean your boots) — a steel trough with round blue
  // brush rollers (one under the boot, one upright on each side) and a rail to hold; a green rubber boot
  // is scrubbed between them, big water drops splashing up (round 8, 5 December 2026: the white boot
  // did not show on the white card).
  // On the intro card the boot moves along over the brushes: three rounds (back and forth, as you scrub).
  'w.laarzenwasser': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      {/* The rail */}
      <path d="M100 98V30Q100 22 92 22H70" fill="none" stroke={PAL.steel} strokeWidth="5" strokeLinecap="round" />
      {/* The trough */}
      <rect x="10" y="78" width="98" height="26" rx="5" fill={PAL.steel} />
      <rect x="10" y="78" width="98" height="6" rx="3" fill={PAL.mist} />
      {/* The back brush, upright behind the boot */}
      {brush(20, 34, 14, 50, true)}
      {/* The boot */}
      <Move kind="from" dx={-24}>
        <Shade color={PAL.greenShade} opacity={1} at={[84, 60, 10, 40]}>
          <path d="M44 22H74V68Q88 70 90 80V88H44Z" fill={PAL.green} />
        </Shade>
        <rect x="42" y="18" width="34" height="8" rx="2" fill={PAL.greenShade} />
        <rect x="44" y="84" width="46" height="6" rx="2" fill={PAL.slateDark} />
        <Shine d="M50 32V60" width={3} opacity={0.6} color={PAL.lime} />
      </Move>
      {/* The brush under the boot and the front brush */}
      {brush(30, 88, 66, 12, false)}
      {brush(96, 40, 14, 50, true)}
      {/* Water splashing */}
      <g fill={PAL.sky}>
        <path d="M18 40Q23 47 23 50A5 5 0 0 1 13 50Q13 47 18 40Z" />
        <path d="M10 58Q14 63 14 65.4A4 4 0 0 1 6 65.4Q6 63 10 58Z" />
        <path d="M110 30Q115 37 115 40A5 5 0 0 1 105 40Q105 37 110 30Z" />
        <path d="M112 54Q116 59 116 61.4A4 4 0 0 1 108 61.4Q108 59 112 54Z" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
