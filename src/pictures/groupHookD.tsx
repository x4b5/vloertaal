import type { JSX, ReactNode } from 'react';
import { Calendar, CurveArrow } from './kitMeer';
import { QuestionMark, PAL, Shade, Shine } from './kit';
import { Bubble, HardHat } from './kitMeer';
import { Bust } from './bust';
import { Vest } from './gear';

/**
 * Memory pictures (Word.picture 'hook'), batch D of 12 December 2026: words that were abstract
 * (picture: false) but have one plain scene from working life to hang the word on (the owner: "maak
 * zelf de afweging"). See docs/tekenstijl.md "Geheugenplaatjes" and group34.tsx.
 */

/** A sheet of paper with a shadow under it, as the contracts and forms of the app. */
function Sheet({ x, y, w, h, rot = 0, children }: { x: number; y: number; w: number; h: number; rot?: number; children?: ReactNode }) {
  return (
    <g transform={rot ? `rotate(${rot} ${x + w / 2} ${y + h / 2})` : undefined}>
      <rect x={x} y={y + 4} width={w} height={h} rx="5" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[x + w + 4, y + h / 2, 12, h]}>
        <rect x={x} y={y} width={w} height={h} rx="5" fill={PAL.paper} />
      </Shade>
      {children}
    </g>
  );
}

/** A sand timer (an hourglass), centred on (cx, cy), `s` = 1 is 28 tall: most of the sand has run down. */
function SandTimer({ cx, cy, s = 1, color = PAL.white, sand = PAL.yellowLight }: { cx: number; cy: number; s?: number; color?: string; sand?: string }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-8 -11L8 -11L1.6 0L8 11L-8 11L-1.6 0Z" fill="none" stroke={color} strokeWidth="2.6" />
      <path d="M-4.6 -6.6H4.6L0.8 -1.6H-0.8Z" fill={sand} />
      <path d="M0 -1V6" stroke={sand} strokeWidth="1.4" />
      <path d="M-6.4 9.6Q0 3.6 6.4 9.6Z" fill={sand} />
      <path d="M-11 -14H11M-11 14H11" stroke={color} strokeWidth="3.4" />
    </g>
  );
}

const COL = (d: number) => 22 + d * 12.6;

