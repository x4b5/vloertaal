import { scanpistool } from '../echt/zevende';
import type { JSX } from 'react';
import { Box, Hand, PAL, r1, SKIN } from '../kit';
import { Film, Langs } from '../film';
import { recht } from '../gang';

export default {
  // "scannen": to scan — a hand holds a pistol-grip scanner up to a cardboard box; its red beam lies as
  // a line across the barcode on the box's label, and a small blue tick next to the label says it
  // worked (blue since the drawing review, 20 December 2026: a green tick reads as "your answer is
  // right" in the app). On the intro card the scanner comes up to the box, then the beam and the tick appear (two
  // rounds: one item after the other).
  'w.scannen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The box with its barcode label */}
      <Box x={50} y={44} w={54} h={50} depth={10} tape={false} />
      <rect x="56" y="54" width="42" height="26" rx="2.4" fill={PAL.white} />
      <path d="M61 59V75M64.5 59V75M69 59V75M72 59V75M77 59V75M81 59V75M84 59V75M89 59V75M93 59V75" stroke={PAL.ink} strokeWidth="2.2" />
      {/* He aims, the red line looks for the code, and then it is read */}
      <Film ms={3200} draw={(t) => {
        const y = r1(67 + (t < 0.72 ? 7 * Math.sin(recht(t, 0.34, 0.72) * Math.PI * 2) : 0));
        return (
          <>
            {t > 0.32 && <><path d={`M34 82L56 ${y - 3}V${y + 5}Z`} fill={PAL.red} opacity=".25" /><path d={`M56 ${y}H98`} stroke={PAL.red} strokeWidth="2.8" /></>}
            {t > 0.74 && <>
        <circle cx="100" cy="40" r="9" fill={PAL.blueShade} />
        <circle cx="100" cy="38.6" r="9" fill={PAL.blue} />
        <path d="M95.6 38.6L98.8 41.8L104.6 35.6" fill="none" stroke={PAL.white} strokeWidth="2.8" /></>}
          </>
        );
      }} />
      {/* The hand with the scanner */}
      <Langs ms={3200} at={[24, 90]} weg={[[0, -20, 18, 14], [0.3, 0, 0, 0], [0.44, 0, 0, 1.5], [0.62, 0, 0, -1.5], [0.72, 0, 0, 0]]}>
        <g transform="rotate(-22 34 82)">
          {scanpistool()}
          {/* The fingers round the pistol grip, the grip showing above and below (the kit's "grip",
              5 December 2026) */}
          <Hand pose="grip" x={15} y={99} rotate={86} scale={0.62} skin={SKIN.henk} sleeve={[PAL.navy, PAL.navyShade]} arm={50} />
        </g>
      </Langs>
    </g>
  ),
} as Record<string, () => JSX.Element>;
