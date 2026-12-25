import { KalenderBlad } from '../kitMeer';
import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';

/** The week strip of "de week" (group27): the left edge, width and step of the 7 day cells (x 14–106). */
const X0 = 14;
const CW = 11.6;
const STEP = 13.4;
const cellX = (i: number) => X0 + i * STEP;
const midX = (i: number) => cellX(i) + CW / 2;

/** The calendar sheet of group27: white paper with a depth edge, a red top band and two rings. */
const Sheet = ({ y, h }: { y: number; h: number }) => <KalenderBlad x={8} y={y} w={104} h={h} kop={12} cols={0} />;

/** A small crate of strawberries (the fruit box of "het stukloon", as a tiny sign), its front bottom middle at (cx, y). */
function MiniCrate({ cx, y }: { cx: number; y: number }) {
  return (
    <g>
      {[-2.8, 0, 2.8].map((dx) => <circle key={dx} cx={cx + dx} cy={y - 8.6} r="2" fill={PAL.red} />)}
      <rect x={cx - 4.6} y={y - 8} width="9.2" height="8" rx="1" fill={PAL.card} />
      <rect x={cx - 1.8} y={y - 6} width="3.6" height="1.8" rx=".6" fill={PAL.cardDark} />
    </g>
  );
}

const TOP = 42;
const H = 46;
const REST = 6;

export default {
  // "de rustdag": the rest day (the day in the week without work) — the week strip of "de week":
  // six days each hold a crate of strawberries (picking days); the one rest day is a night-blue
  // day with the moon, and Jada asleep in a bed in it: that day you rest. Not the sun of "vrij" or "het
  // weekend", not the alarm clock of "de rusttijd". A memory picture ('hook').
  'w.rustdag': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Sheet y={24} h={76} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) =>
        i === REST ? null : (
          <g key={i}>
            <rect x={cellX(i)} y={TOP} width={CW} height={H} rx="2.5" fill={PAL.mist} />
            <MiniCrate cx={midX(i)} y={TOP + H - 5} />
          </g>
        ),
      )}
      {/* The rest day, a little wider: the night, the moon, the bed */}
      <g>
        <rect x={cellX(REST) - 2.4} y={TOP - 3} width={CW + 4.8} height={H + 6} rx="2.5" fill={PAL.navyShade} />
        <rect x={cellX(REST) - 2.4} y={TOP - 3} width={CW + 4.8} height={H + 3} rx="2.5" fill={PAL.navy} />
        <path d={`M${midX(REST) + 1} ${TOP + 3}A7 7 0 1 0 ${midX(REST) + 4.6} ${TOP + 15.4}A5.4 5.4 0 1 1 ${midX(REST) + 1} ${TOP + 3}Z`} fill={PAL.yellow} />
        {/* The bed, side on: the headboard on the left, a sleeping head on the pillow, the blanket, the foot */}
        <path d={`M${midX(REST) - 6.6} ${TOP + 27}V${TOP + 40.6}M${midX(REST) + 6.6} ${TOP + 33}V${TOP + 40.6}`} stroke={PAL.wood} strokeWidth="2.2" />
        <rect x={midX(REST) - 6.6} y={TOP + 35} width="13.2" height="3.2" rx="1" fill={PAL.wood} />
        <rect x={midX(REST) - 5.4} y={TOP + 31.4} width="4.6" height="4" rx="1.4" fill={PAL.white} />
        <circle cx={midX(REST) - 2.6} cy={TOP + 30.6} r="2.4" fill={SKIN.jada[0]} />
        <path d={`M${midX(REST) - 0.8} ${TOP + 30.4}H${midX(REST) + 5}Q${midX(REST) + 6.2} ${TOP + 30.4} ${midX(REST) + 6.2} ${TOP + 31.6}V${TOP + 35.4}H${midX(REST) - 0.8}Z`} fill={PAL.blueLight} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
