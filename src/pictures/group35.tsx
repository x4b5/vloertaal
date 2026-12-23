import type { JSX } from 'react';
import { Arrow, Box, Ground, Motion, Move, PAL, Shade, Shine } from './kit';
import { Figure as CastFigure } from './bust';

/**
 * Word pictures, group 35 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * Two new lessons (the owner's plan, phase 2, 4 November 2026):
 *  - "Getallen" (l.counting): each number as a yellow label with its digits, as on a rack, a box
 *    or a location in a warehouse. A number cannot be shown without its digits, so these are
 *    drawn on purpose (as 🔢 e.cijfers in group30 is): at work the learner sees "47" and hears
 *    "zevenenveertig". The six labels look the same apart from the digits, so a picture choice
 *    (13 or 30?) is decided by the number alone.
 *  - "Brandalarm en ontruimen" (l.alarm): the alarm bell, the escape route, the stairs, the
 *    assembly point and the fire extinguisher ("ontruimen" has no still picture: since 5 November
 *    2026 a moving one on its intro card only, `picture: 'motion'`).
 */

/** The strokes of a digit, centred on (0, 0): about 18 wide and 26 tall (as in e.cijfers). */
const DIGIT: Readonly<Record<string, string>> = {
  '0': 'M0 -13Q9 -13 9 0Q9 13 0 13Q-9 13 -9 0Q-9 -13 0 -13Z',
  '1': 'M-5 -8L2 -13V13',
  '2': 'M-8 -6Q-8 -13 0 -13Q8 -13 8 -6Q8 -1 -9 13H9',
  '3': 'M-8 -13H7L-1 -2Q9 -2 9 5Q9 13 0 13Q-6 13 -9 9',
  '4': 'M4 13V-13L-9 5H10',
  '5': 'M7 -13H-6L-8 -1Q-4 -4 1 -4Q9 -4 9 4.5Q9 13 0 13Q-6 13 -9 9',
  '6': 'M6 -12Q3 -13 0 -13Q-9 -13 -9 2Q-9 13 0 13Q9 13 9 4.5Q9 -4 0 -4Q-6 -4 -9 1',
  '7': 'M-9 -13H9L-2 13',
  '8': 'M0 -1Q-8 -1 -8 -7Q-8 -13 0 -13Q8 -13 8 -7Q8 -1 0 -1Q-9 -1 -9 6Q-9 13 0 13Q9 13 9 6Q9 -1 0 -1Z',
  '9': 'M9 -4Q9 4 0 4Q-9 4 -9 -4.5Q-9 -13 0 -13Q9 -13 9 -4V3Q9 13 0 13Q-5 13 -8 10',
};

