/**
 * Writes the documents Kareem reads, in docs/review/:
 *
 *     npm run review
 *
 *   01-ayat-and-azkar.md   the table of ayat and azkar as he approved it on
 *                          2026-12-08, and every change his review made
 *   02-glossary.md         the glossary as he approved it, and his edits
 *   03-three-lines.md      the three notes written up, as approved
 *   04-still-open.md       what waits for him
 *
 * The documents are a reading copy of the app's content (src/content), which
 * is where what he approved now lives. docs/review/drafts.json adds what the
 * app does not hold: where each line is said, what each line was when he
 * reviewed it, his words for each change, and what is still open.
 *
 * The Arabic that is taught is never typed: it comes from
 * src/content/azkar.json (cut from the hadiths as printed, by
 * tools/make-azkar.py) and src/content/quran.json (the Tanzil text).
 * In the documents, **bold** is his and *italic* was drafted for him.
 *
 * The script fails, and writes nothing, if a line differs from what he
 * reviewed and no word of his is recorded for the change.
 */
import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

process.removeAllListeners('warning'); // Node's notice about reading .ts files

const here = dirname(fileURLToPath(import.meta.url));
const ROOT = join(here, '..', '..');
const OUT = join(ROOT, 'docs', 'review');
const content = (file) => import(pathToFileURL(join(here, '..', 'src', 'content', file)).href);
const json = (...parts) => JSON.parse(readFileSync(join(ROOT, ...parts), 'utf8'));

const { DAYS } = await content('days/index.ts');
const { PHRASES, SURAH_NAMES } = await content('phrases.ts');
const { GLOSSARY } = await content('glossary.ts');
const { MOTTO } = await content('firstRun.ts');
const { TYPO_FIXES, WORDING_CHANGES, SPELLING_RULINGS } = await content('typoFixes.ts');
const AZKAR = json('app', 'src', 'content', 'azkar.json').azkar;
const SOURCES = json('docs', 'sources', 'azkar.json').hadiths;
const QURAN = json('app', 'src', 'content', 'quran.json');
const REVIEW = json('docs', 'review', 'drafts.json');

const problems = [];
const fail = (msg) => problems.push(msg);
const phraseById = new Map(PHRASES.map((p) => [p.id, p]));

// ── Arabic: only what the sources hold ───────────────────────────────────
const MARKS = /[ً-ْٰـ]/g;
const HAS_MARK = /[ً-ْٰ]/;
/** The letters alone, with the spellings of alif and of the final yeh made one. */
const letters = (s) =>
  s
    .replace(MARKS, '')
    // The alif of the Mushaf's spelling (ٱ) first: it lies outside the range kept below.
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[^ء-ي]/g, '')
    .replace(/ى/g, 'ي');
const ARABIC_RUN = /[؀-ۿ]+(?:\s+[؀-ۿ]+)*/g;

const arabicOf = (id) => {
  const a = AZKAR[id];
  if (!a) {
    fail(`no such phrase in azkar.json: ${id}`);
    return '?';
  }
  return a.lines.join(' ');
};
const mottoLines = () => {
  const out = [];
  for (let a = MOTTO.from; a <= MOTTO.to; a++) {
    out.push(`> ${QURAN.ayat[`${MOTTO.surah}:${a}`]} (${a})  `, `> *${MOTTO.translation.lines[a - MOTTO.from]}*`, '>');
  }
  return out.slice(0, -1).join('\n');
};
/** Put the Arabic in place of each {{azkar:id}}, and the motto in place of {{motto}}. */
const fill = (s) => s.replace(/\{\{azkar:([\w-]+)\}\}/g, (_, id) => arabicOf(id)).replace('{{motto}}', mottoLines());

// Every word of Arabic typed in the review file must be a word of his plan, of a hadith or of an ayah.
const allText = (blocks) =>
  blocks.flatMap((b) => {
    if (b.type === 'text') return [b.text, b.from ?? ''];
    if (b.type === 'list') return b.items.map((i) => i.text);
    if (b.type === 'special') return allText(b.blocks);
    if (b.type === 'hadith') return [b.arabic ?? ''];
    return [];
  });
