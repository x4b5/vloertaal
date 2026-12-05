import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

/** The middle of the rivet, and the plates (cut through): top of the upper plate, the seam, the bottom. */
const CX = 60;
const TOP = 52;
const SEAM = 66;
const BOT = 80;

export default {
  // "de klinknagel": the rivet — big, cut through the middle: two plates lie on each other (a blue one
  // on a navy one, their cut faces towards us), and the rivet holds them together: a round domed head
  // on top, the shank through the hole in both plates, and below them the shank squashed flat into a
  // second, wider head. The plates' cut faces are lighter than their tops, so it reads as a section.
  'w.klinknagel': () => (
    <g strokeLinejoin="round">
      {/* The plates: the top of the upper plate seen a little from above, then the two cut faces */}
      <path d={`M10 ${TOP}L18 ${TOP - 8}H110L110 ${TOP}Z`} fill={PAL.blueLight} />
      <rect x="10" y={TOP} width="100" height={SEAM - TOP} fill={PAL.blue} />
      <rect x="10" y={SEAM} width="100" height={BOT - SEAM} fill={PAL.navyLight} stroke={PAL.navyRim} strokeWidth="2.4" paintOrder="stroke" />
      <path d={`M10 ${SEAM}H110`} stroke={PAL.navyShade} strokeWidth="1.6" />
      <path className="pic-fine" d={`M16 ${TOP + 4}H44M76 ${TOP + 4}H104`} stroke={PAL.blueLight} strokeWidth="1.4" strokeLinecap="round" opacity=".8" />
      {/* The shank through both plates */}
      <rect x={CX - 8} y={TOP - 2} width="16" height={BOT - TOP + 4} fill={PAL.steel} />
      <rect x={CX + 2} y={TOP - 2} width="6" height={BOT - TOP + 4} fill={PAL.steelDark} opacity=".5" />
      {/* The set head underneath: squashed flat and wide */}
      <Shade color={PAL.steel} opacity={1} at={[CX + 22, BOT + 10, 10, 10]}>
        <path d={`M${CX - 17} ${BOT}H${CX + 17}Q${CX + 20} ${BOT} ${CX + 19} ${BOT + 4}Q${CX + 14} ${BOT + 13} ${CX} ${BOT + 13}Q${CX - 14} ${BOT + 13} ${CX - 19} ${BOT + 4}Q${CX - 20} ${BOT} ${CX - 17} ${BOT}Z`} fill={PAL.mist} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      </Shade>
      {/* The round head on top */}
      <Shade color={PAL.steel} opacity={1} at={[CX + 24, TOP - 8, 12, 16]}>
        <path d={`M${CX - 22} ${TOP}Q${CX - 22} ${TOP - 20} ${CX} ${TOP - 20}Q${CX + 22} ${TOP - 20} ${CX + 22} ${TOP}Z`} fill={PAL.mist} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      </Shade>
      <Shine d={`M${CX - 14} ${TOP - 6}Q${CX - 12} ${TOP - 14} ${CX - 4} ${TOP - 16}`} width={3} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
