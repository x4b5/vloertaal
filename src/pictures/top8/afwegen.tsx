import type { JSX } from 'react';
import { Ground, Hand, PAL, r1, Shade, Shine, SKIN } from '../kit';
import { Film, Langs } from '../film';
import { zacht } from '../gang';

const MS = 3800;
/** How much of the powder is in the bucket: the hand on the scale goes along. */
const gewogen = (t: number) => zacht(t, 0.26, 0.96);

export default {
  // "afwegen": to weigh out (to weigh exactly as much as the recipe says) — a blue bucket on a low floor
  // scale with a round dial on a post; a hand with a steel scoop pours white powder into the bucket, and
  // the dial's needle stands on the green mark (no numbers). On the intro card the scoop tips to pour
  // and the needle swings up to the mark (three rounds: scoop after scoop).
  'w.afwegen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={105} rx={46} ry={4} />
      {/* The floor scale: its plate and the post with the dial */}
      <path d="M22 98L28 92H100L94 98Z" fill={PAL.mist} />
      <rect x="22" y="98" width="72" height="6" rx="1.6" fill={PAL.steel} />
      <path d="M94 98L100 92V98L94 104Z" fill={PAL.slate} />
      <rect x="93" y="44" width="6" height="50" rx="2" fill={PAL.slate} />
      <Shade color={PAL.slateDark} opacity={1} at={[112, 38, 7, 18]}>
        <circle cx="96" cy="38" r="14" fill={PAL.slate} />
      </Shade>
      <circle cx="96" cy="38" r="10.6" fill={PAL.white} />
      <path d="M96 38L92.4 28.4A10.2 10.2 0 0 1 99.6 28.4Z" fill={PAL.green} />
      <Film ms={MS} draw={(t) => <path d="M96 38L96 29" stroke={PAL.red} strokeWidth="2.6" transform={`rotate(${r1(-80 * (1 - gewogen(t)))} 96 38)`} />} />
      <circle cx="96" cy="38" r="2.2" fill={PAL.ink} />
      {/* The bucket, the powder heaped in it */}
      <ellipse cx="56" cy="60" rx="16" ry="4.4" fill={PAL.paperShade} />
      <Film ms={MS} draw={(t) => <path d={`M44 60Q48 ${r1(60 - 8 * gewogen(t))} 56 ${r1(60 - 8 * gewogen(t))}Q64 ${r1(60 - 8 * gewogen(t))} 68 60Z`} fill={PAL.white} />} />
      <Shade color={PAL.blueShade} opacity={1} at={[78, 78, 8, 22]}>
        <path d="M38 60H74L70 94Q70 96 67 96H45Q42 96 42 94Z" fill={PAL.blue} />
      </Shade>
      <rect x="36" y="58" width="40" height="5" rx="2.5" fill={PAL.blueLight} />
      <Shine d="M44 68V86" width={2.8} opacity={0.5} />
      {/* The powder falling from the scoop into the bucket */}
      <Film ms={MS} draw={(t) => {
        const v = t >= 1 ? 1 : t < 0.26 ? 0 : 0.75 + 0.25 * Math.sin(t * 60);
        return <g opacity={v ? 1 : 0}><path d="M49 52V60" stroke={PAL.paperShade} strokeWidth={r1(7 * v)} /><path d="M49 52V60" stroke={PAL.white} strokeWidth={r1(3.4 * v)} /></g>;
      }} />
      {/* The hand and scoop, tipped to pour */}
      <Langs ms={MS} at={[26, 38]} weg={[[0, 0, -3, -30], [0.24, 0, 0, -2], [0.4, 0, 0, 1], [0.55, 0, 0, -3], [0.7, 0, 0, 2], [0.85, 0, 0, -2]]}>
        <g transform="rotate(22 26 38)">
          <path d="M10 37H38" stroke={PAL.slate} strokeWidth="5" />
          <path d="M34 30L52 33Q55 40 51 45L36 45Z" fill={PAL.steel} />
          <path d="M36 45L51 45Q53 43 53 40L38 38Z" fill={PAL.mist} />
          {/* The fist round the handle, the arm from below (the grip pose of 5 December 2026) */}
          <Hand pose="grip" x={20} y={49} scale={0.85} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={100} />
        </g>
      </Langs>
    </g>
  ),
} as Record<string, () => JSX.Element>;
