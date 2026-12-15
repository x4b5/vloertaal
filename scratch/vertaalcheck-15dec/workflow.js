export const meta = {
  name: 'vertaalcheck',
  description: 'Critical AI read of the not-yet-read help-language texts of Vloertaal, per language chunk, then an independent second read of every proposed change',
  phases: [
    { title: 'Lezen', detail: 'one reader per chunk of a language' },
    { title: 'Tweede lezing', detail: 'an independent reader judges every proposed change' },
  ],
}

const NAMES = { ar: 'Arabic (Modern Standard, simple)', ti: 'Tigrinya (Eritrean; never Amharic forms)', fa: 'Persian (Iran, Farsi)', prs: 'Dari (Afghan Persian; never Iranian-only words)', so: 'Somali', uk: 'Ukrainian (never Russian words or letters)', tr: 'Turkish', pl: 'Polish', ro: 'Romanian (ș ț with comma below)', bg: 'Bulgarian', es: 'Spanish (Spain as base, understandable in Latin America)', pt: 'Portuguese (European, never Brazilian)', fr: 'French', de: 'German' }
const S = args.S
const chunks = args.chunks

const READ_SCHEMA = { type: 'object', properties: { out: { type: 'string' }, read: { type: 'number' }, a: { type: 'number' }, b: { type: 'number' }, vragen: { type: 'number' }, vertrouwen: { type: 'string' } }, required: ['out', 'read', 'a', 'b', 'vragen'] }

const readerPrompt = (c) => `You are a professional translator and reviewer, native-level in ${NAMES[c.lang]} and fluent in Dutch and English. Do a CRITICAL review of translations in the app Vloertaal (repo at /home/user/vloertaal): a free app in which adult migrants with little schooling learn Dutch for work (level A1-A2). The help language (${c.lang}) explains Dutch words, sentences, chats and workplace tips.

YOUR INPUT: ${c.file} (JSON lines, ${c.ids} records). Read ALL of it, in parts (Read tool with offset/limit, about 120 lines at a time; lines are long). Every record:
- id; waar = where in the app (in Dutch: "woord" a word, "zin" a sentence, "tip" a workplace tip with tekst/situatie/keuze/waarom, "titel" a title, "Scherm" a screen text ...);
- en = the English source text. This is what the translation must say. nl = the Dutch the learner learns (when the item is a Dutch word or sentence), else empty;
- t = the current ${c.lang} translation per form: "" = one form; m / f / x = by the LEARNER's gender (m: the learner is a man, f: a woman, x: gender unknown, which must be a natural neutral wording, never a slash like "chory / chora" and not simply the male form); one/few/many/other = plural forms (may be combined, "few.m").

First read the house conventions for this language: in /home/user/vloertaal/docs/vertaalcontrole.md grep for the headings that contain "(${c.lang})" (e.g. the section of 28 November 2026) and read those short subsections: terms chosen, the form of address used, known questions. Follow them; do not undo earlier decisions.

WHAT TO LOOK FOR
A (must fix): a wrong meaning; a fact made stronger or weaker (may / must / can, never / always, a number, a term, a deadline, a negation lost); the wrong person (the English says "you", the translation says he/she/one or a passive that hides who); a wrong or identical m/f/x form (m and f must really differ where the language needs it; x must be neutral); a sentence missing or added (the app cuts texts into sentences: the NUMBER OF SENTENCES must equal the English; watch a full stop inside or outside quotation marks); a broken placeholder ({n}, {word}, {m} must stay exactly); a Dutch word that the English quotes in Dutch ("ziek melden", "BSN", a Dutch sentence in quotes) translated away: it must stay in Dutch; a translation that explains the wrong Dutch word (check t against nl when nl is given: the translation gives the MEANING of the Dutch, in ${c.lang}).
B (should fix): grammar or spelling errors; a clearly unnatural or machine-like sentence a native speaker would not say; the wrong language variant or script letters; a form of address that differs from the one the other rows use; a term translated differently from the same term elsewhere in your list; words too hard for a reader with little schooling when a plain everyday word exists.
NOT a reason to change: taste, a synonym that is equally good, a different but correct word order. Most rows are fine: leave them alone. When you doubt whether something is wrong, do NOT change it: write a question for a native speaker instead.

OUTPUT: write ONE JSON file, ${c.out}, exactly this shape (valid JSON, UTF-8), and nothing else on disk. Do not edit any file in the repo.
{
  "lang": "${c.lang}", "chunk": ${c.n}, "read": <number of records you really read>,
  "changes": [ { "id": "<id>", "vorm": "<form key: \\"\\" or m/f/x/...>", "soort": "A" or "B", "was": "<the current text of that form, copied exactly>", "beter": "<the full new text of that form>", "reden": "<one short sentence in Dutch: what was wrong>" } ],
  "vragen": [ { "id": "<id>", "vorm": "<form>", "vraag": "<a short question in Dutch for a native speaker>" } ],
  "opvallend": [ "<in Dutch: a pattern you saw more than once, with example ids>" ],
  "vertrouwen": "hoog" | "middel" | "laag"
}
Rules for "beter": the whole replacement text for that one form, on one line; the same placeholders; the same number of sentences as the English; Dutch words that are in Dutch in the current text stay in Dutch; plain words. One entry per form that changes (three entries when m, f and x all change).
When done, check the file with: python3 -m json.tool ${c.out} > /dev/null
Work through the whole list with care: a mistake in a safety or rights text can harm someone. Return the counts.`

