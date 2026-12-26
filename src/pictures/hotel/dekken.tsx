import { couvert, dektafel } from '../echt/drieentwintigste';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Hand, PAL, SKIN, Shade, Shine } from '../kit';

export default {
  // "dekken": to lay the table — a table seen from the front, a little from above (one view for all of
  // it): its top as a band, its front edge and legs. On it the fork (left) and the knife (right) lie
  // ready, a glass stands at the back on the left; a hand from the right, flat under the plate (pose "side", palm
  // up), puts the plate down on its place between them; its shadow already on the table, a short arrow.
  'w.dekken': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {dektafel()}
      {/* Where the plate goes: its shadow on the table */}
      <ellipse cx="60" cy="78" rx="16" ry="3.6" fill="#000" opacity=".14" />
      <g transform="translate(60 78) scale(.52 .36) translate(-60 -77)">{couvert()}</g>
      <g transform="translate(12.5 26.400) scale(.68)">
      {/* The glass at the back, on the left */}
      <path d="M12 50H26L24.2 72H13.8Z" fill={PAL.ice} opacity=".85" />
      <path d="M21.4 50H26L24.2 72H20.6Z" fill={PAL.sky} opacity=".55" />
      <ellipse cx="19" cy="50" rx="7" ry="1.8" fill={PAL.sky} opacity=".7" />
      <path d="M14.6 54L15.4 66" stroke={PAL.white} strokeWidth="1.8" opacity=".9" />
      </g>
      <g transform="translate(18.600 21.500) scale(.68)">
      <Hand pose="pinch" x={107} y={59} rotate={-84} scale={0.86} arm={80} skin={SKIN.henk} sleeve={[PAL.blue, PAL.blueShade]} />
      {/* The plate, coming down: its rim and well */}
      <ellipse cx="58" cy="47" rx="27" ry="7.4" fill={PAL.steel} />
      <Shade color={PAL.mist} opacity={1} at={[86, 42, 14, 12]}>
        <ellipse cx="58" cy="45" rx="27" ry="7.4" fill={PAL.paper} />
      </Shade>
      <ellipse cx="58" cy="45.4" rx="22" ry="5.6" fill="none" stroke={PAL.blueLight} strokeWidth="1.8" />
      <ellipse cx="58" cy="45.6" rx="14" ry="3.4" fill={PAL.paperShade} />
      <Shine d="M36 43Q40 40.4 47 39.6" width={2.4} opacity={0.9} />
      {/* The hand from the right, the thumb on the rim, the fingers under it */}
      <Hand pose="knijp" x={107} y={59} rotate={-84} scale={0.86} skin={SKIN.henk} />
      </g>
      <Arrow from={[58, 56]} to={[58, 73]} color={PAL.sky} width={5} head={8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
