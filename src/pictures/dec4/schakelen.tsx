import type { JSX } from 'react';
import { CurveArrow, PAL, Shine } from '../kit';

/** The gear knob with the shift pattern on it, on its stick from the boot (60, 80). */
const lever = (x: number, y: number) => (
  <>
    <path d={`M60 80L${x} ${y}`} stroke={PAL.steel} strokeWidth="6" />
    <circle cx={x} cy={y - 3} r="13" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke" />
  </>
);

export default {
  // "snel schakelen" (literally: to change gear fast): to adapt quickly — the gear lever of a car or
  // a truck on its console: the black knob with the shift pattern, the rubber boot; a faint lever
  // where it just was and a quick arrow from there to here.
  'w.schakelen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The console, its top and its front */}
      <path d="M12 104L20 84H100L108 104Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke" />
      <path d="M12 104L14 99H106L108 104Z" fill={PAL.slateDark} />
      {/* Where the lever just was: faint */}
      <g opacity=".22">{lever(36, 36)}</g>
      {/* The lever now */}
      {lever(80, 36)}
      {/* The shift pattern on the knob: three slots and the bar across */}
      <path d="M74 28V38M80 28V38M86 28V38M74 33H86" stroke={PAL.line} strokeWidth="1.8" />
      <Shine d="M70.6 26Q73 21.4 78 20.6" color={PAL.white} width={2.4} opacity={0.5} />
      {/* The rubber boot round the foot of the lever, with its folds */}
      <path d="M42 90Q44 78 54 74H66Q76 78 78 90Z" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="2" paintOrder="stroke" />
      <path d="M48 82H72M51 77.6H69" stroke={PAL.slate} strokeWidth="1.6" />
      {/* Quick, from there to here */}
      <CurveArrow from={[38, 14]} to={[70, 11]} bend={8} color={PAL.sky} width={5} head={9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
