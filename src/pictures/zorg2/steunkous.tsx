import { useId, type JSX } from 'react';
import { Arrow, Hand, PAL, SKIN, Shade } from '../kit';

/** A lower leg from the side, knee at the top, the heel on the left, the toe on the right. */
const LEG = 'M40 4H72C72 22 74 40 72 40C74 50 72 62 66 78C66 86 72 88 82 90L100 94Q108 96 106 102Q104 106 96 106H56Q46 106 46 96L48 80C38 62 34 40 40 4Z';
const BEIGE = '#f0c48a';
/** Where the stocking's top band is now: it is being pulled up the calf. */
const TOP = 48;

export default {
  // "de steunkous": the support stocking — a bare lower leg from the side; a beige support stocking covers the
  // foot and the lower calf, with darker rings that show how tight it is; two hands hold its ribbed top band
  // and pull it up the leg (an arrow up).
  'w.steunkous': () => {
    const id = `steunkous-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
    const [skin, shade] = SKIN.jada;
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* The bare leg */}
        <Shade color={shade} opacity={1} at={[76, 40, 10, 50]}>
          <path d={LEG} fill={skin} />
        </Shade>
        {/* The stocking over the lower part */}
        <clipPath id={id}>
          <rect x="0" y={TOP} width="120" height="70" />
        </clipPath>
        <g clipPath={`url(#${id})`}>
          <Shade color={PAL.card} opacity={1} at={[84, 70, 16, 40]}>
            <path d={LEG} fill={BEIGE} />
          </Shade>
          <path d="M40 66Q54 70 68 66M44 80Q56 83 66 80" fill="none" stroke={PAL.cardShade} strokeWidth="2.4" />
          <path d="M48 88Q46 104 58 104H64Q54 100 54 88Z" fill={PAL.cardShade} />
          <path d="M96 94Q106 96 104 102Q102 104 96 104H92Q98 98 96 94Z" fill={PAL.cardShade} />
        </g>
        {/* The ribbed top band */}
        <rect x="35" y={TOP - 2} width="40" height="9" rx="3" fill={PAL.card} />
        <path d={[41, 47, 53, 59, 65, 71].map((x) => `M${x} ${TOP}V${TOP + 5}`).join('')} stroke={PAL.cardShade} strokeWidth="1.6" />
        {/* The hands pulling it up */}
        <Hand pose="pinch" x={21} y={TOP - 2} rotate={90} scale={0.46} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={16} />
        <Hand pose="pinch" x={89} y={TOP - 2} rotate={-90} mirror scale={0.46} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={16} />
        <Arrow from={[100, 40]} to={[100, 12]} width={5} head={10} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
