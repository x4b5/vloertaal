import { deurblad, deurgat } from '../echt/vakdingen';
import type { JSX } from 'react';
import { ExclaimMark } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "openstaan": to be open (a door or window that should be closed) — a door in its grey frame stands
  // open: the dark room shows behind it and the wooden door leaf is swung towards us on its hinges at the
  // left; a yellow warning triangle with an exclamation mark hangs beside it: it should be closed.
  // Once: the door swings open.
  'w.openstaan': () => (
    <g strokeLinejoin="round">
      {deurgat()}
      {/* The open door leaf */}
      <Move kind="grow" grow={2.6} once>
        {deurblad()}
      </Move>
      {/* The warning */}
      <path d="M98 30L114 58H82Z" fill={PAL.yellowShade} stroke={PAL.yellowShade} strokeWidth="6" strokeLinejoin="round" transform="translate(0 3)" />
      <path d="M98 30L114 58H82Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="6" strokeLinejoin="round" />
      <ExclaimMark x={98} y={47} size={19} color={PAL.ink} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
