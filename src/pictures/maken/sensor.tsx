import type { JSX } from 'react';
import { Box, Ground, Move, PAL, Shine } from '../kit';

/** A conveyor belt across the card, its top at y 78: the dark band, its light top, the rollers, the legs. */
const belt = (
  <g>
    <rect x="4" y="78" width="112" height="10" rx="2" fill={PAL.slateDark} />
    <rect x="4" y="78" width="112" height="3" rx="1.4" fill={PAL.steel} />
    {[12, 36, 60, 84, 108].map((x) => <circle key={x} cx={x} cy={84.5} r="2" fill={PAL.mist} />)}
    <rect x="14" y="88" width="5" height="16" fill={PAL.steelDark} />
    <rect x="100" y="88" width="5" height="16" fill={PAL.steelDark} />
  </g>
);

export default {
  // "de sensor": the sensor (round 8, 5 December 2026) — at the side of a conveyor belt a small yellow
  // sensor head on a steel post looks across the belt with its dark lens; waves go out from it to the
  // cardboard box riding past, and its green light is on: it sees the box. Before, a big threaded
  // barrel with a beam of light: it read as a lamp.
  // On the intro card the box rides in along the belt, then the waves and the green light show.
  'w.sensor': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={54} ry={4} />
      {belt}
      <Move kind="from" dx={-30}>
        <Box x={22} y={48} w={34} h={30} depth={10} />
      </Move>
      {/* The post and the sensor head */}
      <rect x="96" y="40" width="6" height="64" rx="1" fill={PAL.steel} />
      <rect x="80" y="38" width="26" height="20" rx="2" fill={PAL.yellow} />
      <rect x="98" y="38" width="8" height="20" rx="2" fill={PAL.yellowShade} />
      <rect x="76" y="42" width="6" height="12" rx="1.6" fill={PAL.slateDark} />
      <Shine d="M84 42H94" color={PAL.yellowShine} width={2.4} opacity={0.9} />
      <Move kind="show">
        <circle cx="92" cy="34" r="3.4" fill={PAL.leaf} stroke={PAL.greenShade} strokeWidth="1.4" />
        <g fill="none" stroke={PAL.sky} strokeWidth="3.4">
          <path d="M70 42A10 10 0 0 0 70 54" />
          <path d="M64 37A17 17 0 0 0 64 59" />
        </g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
