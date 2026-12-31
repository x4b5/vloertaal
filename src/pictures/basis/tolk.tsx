import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "de tolk": the interpreter — Amina in the middle, talking; above her on the left a blue bubble with wavy
  // writing, on the right an orange bubble with blocky writing of another language, and an arrow over her head carries
  // the words from one to the other through her.
  'w.tolk': () => (
    <g>
      <Bust who="amina" x={60} y={122} scale={0.74} talk />
      <g transform="translate(0 1) scale(0.85)">
        <Bubble x={6} y={14} w={44} h={30} tail="right">
          <path d="M14 25Q17 21 20 25T26 25T32 25T38 25M14 33Q17 29 20 33T26 33T32 33" stroke={PAL.sky} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </Bubble>
      </g>
      <g transform="translate(18 1) scale(0.85)">
        <Bubble x={70} y={14} w={44} h={30} fill="#fff3d6" depth={PAL.yellowLight} naar={[65.2, 89.6, 81.3]} zak={34.5}>
          <path d="M78 22H86M82 22V30M78 30H86M90 22V30H98M98 22V30M90 26H98M78 36H84V40M80 36V40M88 36H98" stroke={PAL.orangeShade} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </Bubble>
      </g>
      <Arrow from={[48, 25]} to={[73, 25]} color={PAL.sky} width={5} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
