import type { ReactNode } from 'react';
import type { CharacterId } from '../../components/Characters';
import { WritingHand } from '../handwerk';
import { diep, Vinger, type Huid } from '../hand';
import { breedte } from '../bustBody';
import { leuning } from './aantafel';
import { BUST_SLEEVE, PAL, SKIN, type Pt } from '../kit';

/**
 * The arms and hands of somebody at a table, facing us (27 December 2026, the owner: "schouders kloppen
 * niet en handen met handen kloppen ook niet"). The sleeve starts in the shoulder line of the bust, the
 * upper arm hangs down beside the body to the elbow, and only the forearm comes toward us over the table.
 */
const n1 = (v: number) => Math.round(v * 10) / 10;
const s1 = (...v: number[]) => v.map(n1).join(' ');

const ROMP: Record<CharacterId, string> = { bram: PAL.blue, amina: PAL.green, henk: PAL.navy, jada: PAL.blue };
/** The body on below the bust, down behind the table: draw it before the bust, so the table comes at the elbows and not at the chest. */
export const Romp = ({ who, x, y, scale: k, kleur }: { who: CharacterId; x: number; y: number; scale: number; kleur?: string }) => <path d={`M${s1(x - 33 * k * breedte(who), y - 34 * k)}h${n1(66 * k * breedte(who))}v${n1(58 * k)}h${n1(-66 * k * breedte(who))}Z`} fill={kleur ?? ROMP[who]} />;

