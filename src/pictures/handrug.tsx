import { SKIN, Shade, digit, r1, type Pt } from './kit';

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
  // Each finger: from its knuckle by way of its bend to the tip, its widths, and how the nail is turned
  const fingers: [Pt, Pt, Pt, number, number, number][] = om
    ? [
        [[8.4, -20], [15, -29], [11.6, -40], 6.4, 5, -14],
        [[3.6, -22], [9, -35], [6.4, -46], 7, 5.6, -10],
        [[-2, -22.6], [1, -37], [0, -48], 7.2, 5.8, -4],
        [[-7.4, -21.6], [-8, -35], [-6, -46], 7, 5.6, 8],
      ]
    : [
        [[8.6, -21.6], [10, -30], [11.6, -38], 6, 4.9, 11],
        [[3.2, -23.6], [3.8, -35], [4.4, -45.6], 6.8, 5.5, 4],
        [[-2.7, -24], [-3, -37], [-3.5, -48], 7, 5.8, -2],
        [[-8.4, -23], [-9.4, -34], [-11, -43.4], 6.8, 5.5, -9],
      ];
  const thumb: [Pt, Pt, Pt] = om ? [[-7, -8], [-17, -18], [-15, -32]] : [[-7, -7], [-13.4, -12], [-19.6, -22]];
  const nail = (at: Pt, turn: number, k = 1) => (
    <g className="pic-fine" transform={`translate(${at[0]} ${r1(at[1] + 0.8)}) rotate(${turn})`}>
      <path d={`M${-1.8 * k} 1.6V${-0.4 * k}Q${-1.8 * k} ${-2.6 * k} 0 ${-2.6 * k}Q${1.8 * k} ${-2.6 * k} ${1.8 * k} ${-0.4 * k}V1.6Q0 2.6 ${-1.8 * k} 1.6Z`} fill="#ffe9df" opacity=".55" />
    </g>
  );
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
      <Shade color={sh} opacity={0.75} at={[20, -18, 9, 40]}>
        <path d={digit(...thumb, 9.6, 6)} fill={s} />
        {nail([thumb[2][0] - 0.2, thumb[2][1] - 0.6], om ? 6 : -34)}
        {fingers.map(([a, c, b, w0, w1, turn], i) => (
          <g key={a[0]}>
            {om && i > 0 && <path d={digit([a[0] + 1.2, a[1]], [c[0] + 1.3, c[1]], [b[0] + 1.1, b[1] + 0.8], w0, w1)} fill={sh} opacity=".7" />}
            <path d={digit(a, c, b, w0, w1)} fill={s} />
            {nail(b, turn)}
            {ln(`M${r1(a[0] * 0.45 + c[0] * 0.55 - 1.8)} ${r1(a[1] * 0.45 + c[1] * 0.55)}q1.8 -1 3.6 0`, 0.9, 0.6)}
          </g>
        ))}
        {/* The back of the hand: full at the knuckles, narrow at the wrist */}
        <path d="M-7.2 1.2C-7.6 -3 -11 -6 -11.6 -11C-12.2 -16 -12 -20 -11.4 -23.4Q-10.4 -26.8 -7.6 -26.4Q-5 -27.8 -2.4 -27.2Q.6 -28 3.4 -26.8Q6.6 -27 8.6 -24.8Q11.4 -24 11.6 -20.6C11.9 -14 11.2 -8 9 -4.4C7.8 -2.4 7.3 -.8 7.2 1.2Z" fill={s} />
        {/* The knuckles, the tendons, the fold by the thumb */}
        {ln('M-9.8 -22.8Q-8 -24.4 -6.2 -22.8M-4.4 -23.8Q-2.6 -25.4 -.8 -23.8M1.4 -23.4Q3.2 -25 5 -23.4M6.8 -21Q8.4 -22.4 9.8 -20.8', 1.1, 0.8)}
        {ln('M-7 -19.6L-3.6 -9M-2 -20.4L-.8 -10M3.6 -20L1.8 -9.6', 0.9, 0.35)}
        {ln('M-10.8 -12Q-8.4 -11 -7.4 -7.6', 1, 0.6)}
      </Shade>
    </g>
  );
}