const planText = DAYS.flatMap((d) => d.steps.flatMap((s) => allText(s.blocks)));
const haystack = letters(
  [...SOURCES.map((h) => h.hadith), ...PHRASES.map((p) => p.plan?.arabic ?? ''), ...planText, ...Object.values(QURAN.ayat)].join(' '),
);
/** Arabic words of his own replies, quoted in a note (a term of grammar, not text that is taught). */
const HIS_OWN = new Set(REVIEW.quotedFromHisReplies ?? []);
const checkTyped = (s, where) => {
  for (const run of s.replace(/\{\{[\w:-]+\}\}/g, ' ').match(ARABIC_RUN) ?? []) {
    if (HIS_OWN.has(run)) continue;
    if (HAS_MARK.test(run)) fail(`${where}: Arabic with marks is typed in drafts.json (“${run}”); use {{azkar:id}}`);
    if (!haystack.includes(letters(run))) fail(`${where}: “${run}” is in neither his plan, a hadith nor an ayah`);
  }
};
const walkStrings = (value, where) => {
  if (typeof value === 'string') checkTyped(value, where);
  else if (Array.isArray(value)) value.forEach((v, i) => walkStrings(v, `${where}[${i}]`));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) walkStrings(v, `${where}.${k}`);
};
walkStrings({ ...REVIEW, quotedFromHisReplies: [] }, 'drafts');

const his = (s) => `**${s}**`;
const mine = (s) => `*${s}*`;
const cell = (s) => s.replace(/\|/g, '\\|');
// The day here, not the day in UTC: an evening's work must not be dated tomorrow.
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
const reviewed = REVIEW.reviewedOn;
const written = `*Written by \`npm run review\` on ${today}, from the app's content. Do not edit this file by hand: tell Claude what to change.*`;

// ── 01: the ayat and the azkar ───────────────────────────────────────────
let n = 0;
const numberOf = new Map();
const dayParts = [];
const changes = [];
for (const { day, ids } of REVIEW.days) {
  const rows = [];
  const notes = [];
  for (const id of ids) {
    n += 1;
    numberOf.set(id, n);
    const p = phraseById.get(id);
    const r = REVIEW.phrases[id];
    if (!p) {
      fail(`Day ${day}: ${id} is not in phrases.ts`);
      continue;
    }
    if (!r?.use || !r?.was) {
      fail(`${id}: drafts.json must say where it is said, and what it was when he reviewed it`);
      continue;
    }
    const quran = p.quran;
    const arabic = quran ? QURAN.ayat[`${quran.surah}:${quran.ayah}`] : arabicOf(id);
    if (!arabic) fail(`${id}: no Arabic`);
    const from = quran ? `Quran ${quran.surah}:${quran.ayah} (${SURAH_NAMES[quran.surah]}), the Tanzil text` : AZKAR[id] ? `[${AZKAR[id].hadith}](${AZKAR[id].url})` : '?';
    const translit = p.translit === p.plan?.translit || p.reviewed?.translit ? his(p.translit) : mine(p.translit);
    const meaning = p.meaning === p.plan?.meaning || p.reviewed?.meaning ? his(p.meaning) : mine(p.meaning);
    rows.push(`| ${n} | ${cell(r.use)} | ${arabic} | ${cell(translit)} | ${cell(meaning)} | ${from} |`);

    // What his review changed: every difference from the line he reviewed needs his words.
    for (const [field, label, now] of [
      ['arabic', 'Arabic', r.was.arabic ? arabic : undefined],
      ['translit', 'Transliteration', p.translit],
      ['meaning', 'Translation', p.meaning],
    ]) {
      const was = r.was[field];
      if (was === undefined || was === now) {
        if (r.rulings?.[field] && was === now) fail(`${id}: a ruling is recorded for its ${field}, which did not change`);
        continue;
      }
      const ruling = r.rulings?.[field];
      if (!ruling) fail(`${id}: its ${field} is not what he reviewed (“${was}” → “${now}”), and no word of his is recorded for the change`);
      changes.push(`| ${n} | ${label} | ${cell(was)} | ${cell(now)} | ${cell(ruling ?? '?')} |`);
    }
    for (const note of r.notes ?? []) notes.push(`**No. ${n}.** ${fill(note)}`);
  }
  dayParts.push(
    [`## Day ${day}`, '', '| No. | Where it is said | Arabic | Transliteration | Translation | The Arabic is from |', '|---|---|---|---|---|---|', ...rows, '', ...notes.flatMap((x) => [x, ''])].join('\n'),
  );
}
for (const id of Object.keys(REVIEW.phrases)) if (!numberOf.has(id)) fail(`drafts.json has ${id}, which no day lists`);
for (const p of PHRASES) if (!numberOf.has(p.id)) fail(`phrases.ts has ${p.id}, which no day of drafts.json lists`);

const respelled = Object.entries(AZKAR).flatMap(([id, a]) => a.changes.map((c) => ({ id, ...c })));
const RULES = {
  'lam-alif': 'the marks of lam-alif moved from the alif onto the lam',
  'dotless yeh': 'a yeh that carries a mark given its two dots',
  sukoon: 'a sukoon written on the lam of the article before a hamza',
};
const copied = [...new Set(SOURCES.map((h) => h.copied))].sort();
const fixRow = (f) => `| ${f.page} | ${cell(f.from)} | ${cell(f.to)} | ${cell(f.where)} | ${cell(f.ruling ?? 'a typo, fixed with your approval of 2026-12-07')} |`;

