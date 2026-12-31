import { Film } from '../film';
import { januari, februari, maart, april, mei, juni, juli, augustus, september, oktober, november, december, landAvond, landOchtend, lantaarn } from '../echt/maanden';
import type { JSX } from 'react';
import { NumberLabel } from '../group35';
import { PAL } from '../kit';
import { Clock } from '../kitMeer';
import { House } from './parts';

/** A clock with the piece of the hour that counts coloured on its dial (from the top, clockwise, in quarters). */
function Dial({ hour, minute, from, quarters }: { hour: number; minute: number; from: number; quarters: 1 | 2 }) {
  const at = (q: number) => {
    const a = (q / 4) * Math.PI * 2 - Math.PI / 2;
    return `${Math.round(60 + Math.cos(a) * 33)} ${Math.round(60 + Math.sin(a) * 33)}`;
  };
  return (
    <Clock cx={60} cy={60} r={48} hour={hour} minute={minute} rim={PAL.blue} rimShade={PAL.blueShade}
      face={<path d={`M60 60L${at(from)}A33 33 0 0 1 ${at(from + quarters)}Z`} fill={PAL.yellowLight} />} />
  );
}

/**
 * A month (memory picture): a calendar leaf with what that month looks like in the Netherlands, and
 * under it the twelve months as a row of blocks with this one red.
 */
export default {
  // "de klok": the clock — a round wooden wall clock with a pendulum.
  'w.klok': () => (
    <g strokeLinejoin="round">
      <path d="M44 74H76V104Q60 112 44 104Z" fill={PAL.woodShade} />
      <rect x="48" y="76" width="24" height="26" fill={PAL.ice} />
      {/* The pendulum swings to and fro, each swing a little smaller, and hangs still */}
      <Film ms={4400} draw={(t) => (
        <g transform={`rotate(${(t >= 1 ? 0 : 15 * Math.sin(t * 8 * Math.PI) * (1 - t * 0.5)).toFixed(1)} 60 74)`}>
          <path d="M60 76V92" stroke={PAL.yellowDark} strokeWidth="2.6" /><circle cx="60" cy="94" r="6" fill={PAL.yellow} />
        </g>
      )} />
      <Clock cx={60} cy={46} r={36} hour={10} minute={10} rim={PAL.wood} rimShade={PAL.woodShade} />
    </g>
  ),
  // "kwart over acht" and "kwart voor negen": the quarter after or before the hour is yellow.
  'w.kwartover': () => <Dial hour={8} minute={15} from={0} quarters={1} />,
  'w.kwartvoor': () => <Dial hour={8} minute={45} from={3} quarters={1} />,
  // "half acht": 7:30, the half hour that is still to go to eight is yellow.
  'w.halfacht': () => <Dial hour={7} minute={30} from={2} quarters={2} />,

  // "de ochtend": the morning — the sun comes up behind the houses in a pink sky, a bird sings.
  'w.ochtend': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {landOchtend()}
      <House x={32} y={96} w={34} />
      <House x={88} y={96} w={34} wall={PAL.paper} wallShade={PAL.paperShade} door={PAL.red} />
    </g>
  ),

  // "de avond": the evening — a dark blue sky with the moon, the windows and the street lamp lit.
  'w.avond': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {landAvond()}
      <House x={40} y={96} w={56} lit wall={PAL.clayShade} wallShade="#8f4329" door={PAL.greenShade} />
      {lantaarn()}
    </g>
  ),

  // The months: snowman, skate, first crocuses, tulips, a tree in blossom, the high sun; the beach,
  // the sunflower, falling leaves, the pumpkin, rain, the Christmas tree.
  'w.januari': () => januari(),
  'w.februari': () => februari(),
  'w.maart': () => maart(),
  'w.april': () => april(),
  'w.mei': () => mei(),
  'w.juni': () => juni(),
  'w.juli': () => juli(),
  'w.augustus': () => augustus(),
  'w.september': () => september(),
  'w.oktober': () => oktober(),
  'w.november': () => november(),
  'w.december': () => december(),

  // The big numbers, on the same yellow label as the numbers up to twenty.
  'w.veertig': () => <NumberLabel digits="40" />,
  'w.vijftig': () => <NumberLabel digits="50" />,
  'w.zestig': () => <NumberLabel digits="60" />,
  'w.negentig': () => <NumberLabel digits="90" />,
  'w.honderd': () => <NumberLabel digits="100" />,
  'w.duizend': () => <NumberLabel digits="1000" />,
} as Record<string, () => JSX.Element>;
