import { Figure } from '../bust';
import { type Expr } from '../../components/Faces';
import { Hand, PAL, SKIN } from '../kit';

/** The round belly of a pregnant woman, inside a `Figure`: `k` is how far it comes out (1 = nearly due). One line from the chest to the hem. */
const Babybuik = ({ k = 1 }: { k?: number }) => {
  const x = (v: number) => Math.round((6 + v * k) * 10) / 10;
  return (
    <>
      <path d={`M3 -70C${x(4)} -69 ${x(12.4)} -66 ${x(15)} -58.6C${x(17)} -52 ${x(13.6)} -45 ${x(7)} -42.4C${x(3)} -41 3 -41.4 -2 -41.6L-3 -62Z`} fill={PAL.green} />
      <path d={`M${x(14.6)} -59.4C${x(17)} -52 ${x(13.6)} -45 ${x(7)} -42.4C${x(3)} -41 3 -41.4 -2 -41.6C${x(3)} -43.4 ${x(9)} -46 ${x(11.8)} -50.6C${x(13.6)} -53.6 ${x(14.6)} -56.4 ${x(14.6)} -59.4Z`} fill={PAL.greenShade} opacity=".45" />
      <path d={`M1 -66C${x(1)} -61 ${x(2)} -52 0 -44M${x(1)} -64C${x(5)} -58 ${x(5)} -52 ${x(3)} -46`} fill="none" stroke={PAL.greenShade} strokeWidth=".9" strokeLinecap="round" opacity=".55" />
      {k > 0.3 && <path d={`M${x(5)} -65.4Q${x(10)} -63.6 ${x(12)} -59`} fill="none" stroke="#8ccb98" strokeWidth="1.4" strokeLinecap="round" opacity=".5" />}
    </>
  );
};

/** A pregnant woman (Amina), standing at (x, y): one hand rests on the belly. */
export const Zwangere = ({ x, y, s, k = 1, expr = 'pleased' }: { x: number; y: number; s: number; k?: number; expr?: Expr }) => (
  <>
    <Figure who="amina" x={x} y={y} s={s} step={0.12} expr={expr} hand={false} near={[[0.4 + 1.6 * k, -56], [5.6 + 3 * k, -53 - 4 * k]]} far={[[2, -57], [6, -52]]}>
      <Babybuik k={k} />
    </Figure>
    <Hand pose="side" x={x + s * (5.4 + 3 * k)} y={y - s * (53 + 4 * k)} rotate={168 - 66 * k} scale={0.23 * s} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={3} />
  </>
);
