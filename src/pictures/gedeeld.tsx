import { type CharacterId } from '../components/Characters';
import { type Expr } from '../components/Faces';
import { EuroSign } from './beeld2/lening';
import { blok, type Teken } from './echt/teken';
import { HardHat } from './gear';
import { Move, PAL, Shade, Shine } from './kit';
import { Calendar } from './kitMeer';
import { Kop } from './leven/kop';
import { Children, cloneElement, isValidElement, type JSX, type ReactElement, type ReactNode } from 'react';

/** Pieces that more than one picture draws in exactly the same way: here once, so the app carries them once. */

/** The same drawing standing still: a moving part (Move) drawn where it ends, as a plain group. */
export function still(node: ReactNode): ReactNode {
  if (Array.isArray(node)) return Children.map(node, still);
  if (!isValidElement(node)) return node;
  const el = node as ReactElement<{ children?: ReactNode }>;
  if (el.type === Move) return <g>{still(el.props.children)}</g>;
  return el.props.children === undefined ? el : cloneElement(el, undefined, still(el.props.children));
}

/** The crossroads of "rechtdoor": the road ahead in perspective and a cross road from side to side. */
export function Crossroads() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 42H45.3L55 12H65L74.7 42H110V62H81.1L96 108H24L38.9 62H10Z" fill={PAL.mist} />
      <path d="M10 62H38.9L37.6 66H10ZM81.1 62H110V66H82.4Z" fill={PAL.line} />
      {/* White lane marks down the middle of each road */}
      <path d="M60 104V94M60 86V78M60 34V28M60 22V18M14 52H22M30 52H38M82 52H90M98 52H106" fill="none" stroke={PAL.white} strokeWidth="2.4" />
      <path d="M24 108L38.9 62M45.3 42L55 12M96 108L81.1 62M74.7 42L65 12M10 42H45.3M74.7 42H110M10 62H38.9M81.1 62H110" fill="none" stroke={PAL.steel} strokeWidth="2" />
    </g>
  );
}

/** The clipboard of "de checklist", larger: three jobs; the middle one is `mid`. */
export function List({ mid }: { mid: 'cross' | 'empty' }) {
  const rows = [34, 58, 82];
  return (
    <g strokeLinejoin="round">
      <rect x="53" y="16" width="56" height="92" rx="5" fill={PAL.slateDark} transform="translate(2.5 2.5)" />
      <rect x="53" y="16" width="56" height="92" rx="5" fill={PAL.slate} />
      <rect x="58" y="22" width="47" height="81" rx="2.5" fill={PAL.paperShade} />
      <rect x="58" y="22" width="45" height="79" rx="2.5" fill={PAL.white} />
      {rows.map((y, i) => (
        <g key={y}>
          <rect x="62" y={y} width="16" height="16" rx="2.5" fill={PAL.white} stroke={PAL.line} strokeWidth="2.4" />
          {i !== 1 && <path d={`M64.5 ${y + 8}L69.5 ${y + 13.5}L80 ${y - 2.5}`} fill="none" stroke={PAL.blue} strokeWidth="4.2" strokeLinecap="round" />}
          {i === 1 && mid === 'cross' && <path d={`M65.5 ${y + 3.5}L74.5 ${y + 12.5}M74.5 ${y + 3.5}L65.5 ${y + 12.5}`} stroke={PAL.red} strokeWidth="4.2" strokeLinecap="round" />}
          <path d={`M84 ${y + 8}H${i === 1 ? 94 : 98}`} stroke={PAL.line} strokeWidth="3.2" strokeLinecap="round" />
        </g>
      ))}
      <rect x="69" y="11" width="24" height="10" rx="3" fill={PAL.steel} />
      <rect x="74" y="14.5" width="14" height="3.4" rx="1.5" fill={PAL.slate} />
      <Shine d="M56 24V42" width={2.2} opacity={0.4} />
    </g>
  );
}

/** The job card of "de werkzoekende" and "werkloos": a sheet with the hard hat on top and two
 *  lines; (x, y) = top left, 28 x 32 at s 1. */
