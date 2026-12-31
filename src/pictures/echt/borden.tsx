import type { ReactNode } from 'react';
import { Move, PAL } from '../kit';
import { teken } from './teken';

/**
 * Safety signs as they hang on a real work floor. Each one is laid next to the sign of ISO 7010 (its number is
 * in the comment): the shape, the colours and the symbol are those of the real sign (review of 26 December 2026).
 */

/** Yellow triangle with a black edge (W001; `heet` W017, `dood` W016), its middle at (x, y), 104 * s wide. */
export function Waarschuwing({ x, y, s, soort }: { x: number; y: number; s: number; soort?: 'heet' | 'dood' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 -46L46 34H-46Z" fill={PAL.yellowDark} stroke={PAL.yellowDark} strokeWidth="13" transform="translate(1 4)" />
      <path d="M0 -46L46 34H-46Z" fill={PAL.ink} stroke={PAL.ink} strokeWidth="13" />
      <path d="M0 -38L39 30H-39Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="3" />
      {soort === 'heet' ? (
        <path d="M-15 16Q-23 7 -15 0T-15 -16M0 16Q-8 7 0 0T0 -16M15 16Q7 7 15 0T15 -16M-20 25H20" fill="none" stroke={PAL.ink} strokeWidth="4.6" />
      ) : soort === 'dood' ? (
        <g>
          <path d="M-24 9L24 26M24 9L-24 26" stroke={PAL.ink} strokeWidth="4.4" />
          <path d="M-26 8a3 3 0 1 1 3 -2M26 8a3 3 0 1 0 -3 -2M-26 27a3 3 0 1 0 3 2M26 27a3 3 0 1 1 -3 2" fill={PAL.ink} stroke={PAL.ink} strokeWidth="2.6" />
          <path d="M0 -21C11 -21 17 -14 17 -5C17 1 14 5 9 7L8 17C5 21 -5 21 -8 17L-9 7C-14 5 -17 1 -17 -5C-17 -14 -11 -21 0 -21Z" fill={PAL.ink} stroke={PAL.yellow} strokeWidth="2" />
          <path d="M-7 -6a4.4 4.6 0 1 0 .1 0M7 -6a4.4 4.6 0 1 0 .1 0M0 4L-2.4 9H2.4ZM-4 13V17M0 13V18M4 13V17" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="1.2" />
        </g>
      ) : (
        <g fill={PAL.ink}>
          <path d="M-6 -17C-6 -24 6 -24 6 -17L3.6 10C3 13 -3 13 -3.6 10Z" />
          <circle cy="22" r="5.6" />
        </g>
      )}
    </g>
  );
}

/** A blue mandatory disc, radius r; the symbol in it is drawn in the 165 box of the real sign. */
function Gebod({ x, y, r, children }: { x: number; y: number; r: number; children: ReactNode }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <circle cx={x + 1} cy={y + 3} r={r} fill={PAL.blueShade} />
      <circle cx={x} cy={y} r={r} fill={PAL.blue} />
      <g transform={`translate(${x} ${y}) scale(${r / 84}) translate(-82.5 -84)`}>{children}</g>
    </g>
  );
}
const schelp = 'M44 50C34 50 29 56 29 64C19 68 15 76 16 87C17 100 22 107 30 110C35 118 45 119 49 112C52 104 45 98 45 88C45 78 52 72 52 64C52 54 50 50 44 50Z';
/** M003, wear ear protection: a head from the front with ear muffs on. */
export const gehoorBord = (x: number, y: number, r: number) => (
  <Gebod x={x} y={y} r={r}>
    <path d="M43 62C44 40 60 30 82.5 30S121 40 122 62V94C120 122 104 147 82.5 147S45 122 43 94Z" fill="none" stroke={PAL.white} strokeWidth="5.4" />
    <path d="M37 58C38 34 56 21 82.5 21S127 34 128 58" fill="none" stroke={PAL.white} strokeWidth="6" />
    <path d={schelp} fill={PAL.white} />
    <path d={schelp} fill={PAL.white} transform="translate(165 0) scale(-1 1)" />
  </Gebod>
);
/** M014, wear head protection: a head from the side with a hard hat. */
export const helmBord = (x: number, y: number, r: number) => (
  <Gebod x={x} y={y} r={r}>
    <path d="M22 65C25 59 32 59 36 57C39 31 58 16 84 16C112 16 134 36 134 65Z" fill={PAL.white} />
    <path d="M37 66V82L31 95C30 98 34 99 38 99V106Q36 110 40 113L39 118C39 122 42 123 47 123H57V140Q57 143 60 143H106Q109 143 110 140L116 118C125 108 130 98 130 82V68" fill="none" stroke={PAL.white} strokeWidth="5.4" />
    <circle cx="55" cy="78" r="5.4" fill={PAL.white} />
  </Gebod>
);

