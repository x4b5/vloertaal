import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Car, Clipboard } from './parts';

export default {
  // "de APK": the MOT — a red car on the test lane (each wheel on the two rollers of the brake tester in
  // the floor) and beside it the inspection list on a clipboard, every line ticked off. No text.
  'w.apk': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={52} cy={104} rx={48} ry={3.5} />
      {/* The test lane: the floor and the roller pits */}
      <rect x="6" y="98" width="84" height="6" rx="1.4" fill={PAL.steel} />
      <rect x="16" y="96" width="22" height="7" rx="1.4" fill={PAL.slateDark} />
      <rect x="54" y="96" width="22" height="7" rx="1.4" fill={PAL.slateDark} />
      <g fill={PAL.mist}>
        <circle cx="22" cy="98.4" r="3.4" />
        <circle cx="32" cy="98.4" r="3.4" />
        <circle cx="60" cy="98.4" r="3.4" />
        <circle cx="70" cy="98.4" r="3.4" />
      </g>
      <g transform="translate(46 88) scale(0.86)">
        <Car body={PAL.red} shade={PAL.redShade} />
      </g>
      <Clipboard x={74} y={22} w={36} h={50} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