export function JobCard({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="0" y="3" width="28" height="32" rx="2" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[32, 16, 8, 32]}>
        <rect x="0" y="0" width="28" height="32" rx="2" fill={PAL.paper} />
      </Shade>
      <HardHat x={14} y={16} s={0.22} />
      <path d="M6 23h16M6 28h11" stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

/** A wooden pallet seen from the front, `w` wide, standing on y + 12. */
export function PalletFront({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <g>
      <rect x={x} y={y + 3} width={w} height="6" fill={PAL.brown} opacity=".85" />
      <rect x={x} y={y} width={w} height="4" rx="1.5" fill={PAL.card} />
      {[x, x + w / 2 - 3.5, x + w - 7].map((bx) => <rect key={bx} x={bx} y={y + 3} width="7" height="6" fill={PAL.cardShade} />)}
      <rect x={x} y={y + 8} width={w} height="4" rx="1.5" fill={PAL.card} />
    </g>
  );
}

/** A map pin, its point at (x, y), `s` tall. */
export function Pin({ x, y, s }: { x: number; y: number; s: number }) {
  const d = 'M60 52C52 42 45 34 45 26A15 15 0 0 1 75 26C75 34 68 42 60 52Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s / 41}) translate(-60 -52)`}>
      <path d={d} fill={PAL.redShade} transform="translate(1.5 2)" />
      <path d={d} fill={PAL.red} />
      <circle cx="60" cy="26" r="6" fill={PAL.white} />
    </g>
  );
}

/** The landscape photo of "de foto" (sun, hills) in a white print; (x, y) = top left. */
export function Photo({ x, y, w, h, rot = 0 }: { x: number; y: number; w: number; h: number; rot?: number }) {
  const b = 3;
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
      <rect x={x + 1.5} y={y + 2.5} width={w} height={h} rx="2" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.white} />
      <rect x={x + b} y={y + b} width={w - 2 * b} height={h - 2 * b} rx="1" fill={PAL.ice} />
      <circle cx={x + w * 0.68} cy={y + h * 0.32} r={h * 0.13} fill={PAL.yellow} />
      <path d={`M${x + b} ${y + h * 0.72}Q${x + w * 0.3} ${y + h * 0.42} ${x + w * 0.55} ${y + h * 0.66}Q${x + w * 0.75} ${y + h * 0.52} ${x + w - b} ${y + h * 0.64}V${y + h - b}H${x + b}Z`} fill={PAL.green} />
    </g>
  );
}

