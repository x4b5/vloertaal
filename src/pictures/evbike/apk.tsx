import { hefpalen } from '../echt/slotronde';
import { autoOpBrug } from '../echt/vierde';
import type { JSX } from 'react';
import { Clipboard } from './parts';

export default {
  // "de APK": the MOT — a red car on the test lane (each wheel on the two rollers of the brake tester in
  // the floor) and beside it the inspection list on a clipboard, every line ticked off. No text.
  'w.apk': () => (
    <g>
      <g transform="translate(-6 17) scale(.86)">
        {hefpalen()}
        {autoOpBrug()}
      </g>
      <Clipboard x={82} y={6} w={34} h={48} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
