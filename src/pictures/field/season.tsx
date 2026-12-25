import type { JSX } from 'react';
import { SKIN, Ground, PAL, Shade, Shine, r1 } from '../kit';
import { Figure } from '../bust';
import { Pose } from '../poses';

/**
 * Word pictures of "Op het land" (u.field), lesson "Het seizoen" (docs/tekenstijl.md, style B).
 * The four words appear side by side in a choice, so each has its own main shape: one worker in
 * a sun hat with a full box (de seizoenswerker), a fruit box with a big coin (het stukloon), a
 * notebook with tally marks (bijhouden) and Henk with his clipboard pointing at two pickers bent
 * over a row (de ploegbaas). "Het seizoen" and "de rustdag" have no picture.
 */

/** A strawberry centred on (x, y), `r` about its half width: red, a green calyx on top, a highlight. */
export function Strawberry({ x, y, r = 6, rot = 0 }: { x: number; y: number; r?: number; rot?: number }) {
  const p = (dx: number, dy: number) => `${r1(x + dx * r)} ${r1(y + dy * r)}`;
  return (
    <g transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      <Shade color={PAL.redShade} opacity={1} at={[x + r * 0.95, y + r * 0.3, r * 0.55, r * 1.4]}>
        <path d={`M${p(0, -0.7)}C${p(0.7, -1.05)} ${p(1.15, -0.55)} ${p(0.95, 0.05)}C${p(0.75, 0.7)} ${p(0.25, 1.2)} ${p(0, 1.35)}C${p(-0.25, 1.2)} ${p(-0.75, 0.7)} ${p(-0.95, 0.05)}C${p(-1.15, -0.55)} ${p(-0.7, -1.05)} ${p(0, -0.7)}Z`} fill={PAL.red} />
      </Shade>
      <g className="pic-fine" fill={PAL.redLight} opacity=".8">
        <circle cx={x - r * 0.35} cy={y + r * 0.05} r={Math.max(0.6, r * 0.09)} />
        <circle cx={x + r * 0.3} cy={y + r * 0.15} r={Math.max(0.6, r * 0.09)} />
        <circle cx={x} cy={y + r * 0.6} r={Math.max(0.6, r * 0.09)} />
      </g>
      <path d={`M${p(-0.6, -0.95)}L${p(0, -0.6)}L${p(0.6, -0.95)}M${p(0, -0.6)}V${r1(y - r * 1.05)}`} fill="none" stroke={PAL.leafShade} strokeWidth={Math.max(1.6, r * 0.3)} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${p(-0.6, -0.3)}Q${p(-0.55, -0.6)} ${p(-0.25, -0.65)}`} fill="none" stroke={PAL.white} strokeWidth={Math.max(1.2, r * 0.18)} strokeLinecap="round" opacity=".55" />
    </g>
  );
}

/**
 * A cardboard fruit box (an open tray) seen from the front and a little from above, heaped with
 * strawberries. (x, y) is the top-left corner of the front face, w × h its size.
 */
export function FruitBox({ x, y, w, h, berries = true }: { x: number; y: number; w: number; h: number; berries?: boolean }) {
  const d = Math.round(h * 0.34);
  const r = Math.max(4.4, w * 0.095);
  const n = Math.max(3, Math.round((w - 4) / (r * 2)));
  const step = (w - 2) / n;
  return (
    <g>
      {/* The inside (back wall) */}
      <path d={`M${x} ${y}L${x + d} ${r1(y - d * 0.62)}H${x + w + d}L${x + w} ${y}Z`} fill={PAL.cardDark} />
      {berries && (
        <>
          {Array.from({ length: n }, (_, i) => <Strawberry key={`b${i}`} x={r1(x + d * 0.62 + step * (i + 0.5))} y={r1(y - d * 0.32)} r={r} rot={(i % 2 ? 1 : -1) * 10} />)}
          {Array.from({ length: n }, (_, i) => <Strawberry key={`f${i}`} x={r1(x + step * (i + 0.5) + 1)} y={r1(y + r * 0.15)} r={r} rot={(i % 2 ? -1 : 1) * 12} />)}
        </>
      )}
      {/* The side and the front */}
      <path d={`M${x + w} ${y}L${x + w + d} ${r1(y - d * 0.62)}V${r1(y + h - d * 0.62)}L${x + w} ${y + h}Z`} fill={PAL.cardShade} />
      <rect x={x} y={y} width={w} height={h} rx="1.6" fill={PAL.card} />
      <path d={`M${x + 1.5} ${y + 1.4}H${x + w - 1.5}`} stroke={PAL.cardLight} strokeWidth="2.4" strokeLinecap="round" />
      {/* A hand hole in the front */}
      <rect x={r1(x + w / 2 - w * 0.14)} y={r1(y + h * 0.22)} width={r1(w * 0.28)} height={r1(Math.max(3.4, h * 0.17))} rx="1.6" fill={PAL.cardDark} />
    </g>
  );
}

/** A gold euro coin seen from the front, centred on (cx, cy), with its thick edge below. */
export function Coin({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const s = r * 0.46;
  const ox = cx + s * 0.2;
  const a = (55 * Math.PI) / 180;
  const sx = r1(ox + Math.cos(a) * s);
  const sy = Math.sin(a) * s;
  return (
    <g>
      <circle cx={cx} cy={cy + r * 0.16} r={r} fill={PAL.yellowDark} />
      <Shade color={PAL.yellowShade} opacity={0.9} at={[cx + r * 1.15, cy, r * 0.5, r * 1.3]}>
        <circle cx={cx} cy={cy} r={r} fill={PAL.yellow} />
      </Shade>
      <circle cx={cx} cy={cy} r={r * 0.8} fill="none" stroke={PAL.yellowShade} strokeWidth={Math.max(1.4, r * 0.07)} />
      <path d={`M${sx} ${r1(cy - sy)}A${r1(s)} ${r1(s)} 0 1 0 ${sx} ${r1(cy + sy)}M${r1(ox - s * 1.35)} ${r1(cy - s * 0.24)}H${r1(ox + s * 0.15)}M${r1(ox - s * 1.35)} ${r1(cy + s * 0.24)}H${r1(ox + s * 0.05)}`}
        fill="none" stroke={PAL.yellowDark} strokeWidth={Math.max(2.4, s * 0.34)} strokeLinecap="round" />
      <Shine d={`M${r1(cx - r * 0.62)} ${r1(cy - r * 0.18)}A${r1(r * 0.66)} ${r1(r * 0.66)} 0 0 1 ${r1(cx - r * 0.18)} ${r1(cy - r * 0.62)}`} color={PAL.yellowShine} width={Math.max(2.4, r * 0.12)} opacity={0.9} />
    </g>
  );
}

/** A low strawberry plant on the ridge: three leaves. (x, y) is the foot, `s` the scale. */
function FieldPlant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0Q-9 -3 -10 -10Q-3 -9 0 0Z" fill={PAL.leafShade} />
      <path d="M0 0Q9 -3 10 -10Q3 -9 0 0Z" fill={PAL.leafShade} />
      <path d="M0 0Q-5 -8 0 -14Q5 -8 0 0Z" fill={PAL.leaf} />
    </g>
  );
}

/** A ridge of field soil from x1 to x2, its top at y, `h` high. */
function Ridge({ x1, x2, y, h = 8 }: { x1: number; x2: number; y: number; h?: number }) {
  return (
    <g>
      <path d={`M${x1} ${y + h}Q${x1} ${y} ${x1 + 8} ${y}H${x2 - 8}Q${x2} ${y} ${x2} ${y + h}Z`} fill={PAL.brown} />
      <path d={`M${x1 + 4} ${y + 3}H${x2 - 4}`} stroke="#8a5a38" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "de seizoenswerker": the seasonal worker (works only in the busy weeks) — Jada stands in the
  // strawberry field in a wide straw sun hat, a full box of strawberries in her hands; a ridge of
  // plants at her feet.
  'w.seizoenswerker': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ridge x1={8} x2={112} y={98} />
      <FieldPlant x={18} y={98} />
      <FieldPlant x={100} y={98} />
      <Ground cx={52} cy={99} rx={20} ry={2.6} />
      <Figure who="jada" x={50} y={99} s={0.88} step={0.25} expr="pleased" gaze={[1, 0]}
        near={[[10, -58], [23.4, -54]]} far={[[8, -59], [18, -56]]}
      >
        <FruitBox x={8} y={-60} w={30} h={13} />
      </Figure>
      {/* The sun hat: a wide straw brim and a round crown with a band */}
      <g transform="translate(50 99) scale(0.88)">
        <path d="M-22 -90.2Q0 -97 22 -90.2Q24 -88.6 20 -87.8Q0 -91 -20 -87.8Q-24 -88.6 -22 -90.2Z" fill={PAL.cardShade} />
        <path d="M-22 -91Q0 -98 22 -91Q24 -89.6 20 -89Q0 -92.4 -20 -89Q-24 -89.6 -22 -91Z" fill={PAL.cardLight} />
        <path d="M-11 -93Q-11 -106 0 -106.4Q11 -106 11 -93Z" fill={PAL.cardLight} />
        <path d="M4 -105.6Q11 -104 11 -93H5Z" fill={PAL.card} />
        <path d="M-11 -95.6Q0 -98 11 -95.6V-93Q0 -95.4 -11 -93Z" fill={PAL.red} />
      </g>
    </g>
  ),

  // "het stukloon": the piece rate (pay per box) — one full box of strawberries, and a big gold
  // coin leaning against its front corner: one box is money.
  'w.stukloon': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={104} rx={50} ry={4} />
      <FruitBox x={10} y={56} w={66} h={46} />
      <Coin cx={88} cy={78} r={22} />
    </g>
  ),

  // "bijhouden": to keep track (write it down every day) — an open notebook with rows of tally
  // marks (four lines and one across, no digits), the last row still short, and a pen lying ready.
  'w.bijhouden': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={106} rx={48} ry={3.6} />
      {/* The notebook: a dark cover behind the paper, a spiral at the top */}
      <rect x="18" y="16" width="70" height="88" rx="2" fill={PAL.blueShade} />
      <rect x="21" y="18" width="64" height="83" rx="1.6" fill={PAL.paperShade} />
      <rect x="21" y="18" width="62" height="80" rx="1.6" fill={PAL.white} />
      {[28, 38, 48, 58, 68, 78].map((x) => (
        <path key={x} d={`M${x} 12V22`} stroke={PAL.steel} strokeWidth="2.6" />
      ))}
      {/* Rows of tally marks */}
      {[0, 1, 2, 3].map((row) => {
        const y = 32 + row * 17;
        const groups = row < 3 ? 2 : 1;
        const last = row < 3 ? 4 : 3;
        return (
          <g key={row} stroke={PAL.ink} strokeWidth="2.4">
            {Array.from({ length: groups }, (_, g) => {
              const gx = 29 + g * 26;
              const n = g === groups - 1 ? last : 4;
              return (
                <g key={g}>
                  {Array.from({ length: n }, (_, i) => <path key={i} d={`M${r1(gx + i * 4.6)} ${y}V${y + 11}`} />)}
                  {n === 4 && <path d={`M${gx - 3} ${y + 9.5}L${gx + 16.8} ${y + 1.5}`} />}
                </g>
              );
            })}
          </g>
        );
      })}
      {/* The pen, lying across the page's corner */}
      <g transform="rotate(-38 92 78)">
        <rect x="70" y="74" width="40" height="8" rx="1.6" fill={PAL.red} />
        <rect x="70" y="78" width="40" height="4" rx="1.4" fill={PAL.redShade} />
        <path d="M110 74L119 78L110 82Z" fill={PAL.card} />
        <path d="M116.6 76.9L119 78L116.6 79.1Z" fill={PAL.ink} />
        <rect x="74" y="72" width="12" height="3" rx="1" fill={PAL.steel} />
      </g>
    </g>
  ),

  // "de ploegbaas": the crew leader (leads a group of pickers in the field) — Henk in front, a
  // clipboard in one hand, points with the other at his crew: two small pickers behind him, bent
  // over the same row of plants.
  'w.ploegbaas': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The field, one ground for all three (25 December 2026: the pickers stood on a loose strip in the air):
          its rows run away from us, the two pickers a bit further back */}
      <path d="M2 74Q30 68 118 68V108Q60 113 2 109Z" fill="#8a6240" />
      <path d="M2 74Q30 68 118 68V71Q30 72 2 78Z" fill="#a47a52" />
      <path d="M2 89Q50 84 118 83M2 101Q50 97 118 95" fill="none" stroke="#6f4d31" strokeWidth="2.2" strokeLinecap="butt" opacity=".7" />
      {[84, 107].map((x) => <FieldPlant key={x} x={x} y={86} s={0.6} />)}
      <Pose who="amina" x={67} y={59.6} s={0.54} lean={58} expr="neutral" gaze={[0.4, 1]}
        near={[[6, 21], [7, 40.5]]} far={[[0, 21], [-2, 40.5]]}
        nearArm={[[30, 0], [31, 13]]} farArm={[[26, 3], [26, 15]]} />
      <Pose who="bram" x={90} y={59.6} s={0.54} lean={58} expr="neutral" gaze={[0.4, 1]}
        near={[[6, 21], [7, 40.5]]} far={[[0, 21], [-2, 40.5]]}
        nearArm={[[30, 0], [31, 13]]} farArm={[[26, 3], [26, 15]]} />
      {/* Henk in front */}
      <Ground cx={36} cy={105} rx={22} ry={3} />
      <Figure who="henk" x={34} y={105} s={0.96} step={0.2} expr="neutral" gaze={[1, 0]}
        near={[[4, -58], [13, -52]]} far={[[18, -72], [30.4, -76]]}
      >
        {/* The clipboard held against his chest */}
        <g transform="rotate(-8 6 -60)">
          <rect x="-2" y="-72" width="18" height="24" rx="1.6" fill={PAL.wood} />
          <rect x="0.5" y="-69" width="13" height="18" rx="1" fill={PAL.white} />
          <rect x="3" y="-74" width="8" height="4" rx="1" fill={PAL.steelDark} />
          <path d="M3 -64H11M3 -59H10M3 -54H9" stroke={PAL.line} strokeWidth="1.4" />
        </g>
        {/* His finger to the row */}
        <path d="M34 -77.4L40.4 -78.6" stroke={SKIN.henk[1]} strokeWidth="2.4" />
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
