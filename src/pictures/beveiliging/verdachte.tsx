import type { JSX } from 'react';
import { Figure } from '../bust';
import { Arrow, Ground, PAL, SKIN } from '../kit';

export default {
  // "de verdachte": the suspect — a plain person (no face: a small figure, as the walkers elsewhere) in a
  // dark grey hoodie with the hood up, hands in the front pocket, with a black backpack on; a big red
  // arrow from the top right points at him: that is the one they are looking for.
  'w.verdachte': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={50} cy={105} rx={26} ry={4} />
      {/* The backpack behind him */}
      <rect x="29" y="33" width="14" height="28" rx="5" fill={PAL.slateDark} />
      {/* His body in proportion, the hands in the front pocket, the hood with a face without features */}
      <Figure who="stranger" x={50} y={104} s={1} step={0.2} clothes={[PAL.slate, PAL.slateDark, PAL.slate, PAL.slateDark, PAL.navyLight, PAL.navy]}
        near={[[15, -59.6], [7.4, -52.6]]} far={[[-15, -59.6], [-9, -53]]} headSize={0.36}
        head={(
          <>
            <path d="M34 98Q30 82 32 62Q32 26 60 26Q88 26 88 62Q90 82 86 98Q60 108 34 98Z" fill={PAL.slate} />
            <path d="M74 29.6Q88 38 88 62Q90 82 86 98Q80 100 75 101Q82 66 74 29.6Z" fill={PAL.slateDark} />
            <path d="M42 62Q42 38 60 38Q78 38 78 62Q78 84 60 90Q42 84 42 62Z" fill={PAL.slateDark} />
            <path d="M45 62Q45 45 60 45Q75 45 75 62Q75 80 60 86Q45 80 45 62Z" fill={SKIN.henk[0]} />
            <path d="M45 62Q45 45 60 45Q75 45 75 62Q60 52 45 62Z" fill={SKIN.henk[1]} />
          </>
        )}
      >
        <path d="M-3 -74L-2.6 -66M3 -74L2.6 -66" stroke={PAL.mist} strokeWidth="1.5" />
      </Figure>
      {/* The front pocket over his hands */}
      <path d="M43.4 47H56.6L59 58H41Z" fill={PAL.slateDark} />
      {/* The arrow at him */}
      <Arrow from={[108, 20]} to={[74, 44]} color={PAL.red} width={9} head={16} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
