import type { JSX } from 'react';
import { Bubble, Calendar, PAL, QuestionMark } from '../kit';
import { Bust } from '../bust';

export default {
  // "vrij vragen": to ask for a day off — Bram asks Henk (the conversation of "vragen"); in his bubble
  // the green calendar of "het verlof" with one day marked, and a question mark: may I have this day off?
  'w.vrijvragen': () => (
    <g>
      <Bust who="henk" x={93.28} y={127.6} scale={0.7} flip bold />
      <Bust who="bram" x={26.72} y={127.6} scale={0.7} bold talk />
      <g transform="translate(4 0.4) scale(0.8)">
        <Bubble x={6} y={4} w={74} h={50} tail="left">
          <g transform="translate(13 14) scale(0.48)">
            <Calendar x={0} y={0} mark={5} header={PAL.green} headerShade={PAL.greenShade} />
          </g>
          <QuestionMark x={64} y={30} size={34} color={PAL.sky} />
        </Bubble>
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
