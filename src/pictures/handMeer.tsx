import { MEER, Vinger, deel, rij, streep, vinger, type Huid } from './hand';
import { r1, type Pt } from './kit';

/** The poses of `Hand` that only the word pictures use, apart from ./hand.tsx: that one is in the start of the app. */
MEER.hold = (huid) => (
  <>
    {deel(huid, 'M6.8 1.4C7 -2.2 10.4 -4 11 -9L10.8 -29.6Q9.6 -34 3 -34L3 -11Q-3 -9 -7.4 -9.6L-6.8 1.4Z')}
    <Vinger q={[[-4.4, -7], [-10.4, -14.6], [-13, -20.6], [-14, -28.4]]} w={7.4} huid={huid} duim nagel={0.4} />
    {deel(huid, 'M-6.8 1.4C-7 -1.4 -10.4 -3.6 -12 -8.4C-11.4 -12 -8 -13.6 -5 -11.4C-1.6 -8.6 0 -4 0 1Z')}
    {rij(huid, [[-11.6, 5.7, -1.4, 9.4], [-17.6, 6.8, -5, 10.6], [-24.4, 7.2, -6.8, 11], [-31.4, 7, -4.6, 10.2]], 0.5)}
  </>
);
// "rand": round the edge of a box or a board from outside: the palm on its side, four fingertips over its front
MEER.rand = (huid) => (
  <>
    {deel(huid, 'M6.8 1.4C7 -2.2 9.4 -5 10.6 -9.6L11.6 -29.6Q10.6 -34.6 5.6 -34.6L4 -20L-1 -10Q-5.6 -5 -6.8 1.4Z')}
    {rij(huid, [[-11.4, 5.9, -5, 9.8], [-17.8, 6.9, -8.6, 11.2], [-24.8, 7.2, -9.6, 11.8], [-31.6, 6.9, -7, 10.6]], 0.3)}
    {streep(huid, 'M6.8 -13.4Q5.6 -11.6 6.8 -9.6M7.6 -20.4Q6.2 -18 7.4 -15.6M8 -27.4Q6.6 -25 7.8 -22.4', 0.4)}
  </>
);
/**
 * "vel" and "velduim": a sheet, a clipboard or a book held up at its lower edge (the owner, 25 December 2026: "hand
 * en vingers zien er nog steeds vreemd uit"). The whole palm towards us, the four fingers flat behind the thing,
 * and over it only the thumb with its ball. Draw "vel", then the thing (its edge at about -20), then "velduim".
 */