/** One arm of the bust at (x, y, scale), on the viewer's left ('l') or right: elbow and wrist on the card. */
export function Tafelarm({ who, x, y, scale: k, side, elbow: E, to: W, sleeve, kind }: { who: CharacterId; x: number; y: number; scale: number; side: 'l' | 'r'; elbow: Pt; to: Pt; sleeve?: [string, string]; /** A child's narrower shoulders (ChildBust). */ kind?: boolean }) {
  const m = side === 'l' ? 1 : -1;
  const smal = kind ? 0.74 : breedte(who);
  // Jada's own T-shirt has short sleeves: her arm is bare
  const bloot = who === 'jada' && !sleeve;
  const [kleur, donker] = bloot ? SKIN.jada : sleeve ?? BUST_SLEEVE[who];
  /** A point of the bust's own box, given for the left arm. */
  const b = (px: number, py: number) => s1(x - m * (60 - px) * k * smal, y + (py - 134) * k * (kind ? 0.95 : 1));
  const h = 7.6 * k * (kind ? 0.82 : who === 'jada' || who === 'amina' ? 0.94 : 1), hw = 5.6 * k * (kind ? 0.84 : 1);
  const l = Math.hypot(W[0] - E[0], W[1] - E[1]);
  const u: Pt = [(W[0] - E[0]) / l, (W[1] - E[1]) / l];
  // Square to the forearm, to the near side
  const n: Pt = [-u[1] * m, u[0] * m];
  const q = (c: Pt, a: number, t: number) => s1(c[0] + n[0] * a + u[0] * t, c[1] + n[1] * a + u[1] * t);
  const e = (dx: number, dy: number) => s1(E[0] + m * dx * h, E[1] + dy * h);
  // Jada's own bare arm hangs under the sleeve
  const ok = who === 'jada' ? 35.4 : 34.2;
  const buiten = `C${b(26, 97.4)} ${b(20.6, 101.4)} ${b(19, 109.4)}C${b(18, 115)} ${e(-1.1, -2.2)} ${e(-1.08, -0.7)}C${e(-1.02, 0.7)} ${q(E, h, -h * 0.5)} ${q(E, h, h * 0.8)}Q${q(E, h * 1.02, l * 0.5)} ${q(W, hw, 0)}`;
  const binnen = `L${q(E, -h * 0.94, h * 1.5)}Q${e(0.86, -0.95)} ${e(0.98, -2)}L${b(ok, 114)}`;
  const d = `M${b(37, 96.4)}${buiten}L${q(W, -hw, 0)}${binnen}Q${b(33.4, 104)} ${b(37, 96.4)}Z`;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${q(E, h * 0.75, 0)}L${q(W, hw * 0.75, -h * 0.4)}`} stroke={PAL.brown} strokeWidth={n1(h * 1.2)} opacity=".28" />
      <path d={d} fill={kleur} />
      {/* The shade: where the arm lies against the body, and under the forearm */}
      <path d={`M${b(33.6, 106)}L${b(ok, 114)}L${e(0.98, -2)}Q${e(0.86, -0.95)} ${q(E, -h * 0.94, h * 1.5)}L${e(0.1, -0.5)}Q${e(0.36, -2)} ${b(30.4, 114)}Z`} fill={donker} opacity=".42" />
      <path d={`M${e(-1.08, -0.7)}C${e(-1.02, 0.7)} ${q(E, h, -h * 0.5)} ${q(E, h, h * 0.8)}Q${q(E, h * 1.02, l * 0.5)} ${q(W, hw, 0)}L${q(W, hw * 0.35, 0)}Q${q(E, h * 0.5, l * 0.45)} ${e(-1.08, -0.7)}Z`} fill={donker} opacity=".55" />
      <path className="pic-fine" d={`M${b(33.6, 104.6)}L${b(ok, 114)}L${e(0.98, -2)}Q${e(0.86, -0.95)} ${q(E, -h * 0.94, h * 1.5)}M${e(0.8, -1.1)}Q${e(0.1, -0.9)} ${e(-0.5, -1.3)}M${e(0.9, -0.8)}Q${e(0.3, -0.2)} ${e(-0.3, -0.2)}M${q(W, -hw * 0.8, -h * 1.3)}Q${q(W, 0, -h * 1.5)} ${q(W, hw * 0.3, -h * 1.1)}`} fill="none" stroke={donker} strokeWidth=".7" opacity=".7" />
      {/* The hem of the sleeve, or the short sleeve of a T-shirt */}
      {bloot
        ? <path d={`M${b(37, 96)}C${b(27, 97)} ${b(20.4, 101.4)} ${b(18.6, 109.4)}L${b(17, 122)}C${b(22, 124.6)} ${b(31, 124.6)} ${b(36.4, 122.6)}L${b(35, 113)}Q${b(33.4, 104)} ${b(37, 96)}Z`} fill={PAL.yellow} />
        : <path d={`M${q(W, -hw * 1.05, -h * 0.42)}L${q(W, -hw * 1.05, 0)}Q${q(W, 0, h * 0.34)} ${q(W, hw * 1.05, 0)}L${q(W, hw * 1.05, -h * 0.42)}Q${q(W, 0, -h * 0.1)} ${q(W, -hw * 1.05, -h * 0.42)}Z`} fill={donker} />}
      {bloot && <path className="pic-fine" d={`M${b(17, 122)}C${b(22, 124.6)} ${b(31, 124.6)} ${b(36.4, 122.6)}L${b(35, 113)}L${b(33.8, 105)}`} fill="none" stroke={PAL.yellowShade} strokeWidth=".9" />}
    </g>
  );
}

const huidVan = ([s, sh]: [string, string], rechts: boolean): Huid => ({ s, sh, lijn: diep(sh), rechts });

/**
 * The back of a hand that lies on something, seen from its little finger's side: the wrist at (0, 0), the
 * fingers to the right and a little bent, the thumb behind it on the body's side.
 */
const Vlak = ({ huid, duim = true }: { huid: Huid; duim?: boolean }) => (
  <>
    {duim && <Vinger q={[[8, -7], [17, -12.6], [23.6, -14], [30, -12.4]]} w={6.4} huid={huid} duim />}
    {([[-7, 45, 5.8, 0], [-2.6, 49.4, 6.1, 1], [1.8, 47.4, 5.9, 2.4], [5.8, 40.6, 5.2, 3.4]] as const).map(([y, tip, w, z]) => <Vinger key={y} q={[[19, y], [tip - 17, y - 1.6], [tip - 7.4, y - 0.4 + z * 0.3], [tip, y + 2 + z * 0.5]]} w={w} huid={huid} />)}
    <path d="M-9 -6.4C-2 -6.6 4 -9.4 12 -10.6C18 -11.2 23 -9.8 25 -6.4C26.6 -2.4 26.4 3.6 24.4 7.4C21.6 9.8 15 9.4 9 8.2C3 7.2 -3 6.8 -9 6.8Z" fill={huid.s} />
    <path d="M24.4 7.4C21.6 9.8 15 9.4 9 8.2C3 7.2 -3 6.8 -9 6.8L-9 3.6C4 3.8 15 5.6 24.4 7.4Z" fill={huid.sh} opacity=".5" />
    <path className="pic-fine" d="M23 -7.6Q25 -6.6 24.6 -4.6M24.4 -2.8Q26 -1.6 25.2 .2M24 2.2Q25.6 3.2 24.4 5M10 -4.6Q15 -6 20 -5.4M10 -.4Q15 -1.4 21 -.8" fill="none" stroke={huid.lijn} strokeWidth=".7" strokeLinecap="round" opacity=".35" />
  </>
);

/** A hand that lies on the table, the wrist at (x, y), turned as its forearm. `mirror`: the fingers to the left. */
export const Rusthand = ({ x, y, s, rotate = 0, mirror, skin }: { x: number; y: number; s: number; rotate?: number; mirror?: boolean; skin: [string, string] }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${mirror ? -s : s} ${s})`}>
    <path d="M-4 8C10 13 36 13 49 7L44 2L0 0Z" fill={PAL.brown} opacity=".3" />
    <Vlak huid={huidVan(skin, !mirror)} />
  </g>
);

