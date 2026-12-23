import { useId, type JSX } from 'react';
import { Ground, PAL, Shade } from '../kit';
import { Figure } from '../bust';

/*
 * The cow of the sector Dieren (4 December 2026), copied from "de koe" (./koe.tsx) so the farm
 * words read as a set: a black-and-white dairy cow, side view, head to the left.
 */

/** The white of the cow and its shade side; the black patches and their lighter rim for the dark card. */
const COW = { white: PAL.paper, shade: PAL.paperShade, far: PAL.mist, patch: PAL.ink, rim: PAL.steelDark, pink: PAL.redLight, pinkShade: '#d99a90' };

const HEAD = 'M28 25Q35.4 25 36.4 32.4L35.4 42Q33.4 50 26.4 56L21.4 61Q16.4 64.4 12 61.4Q8.6 58.6 10.2 53.4L15.8 40Q20.6 27.6 28 25Z';

/** The cow's head (in the cow's own units: the poll at (28, 25), the muzzle at (12, 58)), its ear and eye;
 *  a black patch over the poll behind the eye, so the white head does not carry its outline alone. */
function CowHead({ patch = COW.patch, rim = COW.rim, eye = 2.5 }: { patch?: string; rim?: string; eye?: number }) {
  const id = `cowhead-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <clipPath id={id}><path d={HEAD} /></clipPath>
      </defs>
      {/* The head, its cheek and jaw in shade, a patch over the poll behind the eye with its rim */}
      <Shade color={PAL.steel} opacity={0.3} at={[40, 56, 13, 13]}>
        <path d={HEAD} fill={COW.white} />
      </Shade>
      <path d="M24 20Q28 30 33 34Q37 40 35 48L42 46V20Z" fill={patch} clipPath={`url(#${id})`} />
      {/* The muzzle, nostril and mouth */}
      <path d="M11.6 49Q17.6 47 22.6 52.6Q24 58.6 21.4 61Q16.4 64.4 12 61.4Q8.6 58.6 10.2 53.4Z" fill={COW.pink} />
      <path d="M12.6 53Q14.6 51.6 16.2 53.6" fill="none" stroke={COW.pinkShade} strokeWidth="1.8" />
      <path d="M13.4 59.6Q16.6 60.8 19.8 58.8" fill="none" stroke={COW.pinkShade} strokeWidth="1.4" />
      {/* The ear sticks out sideways behind the eye */}
      <path d="M33 31Q41 24.4 50 27Q46.6 35 36 36.4Z" fill={patch} stroke={rim} strokeWidth="2.6" paintOrder="stroke" />
      <path d="M37 32.4Q42 29 46.6 29.4" fill="none" stroke={rim} strokeWidth="1.4" />
      {/* A big, friendly eye with a glint, and a lid line */}
      <circle cx="27" cy="36.6" r={eye} fill={PAL.ink} />
      <circle cx={27 - eye * 0.34} cy={36.6 - eye * 0.34} r={eye * 0.36} fill={PAL.white} />
      <path d={`M${27 - eye - 0.8} ${36.6 - eye * 0.6}Q27 ${36.6 - eye - 2.2} ${27 + eye + 0.6} ${36.6 - eye * 0.8}`} fill="none" stroke={COW.shade} strokeWidth="1.3" />
    </g>
  );
}


/** The feed in the alley: PAL.card pellets and mash, a heap with lighter and darker bits. */
const FEED = PAL.card;

export default {
  // "voeren": to feed the animals — Amina pushes the feed in the feed alley with a feed pusher
  // towards the feed fence; the cow of "de koe" puts its head through the fence and eats from it.
  'w.voeren': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={54} ry={3.4} />
      {/* The cow's neck through the fence, from the right */}
      <Shade color={PAL.steel} opacity={0.3} at={[100, 90, 30, 12]}>
        <path d="M74 66Q92 46 122 42V86Q100 86 80 84Z" fill={COW.white} />
      </Shade>
      <path d="M96 46Q98 58 108 60Q118 58 122 52V42Q106 42 96 46Z" fill={COW.patch} stroke={COW.rim} strokeWidth="2.6" paintOrder="stroke" />
      {/* The feed fence: the top and bottom rails, the posts */}
      <path d="M78 36H112M78 86H112" stroke={PAL.yellowShade} strokeWidth="4" />
      <path d="M84 36V104M106 36V104" stroke={PAL.yellow} strokeWidth="4.4" />
      {/* The cow's head down to the feed */}
      <g transform="translate(46 27) rotate(-20 28 40)">
        <CowHead />
      </g>
      {/* The feed heap in the alley */}
      <path d="M50 104Q54 92 64 90Q72 84 80 90Q88 92 92 104Z" fill={FEED} />
      <path d="M80 90Q88 92 92 104H82Q84 96 80 90Z" fill={PAL.cardShade} />
      <path d="M60 97l4 -1M70 92l4 1M74 99l4 -2M58 102l3 -1M84 99l2 2" stroke={PAL.cardDark} strokeWidth="2.6" />
      <path d="M66 99l3 1M78 94l3 -1" stroke={PAL.cardLight} strokeWidth="2.6" />
      {/* Amina with the feed pusher: a long handle, a rubber blade on the floor */}
      <Figure who="amina" x={20} y={104} s={0.86} step={1} expr="pleased" near={[[10, -59], [18.4, -55.6]]} far={[[16, -58], [22.6, -45.6]]}>
        <path d="M14 -66L40 -4" stroke={PAL.wood} strokeWidth="3.4" />
        <path d="M40 -15V0" stroke={PAL.slate} strokeWidth="6" strokeLinecap="butt" />
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