const VERIFY_SCHEMA = { type: 'object', properties: { files: { type: 'array', items: { type: 'string' } }, goed: { type: 'number' }, terug: { type: 'number' }, verbeterd: { type: 'number' } }, required: ['files', 'goed', 'terug', 'verbeterd'] }

const verifyPrompt = (lang, outs, ins) => `You are an independent second reviewer, native-level in ${NAMES[lang]} and fluent in Dutch and English, for the app Vloertaal (adult migrants with little schooling learn Dutch for work; the help language ${lang} explains Dutch words, sentences and workplace tips).

A first reader proposed changes to ${lang} translations. Judge EVERY proposed change yourself. Do not trust the first reader's reason: look at the English source and decide on your own whether the new text is really better and correct.

The proposals are in these files (JSON, field "changes": id, vorm, soort, was, beter, reden; a file may have no changes):
${outs.map((o) => '- ' + o).join('\n')}
The source for every id (en = English source, nl = the Dutch item, t = current forms; m/f/x = the learner's gender, x must be neutral without a slash) is in these JSON-lines files; look each changed id up (grep the id):
${ins.map((o) => '- ' + o).join('\n')}

For each change decide:
- "goed": the new text is correct, natural ${NAMES[lang]}, says what the English says, keeps placeholders ({n} ...), has the same number of sentences as the English, keeps Dutch words that must stay Dutch, and is really better than the old text;
- "terug": the old text was fine or the new one is not clearly better, or the new one has an error you cannot simply repair: keep the old text;
- "verbeterd": the change is needed but the new text still has a flaw: give your own full text in "beter".

Write ONE JSON file, ${S}/vc/verify/${lang}.json (valid JSON, UTF-8), nothing else on disk, and do not edit any file in the repo:
{ "lang": "${lang}", "oordelen": [ { "id": "<id>", "vorm": "<form>", "oordeel": "goed" | "terug" | "verbeterd", "beter": "<only with verbeterd: the full final text>", "reden": "<only with terug or verbeterd: one short sentence in Dutch>" } ] }
There must be exactly one entry for every proposed change (same id and vorm). Check the file with: python3 -m json.tool ${S}/vc/verify/${lang}.json > /dev/null
Return the counts and the file path.`

phase('Lezen')
// args.have: chunks read in an earlier run (their out file is there): not read again, but verified.
const have = (args.have || []).map((c) => ({ ...c, result: { out: c.out } }))
const read = await parallel(chunks.map((c) => () => agent(readerPrompt(c), { label: `lees:${c.lang}-${c.n}`, phase: 'Lezen', schema: READ_SCHEMA }).then((r) => ({ ...c, result: r }))))
const done = [...have, ...read.filter(Boolean).filter((c) => c.result)]
const failed = chunks.filter((c) => !done.some((d) => d.lang === c.lang && d.n === c.n))
if (failed.length) log(`Not read: ${failed.map((c) => `${c.lang}-${c.n}`).join(', ')}`)

phase('Tweede lezing')
const langs = [...new Set([...chunks, ...have].map((c) => c.lang))]
const verified = await parallel(langs.map((lang) => () => {
  const mine = done.filter((c) => c.lang === lang)
  // Only a language whose chunks are all read is verified (else the next run does it, with all of them).
  if (!mine.length || failed.some((c) => c.lang === lang)) return Promise.resolve({ lang, result: null })
  return agent(verifyPrompt(lang, mine.map((c) => c.out), mine.map((c) => c.file)), { label: `tweede:${lang}`, phase: 'Tweede lezing', schema: VERIFY_SCHEMA }).then((r) => ({ lang, result: r }))
}))
return { read: done.map((c) => ({ lang: c.lang, n: c.n, ...c.result })), failed: failed.map((c) => `${c.lang}-${c.n}`), verified: verified.filter(Boolean) }
