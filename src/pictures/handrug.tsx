import { Vinger, diep, type Huid } from './hand';
import { SKIN, r1, type Pt } from './kit';

/**
 * The hand seen from its back (25 December 2026, the review: the open kit hand shows its palm, also where it lies on
 * a cloth, a door or a horn, and then the hand is the wrong way round). The same box as `Hand`: the wrist at
 * (x, y), fingers up, about 48 long at scale 1; unmirrored the thumb is on the viewer's left (a right hand).
 *  - 'plat': flat on something, the fingers a little apart, with nails and knuckles.
 *  - 'om': round something as big as an apple, its middle at (0, -36) in the hand's box: draw the thing first.
 */
export function HandRug({ pose = 'plat', x, y, rotate = 0, scale = 1, skin = SKIN.bram, sleeve, arm = 44, mirror = false }: {
  pose?: 'plat' | 'om'; x: number; y: number; rotate?: number; scale?: number; skin?: [string, string];
  sleeve?: [string, string]; arm?: number; mirror?: boolean;
}) {
  const [s, sh] = skin;
  const om = pose === 'om';
  const ln = (d: string, w = 1, o = 0.75) => <path className="pic-fine" d={d} fill="none" stroke={sh} strokeWidth={w} strokeLinecap="round" opacity={o} />;
  const rad = (rotate * Math.PI) / 180;
  const huid: Huid = { s, sh, lijn: diep(sh), rechts: (mirror ? -1 : 1) * (Math.cos(rad) + Math.sin(rad)) > 0 };
  // Each finger along its joints, from the little finger on, and its width
  const fingers: [Pt[], number][] = om
    ? [
        [[[8, -17], [14.4, -27], [14.6, -33.4], [11.4, -41]], 5.9],
        [[[3.4, -19], [8.2, -31.6], [8.8, -39], [6.2, -46.8]], 6.7],
        [[[-2, -19.6], [-0.2, -33.6], [0.6, -41], [0, -48.6]], 7],
        [[[-7.2, -18.6], [-8.6, -31.6], [-8, -39.4], [-6, -46.8]], 6.8],
      ]
    : [
        [[[8.2, -18], [10, -28], [10.9, -33], [11.8, -38.6]], 5.7],
        [[[3, -21], [4, -33.6], [4.5, -39.8], [5, -46.4]], 6.6],
        [[[-2.5, -21], [-3, -34.6], [-3.2, -41.6], [-3.3, -48.6]], 6.9],
        [[[-7.8, -20], [-9.5, -31.6], [-10.2, -37.4], [-10.6, -44]], 6.7],
      ];
  const thumb: Pt[] = om ? [[-5.6, -7], [-14, -15.6], [-16.4, -23], [-15, -33]] : [[-5.4, -7.6], [-12, -13], [-16, -17.8], [-20, -24]];
  const cw = 11.6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${mirror ? -scale : scale} ${scale})`}>
      {sleeve && (
        <>
          <path d={`M${-cw + 0.6} 6L${r1(-cw - 0.4 - arm / 22)} ${arm}H${r1(cw + 0.4 + arm / 22)}L${cw - 0.6} 6Z`} fill={sleeve[0]} />
          <path d="M-7.2 0L-7.4 5H7.4L7.2 0Z" fill={s} />
          <rect x={-cw} y={3} width={cw * 2} height={8.6} rx={3} fill={sleeve[1]} />
        </>
      )}
      <Vinger q={thumb} w={7.6} huid={huid} duim nagel={0.3} />
      {fingers.map(([q, w]) => <Vinger key={w} q={q} w={w} huid={huid} nagel={0} plooi />)}
        {/* The back of the hand: full at the knuckles, narrow at the wrist */}
        <path d="M-7.2 1.2C-7.6 -3 -11 -6 -11.6 -11C-12.2 -16 -12 -20 -11.4 -23.4Q-10.4 -26.8 -7.6 -26.4Q-5 -27.8 -2.4 -27.2Q.6 -28 3.4 -26.8Q6.6 -27 8.6 -24.8Q11.4 -24 11.6 -20.6C11.9 -14 11.2 -8 9 -4.4C7.8 -2.4 7.3 -.8 7.2 1.2Z" fill={s} />
        {/* The knuckles, the tendons, the fold by the thumb */}
        {ln('M-9.8 -22.8Q-8 -24.4 -6.2 -22.8M-4.4 -23.8Q-2.6 -25.4 -.8 -23.8M1.4 -23.4Q3.2 -25 5 -23.4M6.8 -21Q8.4 -22.4 9.8 -20.8', 1.1, 0.8)}
        {ln('M-7 -19.6L-3.6 -9M-2 -20.4L-.8 -10M3.6 -20L1.8 -9.6', 0.9, 0.35)}
        {ln('M-10.8 -12Q-8.4 -11 -7.4 -7.6', 1, 0.6)}
    </g>
  );
}
