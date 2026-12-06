import type { JSX } from 'react';
import { PAL, SKIN, Sparkle } from '../kit';
import { ChildHead } from '../child';

export default {
  // "de slaapkamer": the bedroom (the sleeping room of the day care) — inside the room at night: the moon and
  // two stars in the window, and in front a big white cot with a pillow and a blue blanket, a toddler
  // asleep in it.
  'w.slaapkamer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The room: the wall in the half-dark, the floor */}
      <rect x="6" y="8" width="108" height="100" rx="3" fill={PAL.navyLight} />
      <rect x="6" y="94" width="108" height="14" rx="2" fill={PAL.navy} />
      {/* The window with the moon and the stars */}
      <rect x="62" y="14" width="44" height="34" rx="2" fill={PAL.mist} />
      <rect x="65" y="17" width="38" height="28" rx="1" fill={PAL.navyShade} />
      <path d="M82 22A9 9 0 1 0 92 36A7 7 0 1 1 82 22Z" fill={PAL.yellow} />
      <Sparkle x={71} y={26} r={3.6} color={PAL.yellowLight} />
      <Sparkle x={97} y={38} r={2.6} color={PAL.yellowLight} />
      {/* The cot: the head end and the foot end with their bars, the frame */}
      <rect x="12" y="50" width="10" height="50" rx="2" fill={PAL.paper} />
      <rect x="98" y="58" width="10" height="42" rx="2" fill={PAL.paper} />
      <path d="M17 56V82M103 64V82" stroke={PAL.mist} strokeWidth="2" />
      <rect x="18" y="80" width="84" height="10" rx="2" fill={PAL.paper} />
      <rect x="18" y="87" width="84" height="3" fill={PAL.mist} />
      {/* The pillow, the sleeping head, the blanket */}
      <rect x="22" y="64" width="28" height="16" rx="5" fill={PAL.white} />
      <ChildHead x={42} y={72} s={0.36} rot={-80} age="toddler" skin={SKIN.jada} hair="curls" tone="dark" emotion="rest" />
      <path d="M44 80V72Q46 62 58 62Q80 60 98 66V80Z" fill={PAL.sky} />
      <path d="M44 80V72Q46 62 58 62H60V80Z" fill={PAL.ice} />
      {[66, 78, 90].map((x) => <circle key={x} cx={x} cy="71" r="2" fill={PAL.white} opacity=".7" />)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
