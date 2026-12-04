import type { JSX } from 'react';
import { CastHead } from '../../components/Characters';
import { BUST, PAL, SKIN, Shine } from '../kit';

/** A falling drop of water, its tip up, its round bottom at (x, y). */
const drop = (x: number, y: number, s: number) =>
  `M${x} ${y - 12 * s}C${x + 2.4 * s} ${y - 7.6 * s} ${x + 5 * s} ${y - 5 * s} ${x + 5 * s} ${y - 1.6 * s}A${5 * s} ${5 * s} 0 0 1 ${x - 5 * s} ${y - 1.6 * s}C${x - 5 * s} ${y - 5 * s} ${x - 2.4 * s} ${y - 7.6 * s} ${x} ${y - 12 * s}Z`;

export default {
  // "douchen": to shower (on a farm: before you go to the pigs) — Henk, shoulders up, his eyes shut,
  // under a shower head on its pipe; streams of water fall on his head, drops run off his shoulders.
  'w.douchen': () => {
    const [skin, shade] = SKIN.henk;
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* The pipe up the wall and its arm over the head */}
        <path d="M100 112V22Q100 16 94 16H66" fill="none" stroke={PAL.steel} strokeWidth="4.6" />
        <path d="M101.6 112V22" stroke={PAL.steelDark} strokeWidth="1.4" opacity=".6" />
        {/* Bare shoulders and Henk's head, his eyes shut */}
        <g transform="translate(56 122) scale(0.62) translate(-60 -134)">
          <path d={BUST} fill={skin} />
          <path d="M90.2 98.8Q107.1 102.9 109 116.5L110.5 134H92.4Z" fill={shade} />
          <CastHead who="henk" expr="pleased" squint />
        </g>
        {/* The shower head: a bell on the arm, its face with the holes */}
        <path d="M50 14H62L70 27H42Z" fill={PAL.steel} />
        <path d="M58 14H62L70 27H62Z" fill={PAL.steelDark} />
        <path d="M41 27H71L69.4 30.6H42.6Z" fill={PAL.slate} />
        <Shine d="M48 24L52 17" width={2} opacity={0.6} />
        {/* The streams of water, spreading a little as they fall */}
        <path d="M44 34L37 50M50 35L47 52M56 35L56 51M62 35L65 52M68 34L75 50" stroke={PAL.sky} strokeWidth="2.8" strokeDasharray="7 5" />
        {/* Drops running off the head and shoulders */}
        <path d={drop(30, 78, 0.8)} fill={PAL.sky} />
        <path d={drop(84, 74, 0.8)} fill={PAL.sky} />
        <path d={drop(22, 96, 0.7)} fill={PAL.sky} />
        <path d={drop(90, 94, 0.7)} fill={PAL.sky} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
