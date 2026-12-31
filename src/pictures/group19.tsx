import { Armen, Plaats } from './echt/tafelmens';
import { tafelblad, tafelvlak } from './echt/aantafel';
import { prijslabel } from './echt/dertigste';
import { verbandkoffer } from './echt/vijfentwintigste';
import { Waarschuwing } from './echt/borden';
import { mitella, mitellaBand } from './echt/lijfdingen';
import { bloeddruppel, bloedplas, snee } from './echt/veilig';
import { ziekenhuis } from './echt/gebouwtjes';
import { type JSX, type ReactNode } from 'react';
import { Box, Ground, Hand, limb, PAL, r1, Shade, SKIN } from './kit';
import { Clock } from './kitMeer';
import { Bust } from './bust';
import { Film } from './film';

/**
 * Word pictures, group 19 (keyed by id): "Een ongeluk melden" (l.accident), "gevaarlijk"
 * (l.notyet), "Werken via een uitzendbureau" (l.agency) and "Schappen en voorraad" (l.shelves).
 * The safety pictures sit side by side in a choice, so each has its own shape and colour: a
 * person with an arm in a sling, a bleeding finger, a green case, a person in a yellow vest, a building
 * and (since style B, 2 December 2026) a skull on a plate with hazard stripes for "gevaarlijk", which no
 * longer looks like the warning triangle of "pas op". See docs/tekenstijl.md and ./kit.tsx.
 */


/** Draws `art` in the bust's own 120 x 134 box, placed like <Bust x y scale>. */
function InBust({ x, y, scale, children }: { x: number; y: number; scale: number; children: ReactNode }) {
  return <g transform={`translate(${x} ${y}) scale(${scale}) translate(-60 -134)`}>{children}</g>;
}

/** The euro sign as strokes, centred on (cx, cy), `s` = radius of the C. */
function EuroSign({ cx, cy, s, color, width }: { cx: number; cy: number; s: number; color: string; width?: number }) {
  const w = width ?? Math.max(2.4, s * 0.32);
  const ox = cx + s * 0.2;
  const a = (55 * Math.PI) / 180;
  const sx = r1(ox + Math.cos(a) * s);
  const sy = Math.sin(a) * s;
  return (
    <path
      d={`M${sx} ${r1(cy - sy)}A${s} ${s} 0 1 0 ${sx} ${r1(cy + sy)}M${r1(ox - s * 1.35)} ${r1(cy - s * 0.24)}H${r1(ox + s * 0.15)}M${r1(ox - s * 1.35)} ${r1(cy + s * 0.24)}H${r1(ox + s * 0.05)}`}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
    />
  );
}

/** A plus-shaped cross centred on (cx, cy): arms `s` long from the centre, `t` thick. */
const plus = (cx: number, cy: number, s: number, t: number) =>
  `M${r1(cx - t / 2)} ${r1(cy - s)}H${r1(cx + t / 2)}V${r1(cy - t / 2)}H${r1(cx + s)}V${r1(cy + t / 2)}H${r1(cx + t / 2)}V${r1(cy + s)}H${r1(cx - t / 2)}V${r1(cy + t / 2)}H${r1(cx - s)}V${r1(cy - t / 2)}H${r1(cx - t / 2)}Z`;