MEER.vel = (huid) => (
  <>
    <Vinger q={[[8.2, -18], [9.2, -28], [9.5, -33], [9.4, -38.6]]} w={5.9} huid={huid} />
    <Vinger q={[[-7.6, -20], [-8.4, -31.6], [-8.4, -37.4], [-7.8, -44]]} w={6.9} huid={huid} />
    <Vinger q={[[3, -21], [3.7, -33.6], [3.9, -39.8], [4, -46.4]]} w={6.8} huid={huid} />
    <Vinger q={[[-2.5, -21], [-2.6, -34.6], [-2.4, -41.6], [-2, -48.6]]} w={7.1} huid={huid} />
    {deel(huid, 'M-6.8 1.4C-7 -1.4 -9.4 -3.6 -11 -7.6C-12.4 -11.4 -11.8 -17 -11.6 -21.4C-11.4 -24.4 -8.8 -25.4 -6 -25.6C-3.4 -26.8 0 -26.8 2.6 -26C6 -25.8 9.6 -24.6 11 -21.4C12 -17.6 12.4 -12.4 11 -8C9.8 -4.6 7.2 -2 6.8 1.4Z')}
    <path d="M11 -8C12.4 -12.4 12 -17.6 11 -21.4C8.8 -18 8.8 -12 7 -8C5.6 -4.6 4.2 -2 3.6 1.4H6.8C7.2 -2 9.8 -4.6 11 -8Z" fill={huid.sh} opacity=".45" />
    {streep(huid, 'M-7 -18.6C-1.6 -18.4 4.4 -16.4 7.6 -12.8M10.4 -18.8C6.4 -18 0 -19.4 -2.8 -23.4', 0.42)}
  </>
);
MEER.velduim = (huid) => (
  <>
    <path d={vinger([[-9, -12], [-12.4, -19.4], [-10.6, -27], [-5.4, -34.4]], 8, true)} fill="#10181e" opacity=".22" />
    <Vinger q={[[-7.4, -9], [-12.6, -18.4], [-11.6, -26.4], [-7, -35]]} w={8} huid={huid} duim nagel={0.3} />
    {/* The ball of the thumb, down to the wrist */}
    {deel(huid, 'M-6.8 1.2C-7 -1.4 -10 -4.4 -12.2 -8.6C-14 -12.4 -15.4 -15.4 -15.8 -18.6L-8.8 -16.8C-4 -15.6 -1.2 -9.6 -2.2 -4C-2.6 -1.6 -3.2 .2 -3.4 1.4Z')}
    {streep(huid, 'M-8.8 -16.8C-4 -15.6 -1.2 -9.6 -2.4 -3', 0.6, 0.9)}
    {streep(huid, 'M-14.6 -17.4Q-12.4 -16.4 -10.4 -17M-14.6 -25Q-12.8 -24.2 -11 -24.8', 0.4, 0.7)}
  </>
);
// "bel": the phone at the ear, seen from outside: its back, the fingers round it, the thumb behind it (the
// owner, 25 December 2026: "de duim moet achter de telefoon"). The phone comes with the hand.
MEER.bel = (huid) => (
  <>
    <Vinger q={[[4, -6], [9.4, -13], [11.6, -21], [11.2, -29.4]]} w={7.4} huid={huid} duim />
    <g transform="rotate(3 0 -30)">
      <path d="M-11 -51.4Q-11 -55 -7.4 -55H5.6Q9.2 -55 9.2 -51.4V-15.6Q9.2 -12 5.6 -12H-7.4Q-11 -12 -11 -15.6Z" fill="#8f9ba3" />
      <path d="M-11.8 -51.4Q-11.8 -55 -8.2 -55H4.4Q8 -55 8 -51.4V-15.6Q8 -12 4.4 -12H-8.2Q-11.8 -12 -11.8 -15.6Z" fill="#2c3840" />
      <path d="M-9.8 -50.4Q-9.8 -53 -7.2 -53H-3.4Q-.8 -53 -.8 -50.4V-43.6Q-.8 -41 -3.4 -41H-7.2Q-9.8 -41 -9.8 -43.6Z" fill="#46545d" />
      <circle cx="-5.3" cy="-49.8" r="2.1" fill="#0d1317" /><circle cx="-5.3" cy="-44.4" r="2.1" fill="#0d1317" />
      <path className="pic-fine" d="M-6 -50.4L-5.4 -50.9M-6 -45L-5.4 -45.5" stroke="#9fc4da" strokeWidth=".8" strokeLinecap="round" />
    </g>
    {deel(huid, 'M-6.8 1.4C-7 -1.6 -8.6 -3.6 -8.4 -7L-4 -13L0 -31Q5 -35.4 9 -31C12.4 -25 12.6 -13 10 -6.4C8.4 -3 7 -1.4 6.8 1.4Z')}
    {([[-10, 6.3, -11.4, 5.4], [-16.6, 7, -14, 6.8], [-23.6, 7.3, -14.8, 7.2], [-30.8, 7.1, -13.4, 6.4]] as const).map(([y, w, tx, kx]) => (
      <Vinger key={y} q={[[kx, y + 1], [kx - 7, y - 2], [tx + 6, y - 2.6], [tx, y - 0.6]]} w={w} huid={huid} />
    ))}
    {/* The back of the hand runs on over the knuckles */}
    {deel(huid, 'M6.8 1.4C7 -1.4 8.4 -3 10 -6.4C12.6 -13 12.4 -25 9 -31C7.6 -34 4.4 -35 2.6 -33C5.6 -29 2.4 -26.6 4.6 -22C1.8 -20 4.4 -15.6 2.8 -13C1 -11 2.8 -7.6 -1 -4Z')}
    {streep(huid, 'M3.4 -32Q5.6 -30.4 4.8 -28M4 -25Q6 -23.4 5 -21M3.4 -17.8Q5.4 -16.4 4.4 -14M2 -11Q3.8 -9.8 2.8 -7.8', 0.45)}
  </>
);
MEER.side = (huid) => {
  return (
    <>
      <Vinger q={[[-5.6, -17], [-7, -27], [-6.8, -32.6], [-5.8, -38.4]]} w={5.2} huid={huid} />
      <Vinger q={[[-3, -18], [-4.2, -31], [-3.8, -37.4], [-2.6, -44]]} w={5.9} huid={huid} />
      <Vinger q={[[0, -18], [-0.9, -33], [-0.4, -40.4], [0.8, -47.6]]} w={6.2} huid={huid} nagel={-1.2} />
      <Vinger q={[[3.2, -17], [3.2, -30.4], [3.7, -37.2], [5, -44.4]]} w={6.7} huid={huid} nagel={-0.9} />
      {deel(huid, 'M-6.2 1.4C-6 -3 -8.4 -8 -8.9 -13.4C-9.2 -17.4 -9 -20.6 -7.8 -23.2C-5.6 -25 -3 -24.6 -.4 -24.6C2.4 -25 5 -24.6 6.6 -22.6C6.8 -17 8.6 -7 6.2 1.4Z')}
      {streep(huid, 'M-7.6 -22.4Q-6.2 -24 -4.8 -22.6M-4.2 -23.2Q-2.6 -24.8 -1 -23.2M-.4 -23.4Q1.4 -25 3 -23.2', 0.5)}
      {streep(huid, 'M-5.6 -19.6L-3.4 -9M-2 -20L-1.2 -10', 0.24)}
      <Vinger q={[[4.4, -4], [9.8, -11.4], [11.7, -17.4], [12, -26]]} w={6.6} huid={huid} duim nagel={0.6} />
      {deel(huid, 'M6.3 -19C6.8 -15.8 8 -14.4 10 -13.6L8 -7L3 -9Z')}
      {deel(huid, 'M6.2 1.4C6.8 -1.4 9.8 -4.4 11.8 -8.6C11 -11 8.4 -12.6 6 -11.8C2.4 -9.4 .6 -4 1 1Z')}
      {streep(huid, 'M6.6 -13.8C5.8 -12.2 4.6 -10.8 3 -9.4', 0.6, 0.9)}
    </>
  );
};

