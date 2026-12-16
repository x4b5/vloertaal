import type { JSX } from 'react';
import { Bubble, Calendar, PAL, QuestionMark } from '../kit';
import { Bust } from '../bust';

export default {
  // "vrij vragen": to ask for a day off — Bram asks Henk (the conversation of "vragen"); in his bubble
  // the green calendar of "het verlof" with one day marked, and a question mark: may I have this day off?
  'w.vrijvragen': () => (
    <g>
      <Bust who="henk" x={85.6} y={124} scale={0.54} flip bold />
      <Bust who="bram" x={34.4} y={124} scale={0.54} bold talk />
      <Bubble x={6} y={4} w={74} h={50} tail="left">
        <g transform="translate(13 14) scale(0.48)">
          <Calendar x={0} y={0} mark={5} header={PAL.green} headerShade={PAL.greenShade} />
        </g>
        <QuestionMark x={64} y={30} size={34} color={PAL.sky} />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
