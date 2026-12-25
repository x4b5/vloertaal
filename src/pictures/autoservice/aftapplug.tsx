import { carter, olieDruppel, plug } from '../echt/werkdingen';
import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "de aftapplug": the drain plug — the steel oil pan under the car, seen from the side: its drain hole is
  // open and the old oil runs out into a black catch tray on the floor; the plug itself, just screwed out,
  // is held up beside it between finger and thumb (the hex head, the copper ring, the thread).
  'w.aftapplug': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {carter()}
      <Move kind="drop" dy={-24}>
        {olieDruppel()}
      </Move>
      {plug()}
      <Hand pose="pinch" x={88} y={106} rotate={0} scale={0.9} skin={SKIN.amina} sleeve={[PAL.blue, PAL.blueShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
