/**
 * What a face of the cast can show. The faces themselves are drawn in Kop.tsx (since 23 December 2026:
 * the head turned a little, the brows, lids, eyes and mouth working together).
 */
export type Expr = 'neutral' | 'thinking' | 'pleased' | 'disappointed' | 'joy';
/**
 * Clear feelings for the word pictures (boos, bang, pijn, ziek...), on top of the calm `Expr`
 * set. Still adult and flat: the feeling is carried by the brow angle, the eye shape and a
 * mouth line, never by big eyes, open laughs or blush.
 *
 *  - angry: inner brows pulled down hard, narrowed eyes, a tight down-turned mouth.
 *  - afraid: inner brows pulled up, slightly wider eyes, the mouth a little open.
 *  - pain: brows pulled together, eyes squeezed shut, a tense open grimace.
 *  - sick: tired brows, heavy half-closed lids, a small down-turned mouth.
 *  - worried: inner brows up, a wavering mouth.
 *  - sad: inner brows up, heavy lids looking down, a clearly down-turned mouth.
 *  - confused: one brow up, the other down, a slanted mouth.
 *  - rest: eyes calmly closed, relaxed brows, a soft smile.
 *  - proud: smiling eyes (closed upward arcs), raised brows, an open smile.
 */
export type Emotion = 'angry' | 'afraid' | 'pain' | 'sick' | 'worried' | 'sad' | 'confused' | 'rest' | 'proud';
/** 0 closed, 1 small open, 2 a little more open, 3 rounded. */
export type TalkFrame = 0 | 1 | 2 | 3;