/** A magnifying glass: the lens centred on (cx, cy), radius r, the handle to the bottom right. */
export function Magnifier({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const k = r * 0.707;
  return (
    <g strokeLinecap="round">
      <path d={`M${cx + k + 2} ${cy + k + 2}L${cx + k + 16} ${cy + k + 16}`} stroke={PAL.slateDark} strokeWidth="8" />
      <path d={`M${cx + k + 2} ${cy + k + 2}L${cx + k + 15} ${cy + k + 15}`} stroke={PAL.slate} strokeWidth="6" />
      <circle cx={cx} cy={cy} r={r} fill="#e3f5ff" opacity=".55" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={PAL.slate} strokeWidth="4.4" />
      <path d={`M${cx - r * 0.6} ${cy - r * 0.25}A${r * 0.65} ${r * 0.65} 0 0 1 ${cx - r * 0.2} ${cy - r * 0.62}`} fill="none" stroke={PAL.white} strokeWidth="2.6" opacity=".8" />
    </g>
  );
}

/** A bead of sweat, its tip at (x, y). */
export function Sweat({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0Q6 9 6 13A6 6 0 0 1 -6 13Q-6 9 0 0Z" fill={PAL.ice} />
      <path d="M-2.5 12.5A3 3 0 0 0 -1 15" fill="none" stroke={PAL.white} strokeWidth="1.8" strokeLinecap="round" opacity=".8" />
    </g>
  );
}

/** A padlock, bottom-middle of the body at (x, y), body `w` wide. */
export function Padlock({ x, y, w = 26 }: { x: number; y: number; w?: number }) {
  const h = w * 0.82;
  return (
    <g>
      <path d={`M${x - w * 0.3} ${y - h}V${y - h - w * 0.28}A${w * 0.3} ${w * 0.3} 0 0 1 ${x + w * 0.3} ${y - h - w * 0.28}V${y - h}`} fill="none" stroke={PAL.steel} strokeWidth={w * 0.16} />
      <Shade color={PAL.yellowShade} opacity={1} at={[x + w * 0.6, y - h / 2, w * 0.3, h]}>
        <rect x={x - w / 2} y={y - h} width={w} height={h} rx={w * 0.16} fill={PAL.yellow} />
      </Shade>
      <circle cx={x} cy={y - h * 0.58} r={w * 0.1} fill={PAL.slateDark} />
      <rect x={x - w * 0.045} y={y - h * 0.58} width={w * 0.09} height={h * 0.3} rx={w * 0.04} fill={PAL.slateDark} />
    </g>
  );
}

/** The handheld scanner of "de scanner" (group4), small: yellow body, dark front, a screen with two lines. */
export function Scanner({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Shade color={PAL.yellowShade} opacity={1} at={[24, 30, 6, 30]}>
        <rect x="0" y="0" width="24" height="34" rx="5" fill={PAL.yellow} />
      </Shade>
      <rect x="2.6" y="2.6" width="18.8" height="29" rx="3.6" fill={PAL.slate} />
      <rect x="5" y="5.6" width="14" height="11" rx="1.4" fill={PAL.ice} />
      <path d="M7.4 9.4H16M7.4 13H13.4" stroke={PAL.sky} strokeWidth="1.6" strokeLinecap="round" />
      <rect x="8" y="20" width="8" height="4" rx="1" fill={PAL.yellow} />
      <rect x="9" y="-3" width="6" height="4" rx="1" fill={PAL.red} />
    </g>
  );
}

/**
 * The form of l.forms (the sheet of "invullen": a depth edge, a navy title bar, label lines over
 * tinted fields). The same sheet in "het verplichte veld", "de postcode" and "de hoofdletters": only
 * the one field that is the word changes.
 */
export function FormSheet({ children }: { children?: JSX.Element }) {
  return (
    <g>
      <rect x="10" y="16" width="76" height="92" rx="4" fill={PAL.paperShade} />
      <rect x="10" y="12" width="76" height="92" rx="4" fill={PAL.white} />
      <rect x="18" y="20" width="32" height="7" rx="2" fill={PAL.navy} />
      {children}
    </g>
  );
}

/** A five-pointed star centred on (cx, cy), outer radius r. */
export function star(cx: number, cy: number, r: number) {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const k = i % 2 ? r * 0.46 : r;
    p.push(`${(cx + Math.cos(a) * k).toFixed(1)} ${(cy + Math.sin(a) * k).toFixed(1)}`);
  }
  return `M${p.join('L')}Z`;
}

/** The rolled diploma of "het diploma" (group13), without the cap: a paper roll with a red ribbon. */
export function Scroll() {
  return (
    <g>
      <rect x="16" y="70" width="92" height="22" rx="11" fill={PAL.paperShade} />
      <rect x="16" y="68" width="92" height="22" rx="11" fill={PAL.paper} />
      <rect x="16" y="82" width="92" height="8" rx="4" fill={PAL.paperShade} />
      <ellipse cx="104" cy="79" rx="6" ry="11" fill={PAL.mist} />
      <ellipse cx="104" cy="79" rx="2.6" ry="5" fill={PAL.steel} />
      <rect x="56" y="66" width="10" height="26" fill={PAL.red} />
      <path d="M60 90L52 106L58 103L61 108L64 92Z" fill={PAL.redShade} />
      <path d="M62 90L70 104L64 102L62 108Z" fill={PAL.red} />
    </g>
  );
}

/** The green call button with a white handset, centred on (cx, cy). */
export function CallButton({ cx, cy, r = 11, color = PAL.ok }: { cx: number; cy: number; r?: number; color?: string }) {
  const s = r / 11;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={color} />
      <g transform={`translate(${cx} ${cy}) scale(${s}) rotate(-45)`}>
        <path d="M-6 -3Q0 3 6 -3" fill="none" stroke={PAL.white} strokeWidth="3" strokeLinecap="round" />
        <rect x="-9" y="-6" width="5.4" height="6" rx="2" fill={PAL.white} transform="rotate(30 -6 -3)" />
        <rect x="3.6" y="-6" width="5.4" height="6" rx="2" fill={PAL.white} transform="rotate(-30 6 -3)" />
      </g>
    </g>
  );
}