/** A sheet of paper: light fill, grey shade on the right, a depth edge underneath. */
function Paper({ x, y, w, h, rot = 0, children }: { x: number; y: number; w: number; h: number; rot?: number; children?: ReactNode }) {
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

export default {
  // "gewond": hurt — Jada in pain, her arm in a white sling with a red stain on it and a crossed
  // plaster on her cheek
  'w.gewond': () => (
    <g>
      <Bust who="jada" x={60} y={124} scale={0.86} emotion="pain" bold />
      <InBust x={60} y={124} scale={0.86}>
        {/* Crossed plaster on her cheek (one on the forehead sat over her brow: left out) */}
        <g transform="translate(50 69.6) scale(.8)">
          <rect x="-9" y="-3.2" width="18" height="6.4" rx="2.4" fill="#f0c48a" transform="rotate(40)" />
          <rect x="-9" y="-3.2" width="18" height="6.4" rx="2.4" fill="#f0c48a" transform="rotate(-40)" />
        </g>
        {/* The sling: a cloth round her neck, her forearm level in it, the hand out at the end */}
        {mitellaBand()}
        <path d={limb([24, 119], [86, 114], 15, 11)} fill={SKIN.jada[0]} />
        <Hand pose="fist" x={86} y={114} rotate={80} scale={0.62} skin={SKIN.jada} mirror />
        {mitella()}
      </InBust>
    </g>
  ),

  // "bloeden": to bleed — a finger with a cut, a drop hanging under it and drops falling into a
  // small red puddle
  'w.bloeden': () => (
    <g>
      {/* The index finger, seen from the side (5 December 2026, pose "press"), blood dripping off its tip */}
      <Hand pose="press" x={17.3} y={38.7} rotate={90} scale={1.1} skin={SKIN.henk} sleeve={[PAL.navy, PAL.navyShade]} arm={30} />
      {snee()}
      <Film ms={4200} draw={(t) => {
        // The drop hangs, lets go and falls faster and faster into the pool
        const q = (((t - 1) * 2 + 0.6) % 1 + 1) % 1;
        const y = t >= 1 ? 0 : -14 + 38 * Math.max(0, (q - 0.28) / 0.72) ** 1.300;
        const s = Math.min(1, 0.3 + q * 2.500);
        return <>{y < 23 && <g transform={`translate(70 ${r1(62 + y)}) scale(${s.toFixed(2)}) translate(-70 -62)`}>{bloeddruppel()}</g>}</>;
      }} />
      {/* A few drops on the floor, no pool (28 December 2026: the owner wants no heavy wounds) */}
      <g transform="translate(71.500 104) scale(.34) translate(-71.500 -102.500)">{bloedplas()}</g>
    </g>
  ),

  // "de EHBO-doos": the first-aid kit (style B) — a green hard case with small corners: the white cross
  // on the lid, the seam between lid and box, two catches and a carrying handle on top. A case you
  // carry, so it does not look like the green first-aid sign on the wall ("de EHBO", src/pictures/beveiliging).
  'w.ehbodoos': verbandkoffer,

  // "de BHV'er": the company emergency helper — Henk in a yellow hi-vis vest with reflective
  // stripes and a round first-aid badge (green cross) on his chest
  "w.bhver": () => (
    <g>
      <Bust who="henk" x={60} y={128} scale={0.94} expr="pleased" />
      <InBust x={60} y={128} scale={0.94}>
        <path d="M36 134L37 104Q40 97 46 95L60 122L74 95Q80 97 83 104L84 134Z" fill={PAL.yellow} />
        <path d="M36.5 118.6H83.5V123.6H36.4Z" fill={PAL.silver} />
        <path d="M46 95L60 122L74 95M60 122V134" fill="none" stroke={PAL.yellowShade} strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="74.5" cy="108.6" r="6.6" fill={PAL.white} />
        <path d={plus(74.5, 108.6, 4.6, 2.9)} fill={PAL.green} />
      </InBust>
    </g>
  ),

  // "het ziekenhuis": the hospital — a tall white building with rows of windows, a wide glass
  // entrance and a big red cross on a sign at the top
  'w.ziekenhuis': () => ziekenhuis(),
  'w.gevaarlijk': () => <Waarschuwing x={60} y={64} s={1.02} soort="dood" />,

  // "de intercedent": the agency contact person — Amina at the desk with a worker,
  // telling him about a job
  'w.intercedent': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="bram" x={31} k={0.56}>
        <Bust who="bram" x={31} y={84} scale={0.56} expr="pleased" />
      </Plaats>
      <Plaats who="amina" x={89} k={0.56}>
        <Bust who="amina" x={89} y={84} scale={0.56} expr="pleased" talk />
      </Plaats>
      {tafelvlak()}
      <Armen who="bram" x={31} k={0.56} />
      <g transform="translate(84 109) scale(0.8)">{tafelblad()}</g>
      <Armen who="amina" x={89} k={0.56} sleeve={[PAL.green, PAL.greenShade]} />
    </g>
  ),

  // "het urenbriefje": the timesheet — a sheet with a table of days and hours (grey bars) and a
  // clock in its corner
  'w.urenbriefje': () => (
    <g>
      <Paper x={18} y={14} w={70} h={90} rot={-3}>
        <rect x="26" y="22" width="54" height="9" rx="3" fill={PAL.sky} />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x="26" y={38 + i * 12} width="54" height="9" rx="2" fill={i % 2 ? PAL.paper : PAL.paperShade} />
            <path d={`M30 ${42.5 + i * 12}H40`} stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
            <path d={`M50 ${42.5 + i * 12}H${[70, 74, 66, 72, 62][i]}`} stroke={PAL.navy} strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
        <path d="M46 36V98" stroke={PAL.mist} strokeWidth="1.6" />
      </Paper>
      <Clock cx={88} cy={84} r={20} hour={8} minute={0} />
    </g>
  ),

  // "de voorraad": the stock — a big stack of cardboard boxes in the storeroom
  'w.voorraad': () => (
    <g>
      <Ground cx={60} cy={106} rx={52} ry={4.5} />
      <Box x={8} y={76} w={30} h={28} depth={8} tape={false} />
      <Box x={40} y={76} w={30} h={28} depth={8} tape={false} />
      <Box x={72} y={76} w={30} h={28} depth={8} tape={false} />
      <Box x={22} y={46} w={30} h={28} depth={8} tape={false} />
      <Box x={56} y={46} w={30} h={28} depth={8} tape={false} />
      <Box x={38} y={16} w={30} h={28} depth={8} tape={false} label />
    </g>
  ),

  // "het prijskaartje": the price tag — a yellow tag on a string, with the euro sign
  'w.prijskaartje': () => (
    <g>
      <path d="M34 34Q20 18 30 10Q40 4 46 14" fill="none" stroke={PAL.slate} strokeWidth="3.4" strokeLinecap="round" />
      <g transform="rotate(32 60 60)">
        <g transform="translate(36 60) scale(1.12)">{prijslabel()}</g>
        <EuroSign cx={74} cy={60} s={13} color={PAL.slateDark} width={5} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