/** E001, emergency exit: a green man who runs through a white door. In a 157 box from (x, y), s its scale. */
export const vluchtman = (x: number, y: number, s: number) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" fill="none">
    <path d="M30 10H124V144H30Z" fill={PAL.white} />
    <path d="M1 73H30M124 113L139 118Q142 126 138 131H124" stroke={PAL.white} strokeWidth="11" />
    <circle cx="65" cy="33" r="11.5" fill={PAL.ok} />
    <path d="M66 56L88 56L82 92H60Z" fill={PAL.ok} stroke={PAL.ok} strokeWidth="9" />
    <path d="M68 55L50 73H31M88 55L98 57L111 74M66 90L49 134M78 91L90 113H122" stroke={PAL.ok} strokeWidth="13" />
  </g>
);

const persoon = 'M-13 9Q-13 0 -5 0H5Q13 0 13 9V35H7V13H6V66H1V38H-1V66H-6V13H-7V35H-13Z';
/** E007, evacuation assembly point: four arrows to a group of people. The plate is 72 wide, from (x, y). */
export const verzamelbord = (x: number, y: number) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="1" y="3" width="72" height="72" rx="2" fill={PAL.okShade} />
    <rect width="72" height="72" rx="2" fill={PAL.ok} />
    <g transform="scale(.4586)" fill={PAL.white}>
      {[0, 90, 180, 270].map((t) => <path key={t} d="M48 48H20L29 39L13 23L23 13L39 29L48 20Z" transform={`rotate(${t} 78.5 78.5)`} />)}
      <circle cx="78.5" cy="46" r="6.6" />
      {[64, 93].map((k) => <g key={k} transform={`translate(${k} 66)`}><circle cy="-10" r="7.4" /><path d={persoon} stroke={PAL.ok} strokeWidth=".8" /></g>)}
    </g>
  </g>
);

/** E011, eye wash: an eye over the spray of a fountain, the white cross. The spray moves up to the eye. */
export const oogdoucheBord = () => (
  <g>
    <rect x="13" y="15" width="96" height="96" rx="2" fill={PAL.okShade} />
    <rect x="12" y="12" width="96" height="96" rx="2" fill={PAL.ok} />
    <g transform="translate(12 12) scale(.6115)" fill={PAL.white}>
      <path d="M22 37C38 8 78 8 94 37C78 64 38 64 22 37Z" />
      <circle cx="58" cy="35" r="17" fill={PAL.ok} />
      <circle cx="58" cy="35" r="8" />
      <path d="M117 14H130V27H143V40H130V53H117V40H104V27H117Z" />
      <path d="M33 107H83C83 119 74 121 67 125V144H49V125C42 121 33 119 33 107Z" />
      <Move kind="from" dy={18}>
        {[0, 1, 2, 3, 4, 5].map((r) => Array.from({ length: 7 }, (_, k) => <circle key={`${r}${k}`} cx={58 + (k - 3) * (6.4 + r * 1.5)} cy={99 - r * 7.4 - Math.abs(k - 3) * r * 0.5} r="2.1" />))}
      </Move>
    </g>
  </g>
);

/** B7, the stop sign as it stands on the street: a red octagon, a white edge, the word STOP in white capitals. */
export const stopbord = teken('stopbord', (p) => {
  const acht = (r: number) => `M${Array.from({ length: 8 }, (_, i) => `${(240 + r * Math.cos(Math.PI * (i / 4 + 0.125))).toFixed(1)} ${(218 + r * Math.sin(Math.PI * (i / 4 + 0.125))).toFixed(1)}`).join('L')}Z`;
  p.p('M226 400H254V478H226Z', p.lin(226, 0, 254, 0, [0, '#7d8a92'], [0.35, '#eef2f4'], [1, '#59656d']));
  p.p(acht(214), '#8d9aa2', { t: 'translate(4 7)' }).p(acht(214), p.lin(60, 20, 420, 420, [0, '#ffffff'], [1, '#d3dade'])).p(acht(200), p.lin(60, 20, 420, 420, [0, '#d8352b'], [0.5, '#c4261e'], [1, '#a31a14']));
  // The letters, drawn as on the sign: narrow, thick capitals
  p.g('translate(240 220) scale(.9) translate(-241 -224)', () => {
    p.l('M126 184C122 160 72 158 72 188C72 218 128 212 128 246C128 278 74 276 70 250', '#ffffff', 21, { cap: 'butt' });
    p.l('M144 172H214M179 172V276', '#ffffff', 21, { cap: 'butt' });
    p.e(268, 218, 32, 47.5, 'none', { stroke: '#ffffff', sw: 21 });
    p.l('M338 276V172H366C414 172 414 232 366 232H338', '#ffffff', 21, { cap: 'butt' });
  });
  p.p('M118 32L362 32L240 210L30 306V130Z', '#ffffff', { o: 0.07 });
});
