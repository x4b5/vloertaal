import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN, Sparkle } from '../kit';

export default {
  // "naspoelen": to rinse (to wash off with clean water) — a hand holds a white plate tilted under the
  // stream of the rinse nozzle: where the water runs the plate is clean and shines, at its lower edge the
  // white foam runs off and falls away in bubbles.
  // On the intro card the foam bubbles fall from the plate's edge (three rounds: work you do again and again).
  'w.naspoelen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The rinse nozzle and its hose */}
      <path d="M30 6Q48 6 52 18" fill="none" stroke={PAL.steel} strokeWidth="6" />
      <path d="M46 16H62L60 26H48Z" fill={PAL.slate} />
      {/* The plate, tilted: its underside edge, its face, the clean shining part */}
      <ellipse cx="64" cy="70" rx="36" ry="15" fill={PAL.steel} transform="rotate(10 64 70) translate(0 4)" />
      <ellipse cx="64" cy="70" rx="36" ry="15" fill={PAL.white} transform="rotate(10 64 70)" />
      <ellipse cx="64" cy="70" rx="33" ry="13" fill="none" stroke={PAL.blueLight} strokeWidth="2.4" transform="rotate(10 64 70)" />
      <ellipse cx="64" cy="70" rx="22" ry="8.4" fill={PAL.paper} transform="rotate(10 64 70)" />
      {/* The stream of clean water */}
      <path d="M48 26H60L67 66Q55 72 43 64Z" fill={PAL.ice} />
      <path d="M50 30L47 60M54 30V62M58 30L62 60" stroke={PAL.sky} strokeWidth="2.2" strokeDasharray="6 5" />
      <Sparkle x={38} y={70} r={6} color={PAL.sky} />
      {/* The foam running off at the lower edge */}
      {[[88, 78, 6], [98, 80, 5], [80, 81, 4.4]].map(([x, y, r]) => (
        <g key={`${x}${y}`}>
          <circle cx={x + 0.8} cy={y + 2} r={r} fill={PAL.paperShade} />
          <circle cx={x} cy={y} r={r} fill={PAL.white} />
        </g>
      ))}
      <path d="M64 64Q76 68 84 74" fill="none" stroke={PAL.sky} strokeWidth="2.4" />
      {/* The bubbles falling away */}
      <Move kind="from" dy={-14}>
        {[[98, 96, 4], [90, 102, 3], [104, 104, 2.6]].map(([x, y, r]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={PAL.white} stroke={PAL.mist} strokeWidth="1.4" />
        ))}
      </Move>
      {/* The hand holding the plate's rim */}
      <Hand pose="pinch" x={10} y={62.8} rotate={80} scale={0.5} skin={SKIN.amina} sleeve={[PAL.white, PAL.paperShade]} arm={18} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