/** A white envelope seen from the front, its flap as a V; (x, y) = top left. */
export function Envelope({ x, y, w, h, rot = 0 }: { x: number; y: number; w: number; h: number; rot?: number }) {
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`} strokeLinejoin="round">
      <rect x={x} y={y + 3} width={w} height={h} rx="2" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.white} />
      <path d={`M${x + 2} ${y + 2}L${x + w / 2} ${y + h * 0.58}L${x + w - 2} ${y + 2}`} fill="none" stroke={PAL.mist} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  );
}

export const raam = (p: Teken, x: number, y: number, w: number, h: number, n = 2) => {
  p.p(blok(x - 4, y - 4, w + 8, h + 8, 1), '#f3f5f6').p(blok(x, y, w, h), p.lin(x, y, x + w, y + h, [0, '#cfe9f6'], [0.5, '#7fb4cf'], [1, '#3e6e88'])).p(`M${x} ${y + h}V${y + h * 0.4}L${x + w * 0.6} ${y}H${x + w * 0.9}L${x} ${y + h}Z`, '#ffffff', { o: 0.3 });
  for (let i = 1; i < n; i++) p.l(`M${x + (w * i) / n} ${y}V${y + h}`, '#f3f5f6', 4);
};

/**
 * The leave family (memory pictures, 'hook'): the calendar of "het verlof" (green, a day marked) top
 * left, and beside it the one thing you take the leave for. Only that thing changes between
 * calamiteitenverlof, ouderschapsverlof, zorgverlof and geboorteverlof.
 */
export const LeaveCalendar = () => (
  <g transform="translate(8 14) scale(0.68)">
    <Calendar x={0} y={0} mark={5} header={PAL.green} />
  </g>
);

/** A coin that is not there: only its dashed outline and a faint euro sign (dashed = not (yet) there, docs/tekenstijl.md). */
export function NoCoin({ cx, cy, r, fill = 'none' }: { cx: number; cy: number; r: number; fill?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={PAL.steel} strokeWidth={Math.max(2, r * 0.2)} strokeDasharray={`${(r * 0.42).toFixed(1)} ${(r * 0.36).toFixed(1)}`} strokeLinecap="round" />
      <g opacity=".7"><EuroSign cx={cx} cy={cy} s={r * 0.44} color={PAL.steel} /></g>
    </g>
  );
}

/** A cast head on custom clothes, in the kit's 120 x 134 bust box. */
export function Person({ who, torso, x = 60, y = 110, scale = 0.7, expr = 'neutral', flip = false }: {
  who: CharacterId; torso: ReactNode; x?: number; y?: number; scale?: number; expr?: Expr; flip?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale}) translate(-60 -134)`}>
      {torso}
      <Kop who={who} expr={expr} />
    </g>
  );
}

/** The round belly of a pregnant woman, inside a `Figure`: `k` is how far it comes out (1 = nearly due). One line from the chest to the hem. */
export const Babybuik = ({ k = 1 }: { k?: number }) => {
  const x = (v: number) => Math.round((6 + v * k) * 10) / 10;
  return (
    <>
      <path d={`M4 -69C${x(4)} -67 ${x(11)} -63.6 ${x(14.4)} -58C${x(17.4)} -52.4 ${x(16)} -45.6 ${x(9)} -42.6C${x(4)} -41.2 4 -41.6 -2 -42L-2 -62Z`} fill={PAL.green} />
      <path d={`M${x(12)} -61.600C${x(16)} -57.400 ${x(17.4)} -52.4 ${x(14.8)} -47.600C${x(12)} -42.6 ${x(4)} -41.2 0 -41.9C${x(4)} -44 ${x(10)} -46.6 ${x(12)} -51.6C${x(13)} -55 ${x(12.8)} -58.6 ${x(12)} -61.600Z`} fill={PAL.greenShade} opacity=".6" />
      {k > 0.3 && <path d={`M${x(3)} -64.6Q${x(8)} -62.6 ${x(10)} -58.4`} fill="none" stroke="#8ccb98" strokeWidth="1.600" strokeLinecap="round" opacity=".55" />}
    </>
  );
};
