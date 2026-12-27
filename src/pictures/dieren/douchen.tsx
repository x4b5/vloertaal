import { doucheboog, douchestralen } from '../echt/figspul4';
import type { JSX } from 'react';
import { Kop } from '../leven/kop';
import { BUST, PAL, SKIN, Move } from '../kit';

/** A falling drop of water, its tip up, its round bottom at (x, y). */
const drop = (x: number, y: number, s: number) =>
  `M${x} ${y - 12 * s}C${x + 2.4 * s} ${y - 7.6 * s} ${x + 5 * s} ${y - 5 * s} ${x + 5 * s} ${y - 1.6 * s}A${5 * s} ${5 * s} 0 0 1 ${x - 5 * s} ${y - 1.6 * s}C${x - 5 * s} ${y - 5 * s} ${x - 2.4 * s} ${y - 7.6 * s} ${x} ${y - 12 * s}Z`;

export default {
  // "douchen": to shower (on a farm: before you go to the pigs) — Henk, shoulders up, his eyes shut,
  // under a shower head on its pipe; streams of water fall on his head, drops run off his shoulders.
  // On the intro card the water falls.
  'w.douchen': () => {
    const [skin, shade] = SKIN.bram;
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* The pipe up the wall and its arm over the head */}
        {doucheboog()}
        {/* Bare shoulders and Bram's head, his eyes shut */}
        <g transform="translate(56 122) scale(0.62) translate(-60 -134)">
          <path d={BUST} fill={skin} />
          <path d="M90.2 98.8Q107.1 102.9 109 116.5L110.5 134H92.4Z" fill={shade} />
          <Kop who="bram" bare expr="pleased" emotion="rest" />
        </g>
        {/* The streams of water, spreading a little as they fall */}
        <Move kind="rise" dy={-12}>{douchestralen()}</Move>
        {/* Drops running off the head and shoulders */}
        <path d={drop(30, 78, 0.8)} fill={PAL.sky} />
        <path d={drop(84, 74, 0.8)} fill={PAL.sky} />
        <path d={drop(22, 96, 0.7)} fill={PAL.sky} />
        <path d={drop(90, 94, 0.7)} fill={PAL.sky} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
