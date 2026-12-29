import { type JSX } from 'react';
import { Ground, PAL, r1, type Pt } from '../kit';
import clips from '../mens/clips.json';
import { draai } from '../mens/hand';
import { Veegt } from '../mens/meet';
import { KoeKop, halsVoeren } from '../echt/dieren';

/*
 * The cow of the sector Dieren (4 December 2026), copied from "de koe" (./koe.tsx) so the farm
 * words read as a set: a black-and-white dairy cow, side view, head to the left.
 */


/** The feed in the alley: PAL.card pellets and mash, a heap with lighter and darker bits. */
const FEED = PAL.card;

/** A pusher from the point `p` in the low fist, at the angle `h`, down to the floor: a wooden handle, a rubber blade standing on the floor. */
export const schuif = (p: Pt, h: number, grond: number, op: number) => {
  const l = (grond - 2 - p[1]) / Math.sin((h * Math.PI) / 180);
  const kop: Pt = [p[0] + Math.cos((h * Math.PI) / 180) * l, grond - 2];
  const van = draai([-op, 0], h);
  return (
    <>
      <path d={`M${r1(p[0] + van[0])} ${r1(p[1] + van[1])}L${r1(kop[0])} ${r1(kop[1])}`} stroke={PAL.wood} strokeWidth="2.8" strokeLinecap="round" />
      <path d={`M${r1(kop[0])} ${r1(kop[1] - 11)}V${r1(kop[1] + 2)}`} stroke={PAL.slate} strokeWidth="5.4" strokeLinecap="butt" />
    </>
  );
};

export default {
  // "voeren": to feed the animals — Amina pushes the feed in the feed alley with a feed pusher
  // towards the feed fence; the cow of "de koe" puts its head through the fence and eats from it.
  // On the intro card she pushes the feed towards the cow.
  'w.voeren': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={54} ry={3.4} />
      {/* The cow's neck through the fence, from the right */}
      {halsVoeren()}
      {/* The feed fence: the top and bottom rails, the posts */}
      <path d="M78 36H112M78 86H112" stroke={PAL.yellowShade} strokeWidth="4" />
      <path d="M84 36V104M106 36V104" stroke={PAL.yellow} strokeWidth="4.4" />
      {/* The cow's head down to the feed */}
      <g transform="translate(46 27) rotate(-20 28 40)">
        <KoeKop />
      </g>
      {/* The feed heap in the alley */}
      <path d="M50 104Q54 92 64 90Q72 84 80 90Q88 92 92 104Z" fill={FEED} />
      <path d="M80 90Q88 92 92 104H82Q84 96 80 90Z" fill={PAL.cardShade} />
      <path d="M60 97l4 -1M70 92l4 1M74 99l4 -2M58 102l3 -1M84 99l2 2" stroke={PAL.cardDark} strokeWidth="2.6" />
      <path d="M66 99l3 1M78 94l3 -1" stroke={PAL.cardLight} strokeWidth="2.6" />
      {/* Amina with the feed pusher: a long handle, a rubber blade on the floor */}
      <g transform="translate(9 19) scale(.82)"><Veegt clip={clips.vegen} who="amina" x={4} y={62} ding={schuif} /></g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
