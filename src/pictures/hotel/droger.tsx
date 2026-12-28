import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine, r1 } from '../kit';
import { Film } from '../film';

export default {
  // "de droger": the tumble dryer — a white dryer with a grey top panel and dial, a round door with a
  // dark window: inside the perforated drum with fluffy dry towels, lit warm; under the door the lint
  // filter flap with its grid. Orange heat waves rise from the top. Not "de wasmachine" (steel, water).
  'w.droger': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={44} ry={4} />
      {/* The heat rising from it */}
      <Film ms={4000} draw={(t) => (
        <g fill="none" stroke={PAL.orange} strokeWidth="3.4" transform={`translate(0 ${r1(-3 * Math.sin(t * Math.PI * 6))})`}>
        <path d="M42 26Q38 21 42 16Q46 11 42 6" />
        <path d="M60 26Q56 21 60 16Q64 11 60 6" />
        <path d="M78 26Q74 21 78 16Q82 11 78 6" />
        </g>
      )} />
      {/* The cabinet: white, with a grey edge so it reads on a light card */}
      <rect x="18" y="32" width="84" height="72" rx="2" fill={PAL.paperShade} transform="translate(2 0)" />
      <Shade color={PAL.paperShade} opacity={1} at={[110, 70, 14, 50]}>
        <rect x="18" y="32" width="84" height="72" rx="2" fill={PAL.paper} />
      </Shade>
      <rect x="18" y="98" width="86" height="6" rx="1" fill={PAL.steel} />
      {/* The top panel with the dial */}
      <rect x="18" y="32" width="86" height="14" rx="2" fill={PAL.steel} />
      <circle cx="90" cy="39" r="4.6" fill={PAL.slate} />
      <rect x="26" y="36" width="22" height="6" rx="1" fill={PAL.slateDark} />
      <path d="M29 39H36" stroke={PAL.orangeLight} strokeWidth="2" />
      <Shine d="M23 52V92" width={3} opacity={0.9} />
      {/* The door: ring and window, the warm-lit drum behind it */}
      <circle cx="60" cy="69" r="21" fill={PAL.steelDark} />
      <circle cx="60" cy="68" r="21" fill={PAL.steel} />
      <circle cx="60" cy="68" r="16" fill={PAL.slateDark} />
      <defs>
        <clipPath id="dr-glass"><circle cx="60" cy="68" r="16" /></clipPath>
      </defs>
      <g clipPath="url(#dr-glass)">
        <circle cx="60" cy="68" r="16" fill={PAL.yellowLight} />
        <circle cx="66" cy="72" r="16" fill={PAL.orangeLight} opacity=".45" />
        <Film ms={4000} draw={(t) => (
          <g transform={`rotate(${r1(720 * t)} 60 68)`}>
            {/* The drum's holes */}
            <g fill={PAL.yellowDark} opacity=".6">
              {[[52, 58], [60, 56], [68, 58], [50, 66], [70, 66]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.4" />)}
            </g>
            {/* Fluffy dry towels */}
            <path d="M44 84Q44 70 54 72Q58 64 66 70Q76 68 76 84Z" fill={PAL.paper} />
            <path d="M56 76Q64 70 70 74" fill="none" stroke={PAL.mist} strokeWidth="1.6" />
            <path d="M62 84Q66 76 76 78V84Z" fill={PAL.sky} />
          </g>
        )} />
      </g>
      <path d="M48 60Q51 55 56 54" fill="none" stroke={PAL.white} strokeWidth="2.6" opacity=".55" />
      {/* The lint filter flap under the door */}
      <rect x="44" y="91" width="32" height="6" rx="1" fill={PAL.mist} />
      <path d="M50 92.6V95.4M56 92.6V95.4M62 92.6V95.4M68 92.6V95.4" stroke={PAL.steel} strokeWidth="1.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