const doc1 = `# The ayat and azkar of Days 1 to 11, as you approved them

${written}

You reviewed this table on ${reviewed}. Your changes are made, and **the table is now in the app**: each of its ${n} lines shows its Arabic, its transliteration and its translation, wherever the words are taught or prayed.

- **Bold** is yours: from your plan, in the spelling you settled, or words you gave in your review.
- *Italic* was drafted for you, and you approved it.
- The Arabic is never typed by hand. For the azkar it is cut by script out of the hadith as printed at sunnah.com (“Ok to use sunnah.com as a source”). For the ayat it is the Tanzil text.

What your review changed is listed after the table. What still waits for you is in \`04-still-open.md\`.

${dayParts.join('\n')}
## What your review changed in the table

${changes.length} changes. Each row gives your words for it.

| No. | What | It was | It is now | Your words |
|---|---|---|---|---|
${changes.join('\n')}

Kept as it was, in your words:

${REVIEW.kept.map((k) => `- ${k}`).join('\n')}

## The same changes in your lesson text

Your plan's own sentences carry some of these words. They were brought into line too, and nothing else in them was touched. The app's check (\`npm run check-content\`) compares every sentence of yours with your plan, letter for letter, after exactly these changes.

| Page | Your plan has | The app has | Where | Your words |
|---|---|---|---|---|
${[...WORDING_CHANGES.filter((f) => f.made === reviewed && /wudu/.test(f.where)), ...SPELLING_RULINGS].map(fixRow).join('\n')}

## How Days 7 and 8 divide the second part of the tashahhud

As you agreed (“3, agree”; “2, agree with your suggestion”): Day 7 teaches the first long sentence and the short one, {{azkar:tashahhud-2-3}}; Day 8 teaches the second long sentence. In Pray, from Day 8, the four are shown in the order they are said: the first long sentence, the short one, the second long sentence, the short one again.

## The spellings the script changed in the Arabic

You agreed to these on ${reviewed}. The hadiths are kept whole in \`docs/sources/azkar.json\`, with the day each was copied (${copied.join(', ')}).

| Line | As printed | As written | Why |
|---|---|---|---|
${respelled.map((c) => `| ${numberOf.has(c.id) ? `No. ${numberOf.get(c.id)}` : c.id} | ${c.printed} | ${c.written} | ${c.rule.split(' and ').map((r) => RULES[r] ?? r).join('; ')} |`).join('\n')}
${
  MOTTO.translation.status === 'published'
    ? `
## The motto, as you approved it