/** Two hands on the table, the one laid across the other, each in line with its forearm: the wrists 32 left and right of (x, y), 8 up. */
export const HandenOpElkaar = ({ x, y, s, skin }: { x: number; y: number; s: number; skin: [string, string] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 4C-14 18 14 18 30 4L20 -4H-20Z" fill={PAL.brown} opacity=".3" />
    <g transform="translate(-32 -8) rotate(20)"><Vlak huid={huidVan(skin, true)} /></g>
    <g transform="translate(32 -8) rotate(-22) scale(-1 1)">
      <path d="M14 11C24 13 40 13 50 8C52 4 52 0 50 -4L20 -8Z" fill={diep(skin[1])} opacity=".35" />
      <Vlak huid={huidVan(skin, false)} />
    </g>
  </g>
);

/**
 * Two hands round a mug that stands on the table: the palms on its sides, the thumbs behind it at the rim, the
 * fingers round its front toward each other. (x, y) is the middle of the mug, 40 wide; the wrists 42 out, 4 up.
 */
export function HandenOmMok({ x, y, s, skin, children }: { x: number; y: number; s: number; skin: [string, string]; children: ReactNode }) {
  const kant = (m: number, wat: 'duim' | 'hand') => {
    const huid = huidVan(skin, m > 0);
    return (
      <g transform={`scale(${m} 1)`}>
        {wat === 'duim' ? <Vinger q={[[-32, -8], [-28, -16], [-23, -21], [-16, -23.4]]} w={7} huid={huid} duim /> : (
          <>
            {([[-9.4, -4.4, 6], [-3.8, -1.4, 6.3], [2, -2.2, 6.1], [7.4, -6, 5.4]] as const).map(([fy, tip, w]) => <Vinger key={fy} q={[[-25, fy], [-18.6, fy - 0.2], [-11, fy + 1.8], [tip, fy + 3]]} w={w} huid={huid} />)}
            <path d="M-46 -11C-40 -11.4 -34 -13 -29 -13.2C-25 -13.2 -21.8 -11.6 -21 -8.4C-20.2 -3 -20.2 4 -21.2 8.6C-22.6 11.8 -26.6 12.2 -30 10.8C-35 8.4 -40 4.4 -46 2.6Z" fill={huid.s} />
            <path d="M-21.2 8.6C-22.6 11.8 -26.6 12.2 -30 10.8C-35 8.4 -40 4.4 -46 2.6L-45 -.6C-37 1.4 -29 6.6 -21.2 8.6Z" fill={huid.sh} opacity=".5" />
            <path className="pic-fine" d="M-22.6 -10.4Q-20.8 -9 -21.4 -7M-21.6 -4.8Q-20 -3.4 -20.8 -1.4M-21.6 1Q-20.2 2.4 -21 4.4M-34 -7Q-29 -8 -25.6 -7.4M-34 -2.4Q-29 -3 -25 -2" fill="none" stroke={huid.lijn} strokeWidth=".7" strokeLinecap="round" opacity=".38" />
          </>
        )}
      </g>
    );
  };
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${s})`}>{kant(1, 'duim')}{kant(-1, 'duim')}</g>
      {children}
      <g transform={`translate(${x} ${y}) scale(${s})`}>{kant(1, 'hand')}{kant(-1, 'hand')}</g>
    </g>
  );
}

/** Somebody behind the table at x: the chair, the body and the bust itself (`children`, with its foot at `y`). */
export const Plaats = ({ who, x, k = 0.56, y = 84, kleur, children }: { who: CharacterId; x: number; k?: number; y?: number; kleur?: string; children: ReactNode }) => (
  <>
    <g transform={`translate(${x} ${n1(y - 59 * k)}) scale(${n1(k * 157) / 100})`}>{leuning()}</g>
    <Romp who={who} x={x} y={y} scale={k} kleur={kleur} />
    {children}
  </>
);

/** Their arms on the table: the hands on each other, round a `mok`, or one arm that rests ('l', 'r': the viewer's side). */
export function Armen({ who, x, k = 0.56, y = 84, wat = 'elkaar', mok, sleeve, dy = 0 }: { who: CharacterId; x: number; k?: number; y?: number; wat?: 'elkaar' | 'l' | 'r'; mok?: ReactNode; sleeve?: [string, string]; /** The hands higher on the table (something lies in front of them). */ dy?: number }) {
  const skin = SKIN[who];
  const e = (who === 'jada' || who === 'amina' ? 35.6 : 37.8) * k;
  const w = mok ? 25.6 : 19.5;
  return (
    <>
      {mok
        ? <HandenOmMok x={x} y={101} s={0.62 * k} skin={skin}><g transform={`translate(${x} 108) scale(${n1(k * 162) / 100})`}>{mok}</g></HandenOmMok>
        : wat === 'elkaar'
          ? <HandenOpElkaar x={x} y={103.4 + dy} s={0.61 * k} skin={skin} />
          : <Rusthand x={x + (wat === 'l' ? -19.4 : 19.4) * k} y={101 + dy} s={0.61 * k} rotate={wat === 'l' ? 20 : -20} mirror={wat === 'r'} skin={skin} />}
      {(['l', 'r'] as const).map((s) => (mok || wat === 'elkaar' || wat === s) && <Tafelarm key={s} who={who} x={x} y={y} scale={k} side={s} elbow={[x + (s === 'l' ? -e : e), 93 + dy * 0.7]} to={[x + (s === 'l' ? -w : w) * k, 100.6 + dy - (mok ? 1 : 0)]} sleeve={sleeve} />)}
    </>
  );
}

/** A child behind the table, as `Plaats`: the chair, the body, the ChildBust itself with its foot at `y`. */
export const KindPlaats = ({ x, k, y, kleur, children }: { x: number; k: number; y: number; kleur: string; children: ReactNode }) => (
  <>
    <g transform={`translate(${x} ${n1(y - 50 * k)}) scale(${n1(k * 124) / 100})`}>{leuning()}</g>
    <path d={`M${s1(x - 24 * k, y - 30 * k)}H${n1(x + 24 * k)}V${n1(y + 24 * k)}H${n1(x - 24 * k)}Z`} fill={kleur} />
    {children}
  </>
);

/** A child's arms, its hands on each other on the table. */
export const KindArmen = ({ x, k, y, skin, sleeve }: { x: number; k: number; y: number; skin: [string, string]; sleeve: [string, string] }) => (
  <>
    <HandenOpElkaar x={x} y={100.6} s={0.46 * k} skin={skin} />
    {(['l', 'r'] as const).map((s) => <Tafelarm key={s} kind who="bram" x={x} y={y} scale={k} side={s} elbow={[x + (s === 'l' ? -28.6 : 28.6) * k, 92.4]} to={[x + (s === 'l' ? -14.6 : 14.6) * k, 98.4]} sleeve={sleeve} />)}
  </>
);

/**
 * The arm on the viewer's right that writes, the point of the pen at `pen`. The hand turns until its wrist runs
 * straight on from the forearm (27 December 2026, the owner: "de arm en pols klopt niet"): give the elbow, not the turn.
 */
export function Schrijfarm({ who, x, y, scale: k, elbow: E, pen: [px, py], s, skin = SKIN[who], sleeve, kind, potlood, wrap = (hand) => hand }: { who: CharacterId; x: number; y: number; scale: number; elbow: Pt; pen: Pt; s: number; skin?: [string, string]; sleeve?: [string, string]; kind?: boolean; /** A yellow pencil instead of the blue pen. */ potlood?: boolean; wrap?: (hand: ReactNode) => ReactNode }) {
  // The wrist of WritingHand lies at (57, 6) from the pen's point and its forearm runs on at 21.7 degrees, so
  // that line passes the point at 15.5: turn it until it goes through the elbow
  const graad = 180 / Math.PI;
  const draai = Math.atan2(E[1] - py, E[0] - px) * graad - 21.7 + Math.asin((15.5 * s) / Math.hypot(E[0] - px, E[1] - py)) * graad;
  const [c, z] = [Math.cos(draai / graad), Math.sin(draai / graad)];
  const W: Pt = [px + s * (57 * c - 6 * z), py + s * (57 * z + 6 * c)];
  return (
    <>
      {wrap(<WritingHand x={px} y={py} scale={s} rotate={n1(draai)} skin={skin} arm={0} hoek={-17} len={62} {...(potlood ? { pen: [PAL.yellow, PAL.yellowShade] as [string, string], tip: PAL.card, end: PAL.redLight } : {})} />)}
      <Tafelarm kind={kind} who={who} x={x} y={y} scale={k} side="r" elbow={E} to={[n1(W[0]), n1(W[1])]} sleeve={sleeve} />
    </>
  );
}

/** A child that writes: the left hand holds the book, the right one writes at (x, 109). Draw it after the book. */
export const KindSchrijft = ({ x, k, y, skin, sleeve }: { x: number; k: number; y: number; skin: [string, string]; sleeve: [string, string] }) => (
  <>
    <Rusthand x={x - 19.4} y={100} s={0.34} rotate={26} skin={skin} />
    <Tafelarm kind who="bram" x={x} y={y} scale={k} side="l" elbow={[x - 22.4, 91]} to={[x - 19, 99.5]} sleeve={sleeve} />
    <Schrijfarm kind who="bram" x={x} y={y} scale={k} elbow={[x + 25, 90.500]} pen={[x + 1, 109]} s={0.34} skin={skin} sleeve={sleeve} potlood />
  </>
);