export default {
  // "de wijziging": the change (in the roster) — the week roster on the wall; in Bram's row (the orange
  // one, as in "het weekrooster") one shift has moved: a dashed box where it was, an arrow to its new day.
  'w.wijziging': () => (
    <g strokeLinejoin="round" strokeLinecap="round" transform="translate(0 12)">
      <rect x="10" y="12" width="100" height="76" rx="3" fill={PAL.paperShade} transform="translate(0 3)" />
      <rect x="10" y="12" width="100" height="76" rx="3" fill={PAL.white} />
      {Array.from({ length: 7 }, (_, d) => (
        <rect key={d} x={COL(d)} y="18" width="10" height="7" rx="1" fill={d > 4 ? PAL.steel : PAL.slate} />
      ))}
      {/* A colleague's row */}
      <circle cx="16.5" cy="38" r="3.6" fill={PAL.steel} />
      {Array.from({ length: 7 }, (_, d) => (
        <rect key={d} x={COL(d)} y="33" width="10" height="10" rx="1.4" fill={[0, 1, 2, 5].includes(d) ? PAL.blueLight : PAL.paperShade} />
      ))}
      {/* Bram's row, marked */}
      <rect x="12" y="50" width="96" height="16" rx="2" fill={PAL.yellowLight} />
      <circle cx="16.5" cy="58" r="3.6" fill={PAL.orange} />
      {Array.from({ length: 7 }, (_, d) =>
        d === 1 ? (
          <rect key={d} x={COL(d) + 0.8} y="53.8" width="8.4" height="8.4" rx="1.4" fill={PAL.white} stroke={PAL.slate} strokeWidth="2" strokeDasharray="3 2.2" />
        ) : (
          <rect key={d} x={COL(d)} y="53" width="10" height="10" rx="1.4" fill={[0, 2, 4].includes(d) ? PAL.orange : d === 5 ? PAL.orange : PAL.paperShade} />
        ),
      )}
      {/* The arrow under the row: from the old day to the new one */}
      <CurveArrow from={[COL(1) + 5, 70]} to={[COL(5) + 5, 70]} bend={-16} color={PAL.sky} width={5.4} head={10} />
    </g>
  ),

  // "beschikbaar": available (you can work then) — Bram puts his hand up next to the week's calendar,
  // where one day is marked: that day he can come and work.
  'w.beschikbaar': () => (
    <g>
      <Calendar x={60} y={12} w={56} h={56} mark={6} header={PAL.orange} headerShade={PAL.orangeShade} />
      <Bust who="bram" x={36} y={124} scale={0.62} expr="joy" bold reach={[{ side: 'r', x: 68, y: 76, rotate: 6, scale: 0.6, elbow: [72, 99] }]} />
    </g>
  ),

  // "aanvragen": to ask for (leave, with a form) — Bram hands Henk a form with a calendar on it, and
  // asks (the question mark): may I have these days?
  'w.aanvragen': () => (
    <g>
      <g transform="translate(-15 -28) scale(1.25)">
        <Bust who="henk" x={92} y={124} scale={0.56} flip bold />
        <Bust who="bram" x={28} y={124} scale={0.56} talk bold reach={[{ side: 'r', pose: 'vel', x: 56, y: 104, rotate: 10, scale: 0.5, elbow: [52, 128], keep: true, hold: (
          <Sheet x={46} y={48} w={30} h={40} rot={6}>
            <rect x="51" y="53" width="20" height="16" rx="1.4" fill={PAL.white} />
            <rect x="51" y="53" width="20" height="5" rx="1.4" fill={PAL.green} />
            <circle cx="65" cy="64" r="2.6" fill={PAL.green} />
            <path d="M54 63.5H59M54 65.5H58" stroke={PAL.mist} strokeWidth="1.6" />
            <path d="M51 75H70M51 81H64" stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
          </Sheet>
        ) }]} />
      </g>
      <g transform="translate(14 0) scale(0.85)">
        <Bubble x={6} y={8} w={34} h={28} naar={[22.1, 99.4, 30.2]}>
          <QuestionMark x={23} y={22} size={22} color={PAL.sky} />
        </Bubble>
      </g>
    </g>
  ),

  // "tijdelijk": temporary — the signed contract of "het vaste contract", but its badge is a sand timer:
  // the work is for a while, its time runs out.
  'w.tijdelijk': () => (
    <g strokeLinejoin="round">
      <g transform="rotate(-4 50 58)">
        <rect x="16" y="14" width="66" height="90" rx="5" fill={PAL.mist} />
        <Shade color={PAL.paperShade} opacity={1} at={[86, 60, 12, 92]}>
          <rect x="16" y="10" width="66" height="90" rx="5" fill={PAL.paper} />
        </Shade>
        <path d="M26 22H56" stroke={PAL.navy} strokeWidth="4.6" strokeLinecap="round" />
        <path d="M26 33H72M26 41H66M26 49H72M26 57H60" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
        <path d="M28 86c3 -10 6 -12 7 -6s-4 9 1 6 5 -9 8 -6 2 7 6 3 4 -5 7 -2" fill="none" stroke={PAL.navy} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M26 91H60" stroke={PAL.steel} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <circle cx="82" cy="78" r="24" fill={PAL.orangeShade} transform="translate(0 3)" />
      <circle cx="82" cy="78" r="24" fill={PAL.orange} />
      <SandTimer cx={82} cy={78} s={1.15} />
      <Shine d="M64 70A19 19 0 0 1 74 59" width={3} opacity={0.4} />
    </g>
  ),

  // "vrij": free, not working — the vest and the hard hat hang on their hook, and the sun is out: today
  // Amina does not work.
  'w.vrij': () => (
    <g>
      <rect x="6" y="20" width="56" height="7" rx="2" fill={PAL.wood} />
      <rect x="6" y="25" width="56" height="2" fill={PAL.woodShade} />
      <path d="M22 26V34M46 26V34" stroke={PAL.steelDark} strokeWidth="3.4" strokeLinecap="round" />
      <Vest x={22} y={32} s={0.42} />
      <HardHat x={46} y={50} s={0.34} />
      <circle cx="96" cy="24" r="12" fill={PAL.yellow} />
      <path d="M96 4V8M96 40V44M76 24H80M112 24H116M82 10L85 13M107 35L110 38M110 10L107 13M85 35L82 38" stroke={PAL.yellow} strokeWidth="3.4" strokeLinecap="round" />
      <Bust who="amina" bare trui={[PAL.red, PAL.redShade]} x={78} y={128} scale={0.73} expr="joy" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
