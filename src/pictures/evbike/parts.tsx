import { PAL, Shade, Shine, r1 } from '../kit';
import { Auto } from '../echt/voertuigen';

/**
 * Shared parts of the pictures of "Elektrisch, APK en de fiets" (u.evbike, 6 December 2026), so the
 * car, the bike wheel and the bolt are the same drawing in every picture of the unit, and match their
 * neighbours: the car is the side-on car of "de elektrische auto" (group49), the bike wheel the one of
 * "de fiets" (group14), the bolt the one of "de elektrische auto".
 */

/** A car wheel seen from the side (as group49). */
export function CarWheel({ cx, cy, r = 10 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={PAL.slateDark} />
      <circle cx={cx} cy={cy} r={r * 0.52} fill={PAL.mist} />
      <circle cx={cx} cy={cy} r={r * 0.2} fill={PAL.steel} />
    </g>
  );
}

/**
 * The car from its front corner, facing right. (0, 0) is the middle between the wheels, 10 above the
 * ground; it is about 92 wide and 54 high. Place it with a transform. `hv` lays the orange high-voltage
 * cable of an electric car along its underside, between the wheels.
 */
export function Car({ body = PAL.sky, hv = false }: { body?: string; hv?: boolean }) {
  return (
    <g strokeLinejoin="round">
      <Auto kleur={body} x={1} y={11} s={0.83} />
      {hv && <path d="M-17 -1L12 5" stroke={PAL.orange} strokeWidth="3.2" strokeLinecap="round" />}
    </g>
  );
}

/** A lightning bolt, centred on (x, y), `s` tall (the bolt of "de elektrische auto"). */
export function Bolt({ x, y, s, color = PAL.yellow, shade = PAL.yellowShade }: { x: number; y: number; s: number; color?: string; shade?: string }) {
  const k = s / 104;
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) translate(-61 -60)`}>
      <Shade color={shade} opacity={1} at={[96, 60, 22, 70]}>
        <path d="M70 8L28 66H56L44 112L94 46H66L80 8Z" fill={color} stroke={color} strokeWidth="6" strokeLinejoin="round" />
      </Shade>
    </g>
  );
}

/** A bike wheel seen from the side (the wheel of "de fiets"). */
export function BikeWheel({ cx, cy, r, tyre = PAL.slate, spokes = 6, width }: { cx: number; cy: number; r: number; tyre?: string; spokes?: number; width?: number }) {
  const tw = width ?? Math.max(4, r * 0.2);
  const d = Array.from({ length: spokes }, (_, k) => {
    const a = (k * Math.PI) / spokes;
    const rr = r - tw / 2;
    return `M${r1(cx - Math.cos(a) * rr)} ${r1(cy - Math.sin(a) * rr)}L${r1(cx + Math.cos(a) * rr)} ${r1(cy + Math.sin(a) * rr)}`;
  }).join('');
  return (
    <g>
      <path d={d} stroke={PAL.mist} strokeWidth="1.4" />
      <circle cx={cx} cy={cy} r={r - tw * 0.55} fill="none" stroke={PAL.steel} strokeWidth="2" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={tyre} strokeWidth={tw} />
      <circle cx={cx} cy={cy} r={Math.max(2.6, r * 0.13)} fill={PAL.steel} />
    </g>
  );
}

/** A clipboard with a checklist (grey lines and ticks), top left at (x, y), w by h. `marks` are the
 *  colours of the boxes in front of the lines: a tick for 'ok', a cross for 'no'. */
export function Clipboard({ x, y, w, h, marks = ['ok', 'ok', 'ok'] }: { x: number; y: number; w: number; h: number; marks?: ('ok' | 'no')[] }) {
  const gap = (h - 18) / marks.length;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x={x + 2} y={y + 3} width={w} height={h} rx="2" fill={PAL.cardDark} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.card} />
      <rect x={x + 4} y={y + 6} width={w - 8} height={h - 10} rx="1" fill={PAL.paperShade} />
      <rect x={x + 4} y={y + 6} width={w - 9.6} height={h - 11.6} rx="1" fill={PAL.white} />
      <rect x={x + w / 2 - 8} y={y - 3} width="16" height="8" rx="1.6" fill={PAL.steel} />
      {marks.map((m, i) => {
        const cy = y + 15 + gap * i + gap / 2 - 2;
        const bx = x + 10;
        return (
          <g key={i}>
            {m === 'ok' ? (
              <path d={`M${r1(bx - 3)} ${r1(cy)}L${r1(bx)} ${r1(cy + 3)}L${r1(bx + 5)} ${r1(cy - 3.6)}`} fill="none" stroke={PAL.ok} strokeWidth="2.6" />
            ) : (
              <path d={`M${r1(bx - 3)} ${r1(cy - 3)}L${r1(bx + 3)} ${r1(cy + 3)}M${r1(bx + 3)} ${r1(cy - 3)}L${r1(bx - 3)} ${r1(cy + 3)}`} stroke={PAL.red} strokeWidth="2.6" />
            )}
            <path d={`M${r1(bx + 9)} ${r1(cy)}H${r1(x + w - 10)}`} stroke={PAL.line} strokeWidth="2.2" />
          </g>
        );
      })}
    </g>
  );
}