MEER.slaap = (huid) => {
  // At one's own temple: its back towards us, the bent fingertips to the right (on the head), the thumb behind them
  const f: [Pt[], number][] = [
    [[[-4, -20], [-1.4, -36], [5, -42.4], [18, -41.4]], 7.4],
    [[[-3.6, -17], [1, -30.6], [8, -36], [21, -33.8]], 7.5],
    [[[-1.6, -13], [3, -24.6], [9, -29], [20, -26.6]], 7.2],
    [[[1, -9], [4, -17.4], [8.6, -21.2], [16.6, -19.6]], 6.2],
  ];
  return (
    <>
      {deel(huid, 'M-6.2 1.4C-6.2 -4 -9.4 -9 -9 -16C-8.6 -22 -7 -26 -2 -29L10 -22C9 -14 9.2 -8 6.2 1.4Z')}
      {f.map(([q, w]) => <Vinger key={w} q={q} w={w} huid={huid} nagel={-0.5} />)}
      {deel(huid, 'M-6.2 1.4C-6.2 -4 -9.4 -9 -9 -16C-8.6 -20 -7.4 -23 -5 -23C0 -22 5 -14 6 -8C7 -5 7 -2 6.2 1.4Z')}
      {streep(huid, 'M-4 -26.6Q-1.4 -26.6 0 -24.6M0.4 -23Q2.6 -22.6 3.6 -20.6M3.4 -18.4Q5.2 -17.8 5.8 -16')}
    </>
  );
};

