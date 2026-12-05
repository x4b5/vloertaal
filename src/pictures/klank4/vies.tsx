import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

/** A smudge of dirt: a blob with a lumpy edge, centred on (x, y), r across. */
const smudge = (x: number, y: number, r: number) =>
  `M${x - r} ${y}Q${x - r} ${y - r * 0.8} ${x - r * 0.2} ${y - r * 0.7}Q${x + r * 0.3} ${y - r} ${x + r * 0.8} ${y - r * 0.5}` +
  `Q${x + r * 1.1} ${y + r * 0.2} ${x + r * 0.5} ${y + r * 0.7}Q${x - r * 0.1} ${y + r} ${x - r * 0.6} ${y + r * 0.6}Q${x - r} ${y + r * 0.5} ${x - r} ${y}Z`;

/** A fly: a dark body with a light rim (for the dark card) and two pale wings. */
const Fly = ({ x, y }: { x: number; y: number }) => (
  <g>
    <ellipse cx={x - 4} cy={y - 4} rx="4.6" ry="2.8" fill={PAL.mist} transform={`rotate(-35 ${x - 4} ${y - 4})`} />
    <ellipse cx={x + 4} cy={y - 4} rx="4.6" ry="2.8" fill={PAL.mist} transform={`rotate(35 ${x + 4} ${y - 4})`} />
    <ellipse cx={x} cy={y} rx="3.4" ry="4.4" fill={PAL.ink} stroke={PAL.steel} strokeWidth="1.8" paintOrder="stroke" />
  </g>
);

export default {
  // "vies": dirty — two open hands held up, palms to the viewer, smeared with brown and black dirt;
  // wavy stink lines and two flies above them.
  'w.kl.vies': () => {
    const dirt = '#3f2a1c';
    return (
      <g>
        <Hand pose="open" x={38} y={100} rotate={-8} scale={1.18} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
        <Hand pose="open" x={84} y={100} rotate={8} scale={1.18} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} mirror />
        {/* The dirt: big smears on the palms, spots on the fingers */}
        <g fill={PAL.brown}>
          <path d={smudge(40, 80, 9)} />
          <path d={smudge(80, 84, 8)} />
          <path d={smudge(30, 58, 3.6)} />
          <path d={smudge(91, 60, 4)} />
          <path d={smudge(48, 66, 3.4)} />
        </g>
        <g fill={dirt}>
          <path d={smudge(46, 88, 4.4)} />
          <path d={smudge(74, 72, 5)} />
          <path d={smudge(37, 54, 2.6)} />
          <path d={smudge(84, 52, 3)} />
        </g>
        {/* Stink lines rising from the hands */}
        <path d="M54 44Q50 38 54 32Q58 26 54 20M66 44Q62 38 66 32Q70 26 66 20" fill="none" stroke={PAL.leaf} strokeWidth="3" strokeLinecap="round" />
        <Fly x={26} y={26} />
        <Fly x={96} y={32} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
