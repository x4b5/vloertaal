import { LeaveCalendar } from '../gedeeld';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "het zorgverlof": the care leave — the leave calendar, and Henk, ill (heavy eyes, the red lines of
  // a fever), and Amina beside him, her hand laid on his hot forehead:
  // you stay home to care for a sick family member.
  'w.zorgverlof': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <LeaveCalendar />
      <Bust who="henk" bare trui={[PAL.sky, PAL.skyShade]} look="l" x={42} y={138} scale={0.62} emotion="sick" bold />
      {/* A drop of sweat: he has a fever */}
      <g transform="translate(-74.500 10)">
        <path d="M90 76Q95 84 95 87.6A5 5 0 0 1 85 87.6Q85 84 90 76Z" fill={PAL.ice} />
        <path d="M90 76Q95 84 95 87.6A5 5 0 0 1 90 92.6Q93 88 90 76Z" fill={PAL.sky} opacity=".5" />
      </g>
      {/* Amina beside him, her hand on his forehead */}
      <Bust who="amina" x={93} y={122} scale={0.66} expr="thinking" gaze={[1, 1]} bold reach={[{ side: 'l', pose: 'side', x: 61, y: 84, rotate: -76, mirror: true, scale: 0.5, elbow: [65, 103] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