const wijst = (press: boolean) => function Wijst(huid: Huid) {
  return (
    <>
      {press && <Vinger q={[[-4.8, -17], [-6.4, -30], [-6, -37], [-4.7, -46]]} w={6.9} huid={huid} nagel={-0.5} />}
      {/* The other fingers, bent back into the palm: only their middle joints stick out */}
      <Vinger q={[[-2, -10], [6.4, -12.4], [9.8, -10.8], [6, -7.4]]} w={5.8} huid={huid} />
      <Vinger q={[[-2, -15.6], [7.6, -18.4], [11.4, -16.2], [6.6, -12.6]]} w={6.4} huid={huid} />
      <Vinger q={[[-2, -21], [7, -25], [11, -22.4], [6, -18.4]]} w={6.7} huid={huid} />
      {!press && <Vinger q={[[-4.4, -17], [-6, -32], [0, -41], [9.8, -36.2]]} w={6.9} huid={huid} nagel={-0.6} />}
      {deel(huid, 'M-6.2 1.4C-6 -3 -8.6 -8 -9 -14C-9.2 -19 -8.8 -22 -7.6 -25C-5 -27.4 -1.6 -27.4 .8 -25.4C3.6 -22.6 5.6 -16 6.6 -10.4C7.6 -6.6 6.8 -2.4 6.2 1.4Z')}
      {streep(huid, 'M-7.4 -24.4Q-5 -27 -2.2 -25.2M.4 -24.6Q2.4 -23.6 3.2 -21M3.8 -19.4Q5.2 -18 5.4 -15.8', 0.5)}
      {streep(huid, 'M-6 -20.6L-4.2 -9M-2 -20.4L-1.4 -11', 0.22)}
      <path d={vinger((press ? [[1, -4], [4.4, -10], [6, -14.4], [7.4, -20]] : [[2, -4], [7.4, -12], [9.8, -19], [9.2, -27]]) as Pt[], 7, true)} fill={huid.lijn} opacity=".3" />
      <Vinger q={press ? [[2, -4], [5.6, -10.6], [7.4, -15.4], [8.8, -21.6]] : [[2.8, -3.6], [9, -12], [11.8, -21], [11, -31.4]]} w={7.2} huid={huid} duim nagel={press ? 0.4 : 0.9} />
      {deel(huid, 'M6.2 1.4C6.8 -1.6 8.2 -3.6 9.2 -6.6C9.4 -10 6.6 -12 4.4 -11C.8 -9 -.6 -3.6 -.4 1Z')}
    </>
  );
};
MEER.press = wijst(true);
MEER.pinch = wijst(false);
/** Only the thumb of "pinch": over a flat thing held between the thumb and the index finger. */
MEER.knijp = (huid) => (
  <>
    <path d={vinger([[2, -4], [7.4, -12], [9.8, -19], [9.2, -27]], 7, true)} fill={huid.lijn} opacity=".3" />
    <Vinger q={[[2.8, -3.6], [9, -12], [11.8, -21], [11, -31.4]]} w={7.2} huid={huid} duim nagel={0.9} />
    {deel(huid, 'M6.2 1.4C6.8 -1.6 8.2 -3.6 9.2 -6.6C9.4 -10 6.6 -12 4.4 -11C.8 -9 -.6 -3.6 -.4 1Z')}
  </>
);

/**
 * A finger (or a thumb) as a path: base centre (x, base), tip at `top`, `w0` wide at the base and
 * `w1` at the tip, which is rounded like a real fingertip. Tapered, so it never reads as a sausage
 * (style B). The work glove of ./gear.tsx is built from the same fingers.
 */
export function fingerPath(x: number, base: number, top: number, w0: number, w1: number) {
  const t = w1 / 2;
  return `M${r1(x - w0 / 2)} ${r1(base)}L${r1(x - t)} ${r1(top + t)}A${r1(t)} ${r1(t)} 0 0 1 ${r1(x + t)} ${r1(top + t)}L${r1(x + w0 / 2)} ${r1(base)}Z`;
}

/**
 * A finger or a thumb that bends (23 December 2026): from `a` to its round tip at `b`, curving by way
 * of `c`, tapering from `w0` to `w1`, as one smooth outline without corners at the joints.
 */
