/**
 * Applies the AI read of 15 December 2026: verified changes go into src/i18n with
 * "// nieuw, nalezen (AI-correctie 15 dec 2026)", every other read text gets "// nagelezen AI 15 dec".
 *   npx tsx <this file> <repo root> <scratch>/vc [--write]
 */
import { existsSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { applyEdits, formStatus, literal, markChecked, placeholders, scanSource, LANGS, type Edit, type Entry } from '/home/user/vloertaal/scripts/review/i18nSource';
import { i18nSources } from '/home/user/vloertaal/scripts/review/sources';
import { fileLang } from '/home/user/vloertaal/scripts/review/files';

const [root, vc] = process.argv.slice(2);
const write = process.argv.includes('--write');
const only = process.argv.includes('--lang') ? process.argv[process.argv.indexOf('--lang') + 1] : null;
const READ = 'nagelezen AI 15 dec';
const FIX = 'nieuw, nalezen (AI-correctie 15 dec 2026)';

const sources = i18nSources(root);
const entries = [...sources].flatMap(([file, src]) => scanSource(file, src, fileLang(file)));
const byKey = new Map(entries.map((e) => [`${e.lang}|${e.id}`, e]));
const edits = new Map<string, Edit[]>();
const push = (file: string, list: Edit[]) => edits.set(file, [...(edits.get(file) ?? []), ...list]);
const report: Record<string, unknown> = {};

for (const lang of LANGS) {
  if (only && lang !== only) continue;
  const outs = readdirSync(join(vc, 'out')).filter((f) => new RegExp(`^${lang}-\\d+\\.json$`).test(f)).sort();
  const verifyFile = join(vc, 'verify', `${lang}.json`);
  const verdicts = new Map<string, { oordeel: string; beter?: string; reden?: string }>();
  if (existsSync(verifyFile)) for (const o of JSON.parse(readFileSync(verifyFile, 'utf8')).oordelen ?? []) verdicts.set(`${o.id}|${o.vorm ?? ''}`, o);
  const r = { chunks: outs.length, read: 0, proposed: 0, A: 0, B: 0, applied: [] as unknown[], terug: [] as unknown[], verbeterd: [] as unknown[], unverified: [] as unknown[], refused: [] as unknown[], vragen: [] as unknown[], opvallend: [] as string[], vertrouwen: [] as string[], marked: 0 };
  const newValue = new Map<string, Map<string, string>>();
  const readIds = new Set<string>();
  for (const f of outs) {
    const out = JSON.parse(readFileSync(join(vc, 'out', f), 'utf8'));
    const inFile = join(vc, 'in', f.replace(/\.json$/, '.jsonl'));
    for (const line of readFileSync(inFile, 'utf8').split('\n').filter(Boolean)) readIds.add(JSON.parse(line).id);
    r.read += Number(out.read) || 0;
    r.vragen.push(...(out.vragen ?? []));
    r.opvallend.push(...(out.opvallend ?? []));
    if (out.vertrouwen) r.vertrouwen.push(out.vertrouwen);
    for (const c of out.changes ?? []) {
      r.proposed++;
      const vorm = c.vorm ?? '';
      const e = byKey.get(`${lang}|${c.id}`);
      const form = e?.forms.find((x) => x.form === vorm);
      const refuse = (why: string) => r.refused.push({ id: c.id, vorm, why });
      if (!e || !form) { refuse('id or form not found'); continue; }
      const v = verdicts.get(`${c.id}|${vorm}`);
      if (!v) { r.unverified.push({ id: c.id, vorm }); continue; }
      if (v.oordeel === 'terug') { r.terug.push({ id: c.id, vorm, reden: v.reden }); continue; }
      const beter = String((v.oordeel === 'verbeterd' ? v.beter : c.beter) ?? '').trim();
      if (!beter || beter === form.value) { refuse('no new text'); continue; }
      if (c.was !== undefined && String(c.was).trim() !== form.value.trim()) { refuse('the text changed since the read (was ≠ current)'); continue; }
      if (/[\r\n]/.test(beter)) { refuse('newline in the new text'); continue; }
      if (placeholders(form.value).join(' ') !== placeholders(beter).join(' ')) { refuse('placeholders differ'); continue; }
      if (formStatus(e, vorm) === 'nagekeken') { refuse('already checked by a person'); continue; }
      (newValue.get(c.id) ?? newValue.set(c.id, new Map()).get(c.id)!).set(vorm, beter);
      if (c.soort === 'A') r.A++; else r.B++;
      const item = { id: c.id, vorm, soort: c.soort, was: form.value, nu: beter, reden: c.reden, file: e.file };
      r.applied.push(item);
      if (v.oordeel === 'verbeterd') r.verbeterd.push({ id: c.id, vorm, reden: v.reden });
    }
  }
  for (const id of readIds) {
    const e = byKey.get(`${lang}|${id}`);
    if (!e) continue;
    const src = sources.get(e.file)!;
    const changed = newValue.get(id);
    for (const [vorm, value] of changed ?? []) {
      const f = e.forms.find((x) => x.form === vorm)!;
      push(e.file, [{ start: f.start, end: f.end, text: literal(value, f.quote) }]);
    }
    // Only the x form carries a mark ("// x: nieuw, nalezen"): the new mark is about x too.
    const own = e.comments.map((c) => c.text).join(' ');
    const parts = own.split('//').map((p) => p.trim()).filter((p) => /\bnalezen\b|\bnagelezen\b/.test(p));
    const xOnly = parts.length > 0 && parts.every((p) => /^x:/.test(p));
    const mark = changed ? FIX : `nieuw, nalezen // ${xOnly ? 'x: ' : ''}${READ}`;
    push(e.file, markChecked(src, e, `${xOnly ? 'x: ' : ''}${mark}`));
    r.marked++;
  }
  report[lang] = r;
}

let files = 0;
for (const [file, list] of edits) {
  const before = sources.get(file)!;
  const after = applyEdits(before, list);
  // The same entries and forms; only the changed values differ.
  const a = scanSource(file, after, fileLang(file));
  const b = scanSource(file, before, fileLang(file));
  if (a.length !== b.length || a.some((e, i) => e.id !== b[i].id || e.forms.length !== b[i].forms.length)) throw new Error(`after the edits ${file} no longer scans the same`);
  if (write) writeFileSync(join(root, file), after);
  files++;
}
writeFileSync(join(vc, 'report.json'), JSON.stringify(report, null, 1));
for (const [lang, r] of Object.entries(report) as [string, any][]) console.log(lang, `chunks ${r.chunks} read ${r.read} proposed ${r.proposed} applied ${r.applied.length} (A ${r.A}, B ${r.B}) terug ${r.terug.length} verbeterd ${r.verbeterd.length} unverified ${r.unverified.length} refused ${r.refused.length} vragen ${r.vragen.length} marked ${r.marked}`);
console.log(write ? `written: ${files} files` : `dry run: ${files} files would change`);
