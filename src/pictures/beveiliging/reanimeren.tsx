import type { JSX } from 'react';
import { CastHead } from '../../components/Characters';
import { Ground, Hand, Motion, Move, PAL, SKIN, Shade, limb } from '../kit';
import { Lying } from '../liggend';

export default {
  // "reanimeren": to do CPR (to press on the chest to save a life) — Henk lies on his back on the floor
  // (seen from the side, eyes closed); Bram kneels behind him, leans over him and presses with straight
  // arms and both hands, one on the other, in the middle of his chest; short lines show the push.
  // On the intro card Bram's upper body pushes down onto the chest: three rounds (the pressing is done
  // over and over).
  'w.reanimeren': () => {
    return (
      <g strokeLinejoin="round">
        <Ground cx={62} cy={104} rx={52} ry={4} />
        {/* Bram kneels behind him: his knees on the floor on both sides, his body leaning over */}
        <path d={limb([50, 78], [42, 97], 14, 11)} fill={PAL.navy} />
        <path d={limb([70, 78], [78, 97], 14, 11)} fill={PAL.navyShade} />
        <Move kind="fast" dy={-20}>
          <Shade color={PAL.orangeShade} opacity={1} at={[82, 60, 9, 30]}>
            <path d="M52 37.6L45.6 39.6Q42.6 40.6 43 44L47 82H73L77 44Q77.4 40.6 74.4 39.6L68 37.6Z" fill={PAL.orange} />
          </Shade>
          <path d="M54 37.8L60 52L66 37.8Z" fill={PAL.blue} />
          <path d="M50.4 38.6L52 82M69.6 38.6L68 82" stroke={PAL.silver} strokeWidth="3" />
        </Move>
        {/* Henk on his back, eyes closed */}
        <Lying who="henk" clothes={[PAL.purple, PAL.purpleShade, PAL.purple, PAL.purpleShade, PAL.navyLight, PAL.navy]} head={<CastHead who="henk" emotion="rest" gaze={[0, 0]} />} />
        <Move kind="fast" dy={-20}>
          <g transform="translate(60 39) scale(.42) translate(-60 -96)">
            <CastHead who="bram" expr="neutral" gaze={[0, 1]} bold collar />
          </g>
          {/* His arms straight down from both shoulders, the two flat hands on the chest, one on the other */}
          <path d={limb([46.6, 44.6], [55, 74], 9.4, 7.4)} fill={PAL.blue} />
          <path d={limb([73.4, 44.6], [65, 72], 9.4, 7.4)} fill={PAL.blueShade} />
          <Hand pose="side" x={51} y={78.4} rotate={90} scale={0.4} skin={SKIN.bram} />
          <Hand pose="side" x={69} y={75.4} rotate={-90} scale={0.4} skin={SKIN.bram} mirror />
        </Move>
        <Motion x={62} y={80} dir={200} spread={30} n={2} len={7} gap={17} color={PAL.line} width={3} />
        <Motion x={62} y={80} dir={-20} spread={30} n={2} len={7} gap={17} color={PAL.line} width={3} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
