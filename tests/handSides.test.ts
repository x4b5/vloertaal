import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * A left hand on a left arm, a right hand on a right arm (the owner, 23 December 2026: "dit lijkt de
 * linkerhand maar moet rechterhand zijn"). An unmirrored `Hand` is a left hand; a person is seen from the
 * front, so the arm on the right of the picture (`side: 'r'`) is the left one. `side`, `palm`, `pinch`, `slaap` and `rand` (no thumb in sight) are left
 * out: with the palm turned they can be either way round. See docs/tekenstijl.md, "Left or right hand".
 */
const ROOT = join(process.cwd(), 'src/pictures');
const files = readdirSync(ROOT, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.tsx'));

describe('hands on arms', () => {
  it('every reach has the hand of its own arm', () => {
    const wrong: string[] = [];
    let seen = 0;
    for (const file of files) {
      const source = readFileSync(join(ROOT, file), 'utf8');
      for (const m of source.matchAll(/\{ side: '([lr])'([^{}]*)/g)) {
        const pose = /pose: '(\w+)'/.exec(m[2])?.[1] ?? 'open';
        if (pose === 'side' || pose === 'palm' || pose === 'pinch' || pose === 'slaap' || pose === 'rand' || m[2].includes('ownHand')) continue;
        seen++;
        if (m[2].includes('mirror: true') !== (m[1] === 'l')) {
          wrong.push(`${file}:${source.slice(0, m.index).split('\n').length} (${pose})`);
        }
      }
    }
    expect(seen).toBeGreaterThan(50);
    expect(wrong).toEqual([]);
  });

  // The rigged cast (the owner, 23 December 2026, on Bram's pointing finger: "moet de wijsvinger niet aan
  // de andere kant"): a hand held up shows its palm, so the thumb and the index finger are at the head's side.
  it('the rigged cast holds up the hand of its own arm', () => {
    const source = readFileSync('src/components/Characters.tsx', 'utf8');
    const arms = [...source.matchAll(/\b[lr]: \{ a: -?\d+, e: (-?\d+), w: (-?\d+), hand: '(\w+)'([^}]*)\}/g)];
    const up = arms.filter(([, e, w, hand]) => hand !== 'thumb' && hand !== 'grip' && (Math.sin((+e * Math.PI) / 180) < -0.5 || Math.sin((+w * Math.PI) / 180) < -0.3));
    expect(up.length).toBeGreaterThan(10);
    for (const [arm] of up) expect(arm).toContain('m: true');
    expect(source).toContain("mirror={kind !== 'thumb'}");
  });
});