export function digit(a: Pt, c: Pt, b: Pt, w0: number, w1: number): string {
  const N = 8;
  const near: string[] = [];
  const far: string[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = (1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0];
    const y = (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1];
    const dx = (1 - t) * (c[0] - a[0]) + t * (b[0] - c[0]);
    const dy = (1 - t) * (c[1] - a[1]) + t * (b[1] - c[1]);
    const h = (w0 + (w1 - w0) * t) / 2 / (Math.hypot(dx, dy) || 1);
    near.push(`${r1(x - dy * h)} ${r1(y + dx * h)}`);
    far.unshift(`${r1(x + dy * h)} ${r1(y - dx * h)}`);
  }
  return `M${near.join('L')}A${r1(w1 / 2)} ${r1(w1 / 2)} 0 0 0 ${far.join('L')}A${r1(w0 / 2)} ${r1(w0 / 2)} 0 0 0 ${near[0]}Z`;
}
/**
 * "stop": the flat hand held up, the fingers closed against each other and the thumb along the palm (the owner,
 * 25 December 2026, about "nee": with spread fingers "lijkt het te veel op een hand die zwaait"). `open` is for waving.
 */
MEER.stop = (huid) => (
  <>
    <Vinger q={[[8.3, -17], [8.8, -27], [8.8, -32], [8.5, -37.8]]} w={5.7} huid={huid} plooi />
    <Vinger q={[[-8, -20], [-8.6, -31.4], [-8.5, -37], [-7.8, -43.4]]} w={6.5} huid={huid} plooi />
    <Vinger q={[[3.2, -21], [3.7, -33.4], [3.7, -39.4], [3.4, -45.8]]} w={6.4} huid={huid} plooi />
    <Vinger q={[[-2.5, -21], [-2.4, -34.4], [-2.3, -41.2], [-2, -48]]} w={6.7} huid={huid} plooi />
    {deel(huid, 'M-6.8 1.4C-7 -1.4 -9.4 -3.6 -11 -7.6C-12.2 -11.4 -11.6 -17 -11.3 -21.4C-11 -24.4 -8.8 -25.4 -6 -25.6C-3.4 -26.8 0 -26.8 2.6 -26C6 -25.8 9.8 -24.4 11 -21C11.8 -17.6 12 -12.4 10.8 -8C9.8 -4.6 7.2 -2 6.8 1.4Z')}
    {/* The thumb lies along the side of the hand, its tip at the root of the index finger */}
    <path d={vinger([[-8.6, -7], [-12.6, -12.6], [-13.6, -18.4], [-12.2, -25.6]], 7, true)} fill={huid.lijn} opacity=".3" transform="translate(1.2 .5)" />
    <Vinger q={[[-7, -6.4], [-12.4, -12.4], [-13.9, -18.4], [-12.7, -25.8]]} w={7.1} huid={huid} duim plooi />
    {deel(huid, 'M-6.8 1.2C-7 -1 -9 -3.4 -11.6 -7.4C-12.8 -10.8 -11 -14.8 -8.6 -15.4C-4 -14.8 -1.6 -9.4 -2.6 -4C-3 -1.6 -3.6 .2 -3.8 1.4Z')}
    <path d="M10.8 -8C12 -12.4 11.8 -17.6 11 -21C9.4 -18 9.4 -12 7.6 -8C6 -4.6 4.2 -2 3.6 1.4H6.8C7.2 -2 9.8 -4.6 10.8 -8Z" fill={huid.sh} opacity=".45" />
    <path d="M-3 -15.4C1 -18 5 -17.4 6.8 -14C6.4 -9 3 -5 -.6 -4C-.6 -8.4 -1.4 -12.4 -3 -15.4Z" fill={huid.sh} opacity=".26" />
    {streep(huid, 'M-9 -16C-4.6 -15.4 -1.6 -10.2 -2.8 -3', 0.6, 0.9)}
    {streep(huid, 'M-8.6 -17.4C-4 -17.4 2.4 -15.4 6.4 -11.4M10 -18.4C6 -17.6 0 -19 -2.8 -23', 0.42)}
    {streep(huid, 'M-8.2 -25C-7.4 -24.2 -6.4 -24.2 -5.6 -25.2M-.6 -26Q.2 -25 1.2 -25.8M5.6 -25Q6.6 -24 7.6 -24.4', 0.55)}
  </>
);
