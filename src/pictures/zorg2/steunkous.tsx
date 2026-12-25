import { useId, type JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Hand, PAL, SKIN, Shade } from '../kit';

/** A lower leg from the side, knee at the top, the heel on the left, the toe on the right. */
const LEG = 'M42 -4H70C70 8 73 18 73.5 30C74 46 69 60 65.5 74C64.5 82 68 86 76 89C86 92 96 93 103 97Q108 100 105.5 104.5Q103 107 96 106.6C84 106 76 105 68 104.4Q62 107 54 106.6Q46 106 46.5 97C47 90 49.5 84 49 76C46 62 36 48 37 28C37.5 16 41 8 42 -4Z';
const BEIGE = '#e9cfa8';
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
          
        </g>
        {/* The ribbed top band */}
        <rect x="35" y={TOP - 2} width="40" height="9" rx="3" fill={PAL.card} />
        <path d={[41, 47, 53, 59, 65, 71].map((x) => `M${x} ${TOP}V${TOP + 5}`).join('')} stroke={PAL.cardShade} strokeWidth="1.6" />
        {/* The hands pulling it up */}
        <Hand pose="pinch" x={12} y={TOP - 4} rotate={90} scale={0.7} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={44} />
        <Hand pose="pinch" x={98} y={TOP - 4} rotate={-90} mirror scale={0.7} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={44} />
        <Arrow from={[100, 34]} to={[100, 10]} width={5} head={10} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