/** A yellow label with a number in big dark digits (two digits; three or four a little smaller). */
export function NumberLabel({ digits }: { digits: string }) {
  const gap = [34, 34, 34, 29, 22][digits.length] ?? 34;
  const size = [1.55, 1.55, 1.55, 1.3, 0.98][digits.length] ?? 1.55;
  const x0 = 60 - ((digits.length - 1) * gap) / 2;
  return (
    <g>
      <rect x="12" y="34" width="96" height="62" rx="10" fill={PAL.yellowShade} />
      <Shade color={PAL.yellowShade} opacity={0.75} at={[114, 62, 16, 40]}>
        <rect x="12" y="30" width="96" height="62" rx="10" fill={PAL.yellow} />
      </Shade>
      {[...digits].map((d, i) => (
        <path
          key={i}
          d={DIGIT[d]}
          transform={`translate(${x0 + i * gap} 61) scale(${size})`}
          fill="none"
          stroke={PAL.ink}
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      <Shine d="M20 46Q20 38 28 38" color={PAL.yellowShine} width={4} opacity={0.9} />
    </g>
  );
}

/** One person on a sign, seen from the front: a head and round shoulders, in white. */
function Figure({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={PAL.white}>
      <circle cx="0" cy="-15" r="5.5" />
      <path d="M-8 12V-1Q-8 -7 0 -7Q8 -7 8 -1V12Z" />
    </g>
  );
}

export default {
  // "één" … "twintig": the numbers of "Basis" (u.basis, 5 December 2026), each on its own label as
  // the numbers of l.counting below (a single digit in the middle of the label).
  'w.een': () => <NumberLabel digits="1" />,
  'w.twee': () => <NumberLabel digits="2" />,
  'w.drie': () => <NumberLabel digits="3" />,
  'w.vier': () => <NumberLabel digits="4" />,
  'w.vijf': () => <NumberLabel digits="5" />,
  'w.zes': () => <NumberLabel digits="6" />,
  'w.zeven': () => <NumberLabel digits="7" />,
  'w.acht': () => <NumberLabel digits="8" />,
  'w.negen': () => <NumberLabel digits="9" />,
  'w.tien': () => <NumberLabel digits="10" />,
  'w.elf': () => <NumberLabel digits="11" />,
  'w.twaalf': () => <NumberLabel digits="12" />,
  'w.veertien': () => <NumberLabel digits="14" />,
  'w.vijftien': () => <NumberLabel digits="15" />,
  'w.zestien': () => <NumberLabel digits="16" />,
  'w.achttien': () => <NumberLabel digits="18" />,
  'w.negentien': () => <NumberLabel digits="19" />,
  'w.twintig': () => <NumberLabel digits="20" />,

  // "veel" (u.basis, a memory picture on its intro card only, `picture: 'hook'`): a high pile of
  // boxes, three, two and one, as in a warehouse. It does not say "veel" on its own (it could be
  // "de dozen"), so it is never in a picture choice.
  'w.veel': () => (
    <g>
      <Ground cx={60} cy={108} rx={48} ry={5} />
      {[14, 42, 70].map((x) => <Box key={`a${x}`} x={x} y={84} w={26} h={22} depth={8} />)}
      {[28, 56].map((x) => <Box key={`b${x}`} x={x} y={62} w={26} h={22} depth={8} />)}
      <Box x={42} y={40} w={26} h={22} depth={8} />
    </g>
  ),

  // "dertien" … "vierenzeventig": the numbers of l.counting, each on its own label.
  'w.dertien': () => <NumberLabel digits="13" />,
  'w.dertig': () => <NumberLabel digits="30" />,
  'w.zeventien': () => <NumberLabel digits="17" />,
  'w.zeventig': () => <NumberLabel digits="70" />,
  'w.zevenenveertig': () => <NumberLabel digits="47" />,
  'w.vierenzeventig': () => <NumberLabel digits="74" />,

  // "het alarm": the fire alarm — a red alarm bell on its bracket, ringing (curved lines on both
  // sides). Red and on a wall, so it is not the blue bike bell of "de bel".
  'w.alarm': () => (
    <g>
      <rect x="54" y="14" width="12" height="24" rx="3" fill={PAL.slate} />
      <rect x="44" y="12" width="32" height="8" rx="4" fill={PAL.steel} />
      <circle cx="60" cy="92" r="7" fill={PAL.slate} />
      <Shade color={PAL.redShade} opacity={1} at={[90, 62, 14, 34]}>
        <path d="M30 82Q30 34 60 34Q90 34 90 82Z" fill={PAL.red} />
      </Shade>
      <rect x="24" y="78" width="72" height="10" rx="5" fill={PAL.redShade} />
      <Shine d="M38 70Q38 50 52 42" width={4.5} opacity={0.65} />
      <path d="M22 48Q14 60 22 72M14 40Q4 60 14 80M98 48Q106 60 98 72M106 40Q116 60 106 80" fill="none" stroke={PAL.red} strokeWidth="4.2" strokeLinecap="round" />
    </g>
  ),

  // "de vluchtroute": the escape route (style B, 2 December 2026) — a green route marked on the floor,
  // with white arrows, that turns and runs to an open door with the green exit sign over it. A
  // straight band with a square turn, no rounded tube. (The emergency exit itself is the green sign of
  // group3; "ontruimen" is the people going out.)
  'w.vluchtroute': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The wall with the open door and its frame */}
      <Shade color={PAL.steel} opacity={0.45} at={[112, 56, 8, 44]}>
        <rect x="80" y="14" width="30" height="80" rx="1.5" fill={PAL.mist} />
      </Shade>
      <rect x="86" y="36" width="20" height="58" rx="1" fill={PAL.slate} />
      <path d="M86 36L78 40V92L86 94Z" fill={PAL.paperShade} />
      {/* The green exit sign over the door: an arrow into a doorway */}
      <rect x="84" y="18" width="24" height="13" rx="1.5" fill={PAL.ok} />
      <path d="M88 24.5H96" stroke={PAL.white} strokeWidth="2.6" />
      <path d="M95 21L99 24.5L95 28Z" fill={PAL.white} stroke={PAL.white} strokeWidth="1.2" />
      <path d="M101 28V21H105V28" fill="none" stroke={PAL.white} strokeWidth="1.8" />
      {/* The route on the floor: up from the bottom, then right to the door */}
      <path d="M18 108V66Q18 62 22 62H86V80H38V108Z" fill={PAL.okShade} transform="translate(0 3)" />
      <path d="M18 108V66Q18 62 22 62H86V80H38V108Z" fill={PAL.ok} />
      <g fill="none" stroke={PAL.white} strokeWidth="4.4">
        <path d="M22 99L28 93L34 99" />
        <path d="M22 84L28 78L34 84" />
        <path d="M48 65L54 71L48 77" />
        <path d="M64 65L70 71L64 77" />
      </g>
    </g>
  ),

  // "de trap": the stairs — grey steps going up to the right, yellow edges, a handrail.
  'w.trap': () => (
    <g>
      <Ground cx={60} cy={106} rx={48} ry={4} />
      <path d="M22 67V92M92 15V36" stroke={PAL.steel} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M18 70L96 12" stroke={PAL.steel} strokeWidth="5" strokeLinecap="round" />
      <Shade color={PAL.steel} opacity={0.5} at={[114, 72, 20, 60]}>
        <path d="M12 106V92H31V78H50V64H69V50H88V36H108V106Z" fill={PAL.mist} />
      </Shade>
      <path d="M12 92H31M31 78H50M50 64H69M69 50H88M88 36H108" stroke={PAL.yellow} strokeWidth="4.5" strokeLinecap="round" />
    </g>
  ),

  // "de verzamelplaats": the assembly point — the green sign of ISO 7010 (E007) on its post: people
  // standing together in the middle, white arrows from the corners pointing at them. The safety green
  // of the other green signs (style B: PAL.ok, small corners).
  'w.verzamelplaats': () => (
    <g>
      <Ground cx={60} cy={106} rx={20} ry={3.5} />
      <rect x="56" y="76" width="8" height="30" rx="2" fill={PAL.steel} />
      <rect x="16" y="18" width="88" height="62" rx="3" fill={PAL.okShade} />
      <rect x="16" y="14" width="88" height="62" rx="3" fill={PAL.ok} />
      <Figure x={46} y={54} s={0.9} />
      <Figure x={60} y={52} />
      <Figure x={74} y={54} s={0.9} />
      <Arrow from={[24, 21]} to={[33, 30]} color={PAL.white} width={3.6} head={6} />
      <Arrow from={[96, 21]} to={[87, 30]} color={PAL.white} width={3.6} head={6} />
      <Arrow from={[24, 69]} to={[33, 60]} color={PAL.white} width={3.6} head={6} />
      <Arrow from={[96, 69]} to={[87, 60]} color={PAL.white} width={3.6} head={6} />
    </g>
  ),

  // "ontruimen": to evacuate — round 8 (5 December 2026): a big green emergency-exit sign (a white
  // arrow into a white door) over the open exit on the right, and a stream of three colleagues one
  // behind the other walking out through it: everyone leaves the building. A moving picture
  // (`picture: 'motion'`, docs/tekenstijl.md "Beweging"): on the intro card they walk towards the
  // door. Standing still it would look like "de nooduitgang" or "de verzamelplaats" of the same
  // lesson, so it is only on the intro card.
  // On the intro card it plays once and slowly (it happens once: they leave the building).
  'w.ontruimen': () => (
    <g>
      <Ground cx={58} cy={106} rx={54} ry={3.5} />
      {/* The open exit on the right, and the big green sign over it */}
      <rect x="84" y="40" width="26" height="66" rx="1.6" fill={PAL.paperShade} />
      <rect x="88" y="44" width="18" height="62" fill={PAL.slate} />
      <rect x="10" y="8" width="100" height="26" rx="2" fill={PAL.okShade} transform="translate(0 2.5)" />
      <rect x="10" y="8" width="100" height="26" rx="2" fill={PAL.ok} />
      <Arrow from={[22, 21]} to={[74, 21]} color={PAL.white} width={6} head={11} />
      <rect x="82" y="12" width="20" height="18" rx="1" fill="none" stroke={PAL.white} strokeWidth="3" />
      <rect x="85" y="15" width="7" height="12" fill={PAL.white} />
      <Move kind="show" once>
        <Motion x={14} y={70} dir={180} spread={24} n={2} len={8} gap={4} color={PAL.line} width={3} />
      </Move>
      <Move kind="from" dx={-46}>
        <CastFigure who="jada" x={27} y={104} s={0.62} step={0.9} near={[[13, -59], [13.6, -64]]} far={[[-12, -60], [-13, -48.6]]} />
        <CastFigure who="amina" x={51} y={104} s={0.62} step={0.9} near={[[13, -59], [13.6, -64]]} far={[[-12, -60], [-13, -48.6]]} />
        <CastFigure who="bram" x={75} y={104} s={0.62} step={0.9} near={[[13, -59], [13.6, -64]]} far={[[-12, -60], [-13, -48.6]]} />
      </Move>
    </g>
  ),

  // "de brandblusser": the fire extinguisher (style B, 2 December 2026) — a red cylinder with domed
  // shoulders on a black foot, a label, and what tells it from a bottle or a gas cylinder: the valve
  // with its pressure gauge (a green field and a needle), the carrying handle with the squeeze lever
  // over it, and the black hose with its nozzle down the side.
  'w.brandblusser': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={30} ry={4} />
      {/* The hose from the valve, down the side, and the nozzle */}
      <path d="M67 22Q88 22 88 46V74" fill="none" stroke={PAL.slate} strokeWidth="5.4" />
      <path d="M67 20.4Q86.4 20.4 86.4 46V72" fill="none" stroke={PAL.steelDark} strokeWidth="1.4" />
      <path d="M84 72H92L90 88H86Z" fill={PAL.slate} stroke={PAL.slate} strokeWidth="1.5" />
      <path d="M85.4 74L87 86" stroke={PAL.steelDark} strokeWidth="1.4" />
      {/* The body: domed shoulders, a black foot */}
      <Shade color={PAL.redShade} opacity={1} at={[80, 70, 10, 46]}>
        <path d="M42 48Q42 36 54 34H66Q78 36 78 48V100Q78 104 74 104H46Q42 104 42 100Z" fill={PAL.red} />
      </Shade>
      <rect x="42" y="98" width="36" height="7" rx="1.5" fill={PAL.slate} />
      {/* The label */}
      <rect x="48" y="58" width="24" height="26" rx="1.5" fill={PAL.paper} />
      <path d="M52 64H68M52 70H68M52 76H62" stroke={PAL.line} strokeWidth="2.2" />
      {/* The valve, the handle and the squeeze lever over it */}
      <rect x="52" y="18" width="16" height="17" rx="1.5" fill={PAL.slate} />
      <path d="M53 23H33" stroke={PAL.steelDark} strokeWidth="5" />
      <path d="M57 17L35 11" stroke={PAL.steel} strokeWidth="5" />
      {/* The pressure gauge on the valve */}
      <circle cx="60" cy="27" r="6.6" fill={PAL.steel} />
      <circle cx="60" cy="27" r="4.8" fill={PAL.white} />
      <path d="M56.4 25.4A4 4 0 0 1 63.6 25.4" fill="none" stroke={PAL.ok} strokeWidth="2" strokeLinecap="butt" />
      <path d="M60 28L62.6 24.4" stroke={PAL.ink} strokeWidth="1.4" />
      <Shine d="M47 46V94" width={3.6} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
