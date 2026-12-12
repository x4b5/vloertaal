/** Lowercase, drop accents and punctuation, collapse spaces. */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’‘ʼ'`]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const ARTICLES = /^(de|het|een) /;

export function levenshtein(a: string, b: string): number {
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
      diag = tmp;
    }
  }
  return prev[b.length];
}

export type TypedResult = 'correct' | 'almost' | 'wrong';

/**
 * Forgiving check for typed answers. Beginners should not fail on a capital
 * letter, a missing article or one typo; those count as "almost" (still correct,
 * but we show the right spelling). A *wrong* article with the word itself right ("het tafel"
 * for "de tafel") is "almost" too: the right article is shown, but the word does not go back to
 * the first box. De/het takes adults years and hardly ever makes a sentence hard to understand
 * (Loerts 2012; reports/Leerwetenschap en tweede taal.md, voorstel 4). A wrong article and a typo
 * together are wrong. `others`: words the learner could mix it up with
 * (the other word of a sound pair, "man" for "maan"): typing one of those is wrong,
 * even when it is only a letter away.
 */
export function checkTyped(input: string, expected: string, others: readonly string[] = []): TypedResult {
  const got = normalize(input);
  const want = normalize(expected);
  if (!got) return 'wrong';
  if (got === want) return 'correct';
  const wantArticle = ARTICLES.exec(want)?.[1];
  const gotArticle = ARTICLES.exec(got)?.[1];
  const wantBare = want.replace(ARTICLES, '');
  const gotBare = got.replace(ARTICLES, '');
  if (wantArticle && gotArticle && wantArticle !== gotArticle) {
    const deHet = (a: string) => a === 'de' || a === 'het';
    return deHet(wantArticle) && deHet(gotArticle) && gotBare === wantBare ? 'almost' : 'wrong';
  }
  if (gotBare === wantBare) return 'almost';
  if (others.some((o) => normalize(o).replace(ARTICLES, '') === gotBare)) return 'wrong';
  const allowed = wantBare.length >= 4 ? 1 : 0;
  if (levenshtein(gotBare, wantBare) <= allowed) return 'almost';
  return 'wrong';
}

/** Split a sentence into word tiles, dropping punctuation. */
export function tokenize(sentence: string): string[] {
  return sentence
    .split(/\s+/)
    .map((t) => t.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''))
    .filter(Boolean);
}

/**
 * The marks inside a sentence, one per tile (tokenize): the ".", ",", "?", "!", ":" or ";" right
 * after that word, or "". The last word's is left out: "Make the sentence" shows the end mark at the
 * end of the line from the start (lib/exercises.ts endMark). After a word is placed its mark shows
 * behind it (the owner, 12 December 2026: "De band staat stil" lacked its full stop).
 */
export function wordMarks(sentence: string): string[] {
  const marks: string[] = [];
  for (const chunk of sentence.split(/\s+/)) {
    const tail = (/[^\p{L}\p{N}]+$/u.exec(chunk)?.[0] ?? '').replace(/[^.,?!:;]/g, '');
    if (/[\p{L}\p{N}]/u.test(chunk)) marks.push(tail);
    else if (marks.length && tail) marks[marks.length - 1] += tail;
  }
  if (marks.length) marks[marks.length - 1] = '';
  return marks;
}

/** The same tiles (written small), whatever their order. */
export const sameTiles = (a: readonly string[], b: readonly string[]) => {
  const key = (t: readonly string[]) => t.map((w) => w.toLowerCase()).sort().join(' ');
  return key(a) === key(b);
};

/**
 * Every right order of a sentence as tiles: its own first, then its `alt` orders (only those
 * made of exactly the same tiles; anything else is never offered by the builder).
 */
export function sentenceOrders(sentence: { nl: string; alt?: readonly string[] }): string[][] {
  const own = tokenize(sentence.nl);
  const alts = (sentence.alt ?? []).map(tokenize).filter((t) => sameTiles(t, own));
  return [own, ...alts];
}

/**
 * The line of the order a sentence was built in: the sentence itself, or the `alt` whose words are
 * these tiles (as written, with its capital and its full stop), so what is said after building is
 * what was built, and its words light up on the tiles (src/lib/wordLight.ts tilesMatchLine).
 */
export function orderLine(sentence: { nl: string; alt?: readonly string[] }, tiles: readonly string[]): string {
  const same = (line: string) => {
    const t = tokenize(line);
    return t.length === tiles.length && t.every((w, i) => w.toLowerCase() === tiles[i].toLowerCase());
  };
  return [sentence.nl, ...(sentence.alt ?? [])].find(same) ?? sentence.nl;
}

/**
 * Building word by word: is `word` right as the next tile after `placed`, and in which order
 * (an index of sentenceOrders) does the sentence then go on? The order already followed wins;
 * else the first one that starts with these words. -1: wrong here in every order.
 */
export function nextTileOrder(orders: readonly (readonly string[])[], placed: readonly string[], word: string, current = 0): number {
  const fits = (o: readonly string[]) =>
    o.length > placed.length && [...placed, word].every((w, i) => w.toLowerCase() === o[i].toLowerCase());
  if (orders[current] && fits(orders[current])) return current;
  return orders.findIndex(fits);
}

export function checkTiles(chosen: string[], sentence: string | { nl: string; alt?: readonly string[] }): boolean {
  const orders = typeof sentence === 'string' ? [tokenize(sentence)] : sentenceOrders(sentence);
  return orders.some((o) => normalize(chosen.join(' ')) === normalize(o.join(' ')));
}

/**
 * The right sentence as tiles, each marked whether the learner had that word in that place
 * (a plain position diff of the tiles they laid against the solution). A word put somewhere
 * else, or left out, is `ok: false` and gets a red underline in the feedback label.
 */
export function tileDiff(given: string[], sentence: string): { word: string; ok: boolean }[] {
  return tokenize(sentence).map((word, i) => ({ word, ok: given[i] !== undefined && normalize(given[i]) === normalize(word) }));
}

/**
 * Where an "almost" answer differs from the right one, to mark it in the learner's own answer
 * (the typed word stays where it was typed; the right spelling is on the label, once): the part
 * between the common start and the common end. A letter left out is marked with "‸" at its place.
 */
export function typoMarks(typed: string, want: string): { text: string; typo: boolean }[] {
  const a = typed.trim();
  const al = a.toLowerCase();
  let bl = want.trim().toLowerCase();
  // An article left out ("helm" for "de helm") is not the typo: compare with the word alone, and
  // with nothing else wrong, a caret where the article goes.
  const article = /^(?:de|het|een)\s+/;
  if (article.test(bl) && !article.test(al)) {
    bl = bl.replace(article, '');
    if (bl === al) return [{ text: '‸', typo: true }, { text: a, typo: false }];
  }
  let i = 0;
  while (i < al.length && i < bl.length && al[i] === bl[i]) i += 1;
  let j = 0;
  while (j < al.length - i && j < bl.length - i && al[al.length - 1 - j] === bl[bl.length - 1 - j]) j += 1;
  const mid = a.slice(i, a.length - j);
  const parts = [{ text: a.slice(0, i), typo: false }, { text: mid || '‸', typo: true }, { text: a.slice(a.length - j), typo: false }];
  return parts.filter((p) => p.text);
}