${MOTTO.surahName} ${MOTTO.surah}:${MOTTO.from}–${MOTTO.to}, the ayat the name Tazakka is taken from. The ayat are the Tanzil text. The translation was drafted for you; you approved it on ${MOTTO.translation.approved} (“Your motto's translation is approved”). It is shown when the app is opened, and in Settings.

{{motto}}
`
    : ''
}`;

// ── 02: the glossary ─────────────────────────────────────────────────────
const glossRows = GLOSSARY.map((g, i) => {
  const rest = g.forms.filter((f) => f !== g.term);
  const also = rest.length ? ` (also ${rest.join(', ')})` : '';
  const own = !g.approved || g.his;
  return `| ${i + 1} | **${cell(g.term)}**${cell(also)} | ${own ? his(cell(g.meaning ?? '?')) : mine(cell(g.meaning ?? '?'))} | ${cell(g.quote ? `Your sentence${g.src ? ` (${g.src})` : ''}: ${g.quote}` : '')} |`;
});
for (const g of GLOSSARY) if (!g.meaning) fail(`glossary ${g.id}: no meaning`);
const glossChanges = Object.entries(REVIEW.glossary.was).map(([id, was]) => {
  const g = GLOSSARY.find((x) => x.id === id);
  if (!g) {
    fail(`glossary: drafts.json names ${id}, which is not a word of the glossary`);
    return '';
  }
  if (g.meaning === was) fail(`glossary ${id}: recorded as changed, but its meaning is what he reviewed`);
  const ruling = REVIEW.glossary.rulings[id];
  if (!ruling) fail(`glossary ${id}: changed, and no word of his is recorded for the change`);
  return `| ${GLOSSARY.indexOf(g) + 1} | **${cell(g.term)}** | ${cell(was)} | ${cell(g.meaning)} | ${cell(fill(ruling ?? '?'))} |`;
});
const ownCount = GLOSSARY.filter((g) => !g.approved || g.his).length;

const doc2 = `# The glossary, as you approved it

${written}

You reviewed the glossary on ${reviewed}: “Comments/edits below. Otherwise agree.” Your edits are made, and **the glossary is now in the app**: a tap on a green word shows its meaning, and the first time a word appears its meaning is written beside it.

It has ${GLOSSARY.length} words. ${ownCount} have a meaning in your own words; ${GLOSSARY.length - ownCount} have a meaning drafted for you.

- **Bold** is yours: lifted from the sentence of your plan shown beside it, or worded by you in your review.
- *Italic* was drafted for you, and you approved it.

| No. | Word | Meaning | From |
|---|---|---|---|
${glossRows.join('\n')}

## What your review changed

| No. | Word | It was | It is now | Your words |
|---|---|---|---|---|
${glossChanges.join('\n')}

And three headwords follow the spellings you settled:

${REVIEW.glossary.headwords.map((h) => `- ${h}`).join('\n')}

No word has its own Arabic spelling or a recording yet. A whole phrase (Allahu akbar, Al-hamdulellah, bismillah and the like) shows the Arabic of its line in the table.
`;

// ── 03: the three lines ──────────────────────────────────────────────────
const blockAt = (ref) => {
  const [day, id] = ref.split(':');
  const d = DAYS.find((x) => x.day === Number(day));
  const find = (blocks) => {
    for (const b of blocks) {
      if (b.id === id) return b;
      if (b.type === 'special') {
        const inner = find(b.blocks);
        if (inner) return inner;
      }
    }
    return undefined;
  };
  for (const step of d?.steps ?? []) {
    const b = find(step.blocks);
    if (b) return b;
  }
  fail(`three lines: no block ${ref} in the app's content`);
  return undefined;
};
const shown = (b) => {
  if (!b) return ['> ?'];
  if (b.status !== 'published' || !b.approved) fail(`three lines: ${b.id} is not marked as approved in the app's content`);
  if (b.type === 'text') return [`> ${b.text}`];
  if (b.type === 'hadith') return [`> ${b.intro}`, '>', `> ${arabicOf(b.azkar)}`, '>', `> “${b.translation}” (${b.source})`];
  return ['> ?'];
};

const doc3 = `# Three notes of yours, written up, as you approved them

${written}

You read these on ${reviewed}: “I reviewed the document ‘The three notes written up’ and agree.” **They are now in the app**, in the place of the notes they were written from. In the app's review view each one still shows your note under it. (The fourth line, about the Qibla, “doesn't apply”: the Qibla compass will be built.)

${REVIEW.lines
  .map((line, i) => {
    const blocks = line.blocks.map(blockAt);
    const note = blocks.find((b) => b?.from)?.from;
    return [
      `## ${i + 1}. ${line.title}`,
      '',
      `${line.where}. Your note:`,
      '',
      `> ${note ?? '?'}`,
      '',
      'In the app:',
      '',
      ...blocks.flatMap((b) => [...shown(b), '>']).slice(0, -1),
      '',
      fill(line.added),
      '',
    ].join('\n');
  })
  .join('\n')}`;

// ── 04: what is still open ───────────────────────────────────────────────
const doc4 = `# What still waits for you

${written}

${REVIEW.open.length === 1 ? 'One thing' : `${REVIEW.open.length} things`}, after your replies of ${reviewed}. Answer in a word where a word will do.

${REVIEW.open.map((q, i) => [`## ${i + 1}. ${q.title}`, '', ...q.body.flatMap((b) => [fill(b), ''])].join('\n')).join('\n')}`;

// ── Write ────────────────────────────────────────────────────────────────
const out1 = fill(doc1);
if (problems.length) {
  console.error(`${problems.length} problem${problems.length === 1 ? '' : 's'}; nothing written:\n`);
  for (const p of problems) console.error(`  ✗ ${p}`);
  process.exit(1);
}
const write = (name, text) => writeFileSync(join(OUT, name), text.replace(/\r\n/g, '\n'), 'utf8');
write('01-ayat-and-azkar.md', out1);
write('02-glossary.md', doc2);
write('03-three-lines.md', doc3);
write('04-still-open.md', doc4);
console.log(`docs/review/01-ayat-and-azkar.md   ${n} lines; ${changes.length} changes from his review; ${respelled.length} words respelled by the script`);
console.log(`docs/review/02-glossary.md         ${GLOSSARY.length} words: ${ownCount} in his words, ${GLOSSARY.length - ownCount} drafted and approved`);
console.log(`docs/review/03-three-lines.md      ${REVIEW.lines.length} notes written up, in the app`);
console.log(`docs/review/04-still-open.md       ${REVIEW.open.length} thing${REVIEW.open.length === 1 ? '' : 's'} that wait${REVIEW.open.length === 1 ? 's' : ''} for him`);
