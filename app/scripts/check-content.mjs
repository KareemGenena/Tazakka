/**
 * Proves that the app's content is Kareem's, letter for letter.
 *
 *     npm run check-content
 *
 * 1. FIDELITY. Every string in src/content that is presented as his words —
 *    finished text (`kg`), notes of his quoted in "still to come" cards
 *    (`hint`), quotations, his Arabic, his transliterations, the meanings
 *    lifted from his sentences, the names of the stations — must be found,
 *    character for character, inside one paragraph of his plan (.docx),
 *    after the changes he decided (src/content/typoFixes.ts: the typo fixes,
 *    the changes of wording, the spellings he settled), and nothing else.
 *    Quotations from his answers of 2026-12-07 are checked against
 *    docs/planning/07-decisions.md.
 *
 *    What is NOT his word for word must say so: a paragraph written up from
 *    a note of his, a translation or a glossary line drafted for him. Each
 *    such piece is `published` and carries the day he approved it; a `draft`
 *    may exist only where the app keeps it out of every built copy.
 *
 * 2. COVERAGE. Every paragraph of the plan's Content section must be
 *    accounted for: shown in the app, or listed below with the reason it is
 *    not. Whatever is left over is printed, so nothing of his is dropped
 *    silently.
 *
 * 3. STRUCTURE. Ids are unique, every reference (tag, phrase, station, slot,
 *    ayah, zikr) exists, and nothing called "the five rulings" sits before
 *    Day 8.
 *
 * 4. HIS RULE OF 2026-12-08: "All azkar should show the Arabic text, the
 *    transliteration, the translation." Every line of the table must have
 *    the three: the Arabic in quran.json or azkar.json, never typed.
 *
 * It needs his plan beside the repo (see scripts/lib/docx.mjs). Without the
 * plan it stops with a message and a non-zero exit code.
 */
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { PLAN_PATH, planExists, readPlanParagraphs } from './lib/docx.mjs';

process.removeAllListeners('warning'); // Node's notice about reading .ts files

const here = dirname(fileURLToPath(import.meta.url));
const content = (file) => import(pathToFileURL(join(here, '..', 'src', 'content', file)).href);

const { DAYS } = await content('days/index.ts');
const { PHRASES, SURAH_NAMES } = await content('phrases.ts');
const { SLOTS, STATIONS, PRAYERS, PLACEHOLDER } = await content('salah.ts');
const { GLOSSARY } = await content('glossary.ts');
const { TAGS } = await content('tags.ts');
const { MOTTO, WELCOME_PAGES, NOT_YET_PLACED } = await content('firstRun.ts');
const { TYPO_FIXES, WORDING_CHANGES, SPELLING_RULINGS } = await content('typoFixes.ts');
/** Every change made to his words, in the order they are applied: the typo fixes he approved, the changes of wording he decided, the spellings he settled. */
const CHANGES = [...TYPO_FIXES, ...WORDING_CHANGES, ...SPELLING_RULINGS];
const QURAN = JSON.parse(readFileSync(join(here, '..', 'src', 'content', 'quran.json'), 'utf8'));
const AZKAR = JSON.parse(readFileSync(join(here, '..', 'src', 'content', 'azkar.json'), 'utf8')).azkar;
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

const problems = [];
const fail = (msg) => problems.push(msg);

if (!planExists()) {
  console.error(`The plan was not found at:\n  ${PLAN_PATH}\nSet TAZAKKA_PLAN to its path and run again.`);
  process.exit(2);
}

// ── The plan, with his approved changes applied and nothing else ─────────
const raw = readPlanParagraphs().map((p) => p.text);
const usedFix = new Map();
const paragraphs = raw.map((text) => {
  let t = text;
  for (const fix of CHANGES) {
    if (t.includes(fix.from)) {
      usedFix.set(fix, (usedFix.get(fix) ?? 0) + t.split(fix.from).length - 1);
      t = t.split(fix.from).join(fix.to);
    }
  }
  return t;
});
for (const fix of CHANGES) {
  const n = usedFix.get(fix) ?? 0;
  const expected = fix.count ?? 1;
  if (n !== expected) fail(`the change “${fix.from}” → “${fix.to}” was found ${n} times in the plan (expected ${expected})`);
}

const decisions = readFileSync(join(here, '..', '..', 'docs', 'planning', '07-decisions.md'), 'utf8');

const contentStart = paragraphs.findIndex((t) => t.trim() === 'Content');
if (contentStart < 0) fail('could not find the “Content” heading in the plan');

/** The paragraphs (indices) that hold `s` whole. */
const holders = (s) => {
  const out = [];
  paragraphs.forEach((t, i) => {
    if (t.includes(s)) out.push(i);
  });
  return out;
};

// ── Collect every string presented as his ────────────────────────────────
/** { text, where, origin, cover } — `cover`: 'body' claims the paragraph it is in; 'exact' only a paragraph it equals; 'start' only one it starts; false: checked, claims nothing. */
const his = [];
const add = (text, where, { origin = 'plan', cover = false } = {}) => {
  if (typeof text !== 'string' || !text) return;
  his.push({ text, where, origin, cover });
};

/** Lesson text may carry `{{ … }}` around an instruction of his: the braces are the app's, the rest is his. */
const plain = (s) => s.replace(/\{\{|\}\}/g, '');

const counts = new Map(); // day → { kg, hint, gap, published }
const bump = (day, kind) => {
  const c = counts.get(day) ?? { kg: 0, hint: 0, gap: 0, published: 0 };
  c[kind]++;
  counts.set(day, c);
};
/** What is not his word for word, and the day he approved it. */
const approvedPieces = [];
const drafts = [];
const approvedOn = (day, where) => {
  if (!day || !ISO_DAY.test(day)) fail(`${where}: it is not his word for word, so it must carry the day he approved it`);
  else approvedPieces.push([where, day]);
};
const publishedTexts = new Set();

const stationById = new Map(STATIONS.map((s) => [s.id, s]));
const slotById = new Map(SLOTS.map((s) => [s.id, s]));
const phraseById = new Map(PHRASES.map((p) => [p.id, p]));
const tagIds = new Set(TAGS.map((t) => t.id));

const walk = (blocks, where, day, seen) => {
  for (const b of blocks) {
    const at = `${where} › ${b.id}`;
    if (seen.has(b.id)) fail(`${where}: the block id “${b.id}” is used twice`);
    seen.add(b.id);
    switch (b.type) {
      case 'text':
        if (b.status === 'kg' || b.status === 'hint') {
          add(plain(b.text), at, { origin: b.origin ?? 'plan', cover: 'body' });
          bump(day, b.status);
          if (b.approved || b.from) fail(`${at}: “approved” and “from” belong to a published paragraph only`);
        } else if (b.status === 'published') {
          // Written up from a note of his and approved by him: the note is checked, and accounts for his paragraph.
          approvedOn(b.approved, at);
          if (b.from) add(plain(b.from), `${at} (the note it was written from)`, { cover: 'body' });
          publishedTexts.add(b.text);
          bump(day, 'published');
        } else {
          // A draft in a lesson is drawn on the builder's computer only (Blocks.tsx).
          drafts.push(at);
        }
        if (/\{\{/.test(b.text) !== /\}\}/.test(b.text)) fail(`${at}: unbalanced {{ }}`);
        break;
      case 'list':
        if (b.status !== 'kg' && b.status !== 'hint') fail(`${at}: status “${b.status}”`);
        for (const item of b.items) add(plain(item.text), at, { cover: 'body' });
        bump(day, b.status === 'hint' ? 'hint' : 'kg');
        break;
      case 'gap':
        if (b.quote) add(b.quote.text, at, { origin: b.quote.origin });
        bump(day, 'gap');
        break;
      case 'picture':
        if (b.quote) add(b.quote.text, at, { origin: b.quote.origin });
        bump(day, 'gap');
        break;
      case 'recording':
      case 'tool':
        bump(day, 'gap');
        break;
      case 'note':
        if (b.quote) add(b.quote.text, at, { origin: b.quote.origin });
        break;
      case 'phrase':
        for (const id of b.phrases) if (!phraseById.has(id)) fail(`${at}: no such phrase “${id}”`);
        if (b.fills && !slotById.has(b.fills)) fail(`${at}: no such slot “${b.fills}”`);
        bump(day, 'kg');
        break;
      case 'quran':
        for (let a = b.from; a <= b.to; a++) {
          if (!QURAN.ayat[`${b.surah}:${a}`]) fail(`${at}: ${b.surah}:${a} is not in quran.json — add it to scripts/fetch-quran.mjs`);
        }
        if (b.proposed !== undefined) {
          // Proposed for his review, not chosen: shown in the "still to come" view only (Blocks.tsx).
          if (!ISO_DAY.test(b.proposed)) fail(`${at}: “proposed” must be the day it was proposed`);
          if (!b.note) fail(`${at}: a proposed ayah says why it was proposed`);
          bump(day, 'gap');
        } else bump(day, 'kg');
        break;
      case 'hadith':
        if (b.status === 'published') {
          approvedOn(b.approved, at);
          if (!b.azkar || !AZKAR[b.azkar]) fail(`${at}: its Arabic must be a phrase of azkar.json (“${b.azkar}”)`);
          if (b.arabic) fail(`${at}: an approved hadith shows the text of its source, not typed Arabic`);
          if (!b.translation || !b.source) fail(`${at}: an approved hadith needs its translation and its reference`);
          bump(day, 'published');
        } else {
          add(b.arabic, at, { cover: 'body' });
          bump(day, 'kg');
        }
        break;
      case 'station':
        if (!stationById.has(b.station)) fail(`${at}: no such station “${b.station}”`);
        bump(day, 'kg');
        break;
      case 'filmstrip':
        for (const id of b.stations) if (!stationById.has(id)) fail(`${at}: no such station “${id}”`);
        break;
      case 'store-link':
        add(b.android.label, at, { cover: 'body' });
        add(b.ios.label, at, { cover: 'body' });
        bump(day, 'kg');
        break;
      case 'special':
        walk(b.blocks, at, day, seen);
        break;
      case 'salah':
      case 'recap':
      case 'new-words':
        break;
      default:
        fail(`${at}: unknown block type “${b.type}”`);
    }
  }
};

for (const page of WELCOME_PAGES) {
  if (page.title) add(page.title, `first run › ${page.id} (title)`, { cover: 'exact' });
  walk(page.blocks, `first run › ${page.id}`, 0, new Set());
}
walk(NOT_YET_PLACED, 'not yet placed', 0, new Set());

for (const day of DAYS) {
  const seen = new Set();
  const stepIds = new Set();
  for (const step of day.steps) {
    const where = `Day ${day.day} › ${step.id}`;
    if (stepIds.has(step.id)) fail(`${where}: the step id is used twice`);
    stepIds.add(step.id);
    if (!tagIds.has(step.tag)) fail(`${where}: no such tag “${step.tag}”`);
    if (step.title) add(step.title, `${where} (title)`, { cover: 'exact' });
    walk(step.blocks, where, day.day, seen);
    // The five rulings must not appear before Day 8.
    if (day.day < 8 && /five rulings/i.test(JSON.stringify(step))) fail(`${where}: “the five rulings” must not appear before Day 8`);
  }
  if (day.complete) walk(day.complete, `Day ${day.day} › complete`, day.day, new Set());
}

// The motto (his decision of 2026-12-08): Al-Aala 87:14–17 from the Tanzil
// text, and a translation that is a draft until he approves it.
for (let a = MOTTO.from; a <= MOTTO.to; a++) {
  if (!QURAN.ayat[`${MOTTO.surah}:${a}`]) fail(`motto: ${MOTTO.surah}:${a} is not in quran.json — add it to scripts/fetch-quran.mjs`);
}
if (MOTTO.translation.lines.length !== MOTTO.to - MOTTO.from + 1) fail('motto: the translation needs one line for each ayah');
if (MOTTO.translation.status === 'published') approvedOn(MOTTO.translation.approved, 'motto (translation)');
else if (MOTTO.translation.status === 'draft') drafts.push('the translation of the motto (Al-Aala 87:14–17): shown on the builder’s computer only');
else fail('motto: the translation must be a draft or published');

// The table of ayat and azkar, as he approved it. What his plan holds is
// checked against the plan; his own transliteration or meaning is never
// replaced by another; every line has its three parts.
const lacking = [];
for (const p of PHRASES) {
  add(p.plan?.translit, `phrase ${p.id} (his transliteration)`, { cover: 'exact' });
  add(p.plan?.arabic, `phrase ${p.id} (his Arabic)`);
  add(p.plan?.meaning, `phrase ${p.id} (his meaning)`);
  if (p.plan?.translit && p.plan.translit !== p.translit) fail(`phrase ${p.id}: his plan has a transliteration (“${p.plan.translit}”), and another is shown`);
  if (p.plan?.meaning && p.plan.meaning !== p.meaning) fail(`phrase ${p.id}: his plan has a meaning (“${p.plan.meaning}”), and another is shown`);
  if (p.quran && !QURAN.ayat[`${p.quran.surah}:${p.quran.ayah}`]) fail(`phrase ${p.id}: ${p.quran.surah}:${p.quran.ayah} is not in quran.json`);
  if (p.quran && AZKAR[p.id]) fail(`phrase ${p.id}: an ayah must not also be in azkar.json`);
  const missing = [];
  if (!p.quran && !AZKAR[p.id]?.lines?.length) missing.push('Arabic');
  if (!p.translit) missing.push('transliteration');
  if (!p.meaning) missing.push('translation');
  if (missing.length) lacking.push([p, missing]);
  if (p.remark && !publishedTexts.has(p.remark)) fail(`phrase ${p.id}: the sentence shown with it is not a paragraph he approved`);
}
for (const [p, missing] of lacking) fail(`phrase ${p.id} lacks ${missing.join(', ')} — his rule: all azkar show the Arabic, the transliteration and the translation`);
if (!phraseById.has(PLACEHOLDER)) fail('the placeholder phrase is missing');
for (const [n, name] of Object.entries(SURAH_NAMES)) add(name, `surah ${n} (name)`);

for (const s of SLOTS) {
  add(s.name, `slot ${s.id} (name)`);
  for (const part of s.parts) if (!phraseById.has(part.phrase)) fail(`slot ${s.id}: no such phrase “${part.phrase}”`);
}
for (const s of STATIONS) {
  add(s.name, `station ${s.id} (name)`, { cover: 'start' });
  for (const slot of s.slots) if (!slotById.has(slot)) fail(`station ${s.id}: no such slot “${slot}”`);
  if (s.caption) add(plain(s.caption), `station ${s.id} (caption)`, { cover: 'body' });
}
for (const p of PRAYERS) add(p.name, `prayer ${p.id} (name)`);

const formOwner = new Map();
for (const g of GLOSSARY) {
  if (!g.forms.includes(g.term)) fail(`glossary ${g.id}: the headword “${g.term}” is not among its forms`);
  for (const f of g.forms) {
    add(f, `glossary ${g.id} (form)`);
    if (formOwner.has(f)) fail(`glossary: “${f}” is a form of both ${formOwner.get(f)} and ${g.id}`);
    formOwner.set(f, g.id);
  }
  add(g.quote, `glossary ${g.id} (quote)`);
  add(g.arabic, `glossary ${g.id} (Arabic)`);
  if (g.phraseId && !phraseById.has(g.phraseId)) fail(`glossary ${g.id}: no such phrase “${g.phraseId}”`);
  if (g.approved) {
    // A line drafted for him, or edited by him, in his review of the glossary.
    if (!g.meaning) fail(`glossary ${g.id}: approved, but it has no meaning`);
    approvedOn(g.approved, `glossary ${g.id} (meaning)`);
  } else if (g.meaning) {
    // Lifted from his own sentence, word for word.
    add(g.meaning, `glossary ${g.id} (meaning)`);
    if (!g.quote || !g.quote.includes(g.meaning)) fail(`glossary ${g.id}: the meaning is not inside a sentence of his, and it carries no approval`);
  }
}

// ── 1. Fidelity ──────────────────────────────────────────────────────────
const covered = paragraphs.map((t) => new Uint8Array(t.length));
let checked = 0;
for (const h of his) {
  checked++;
  if (h.origin === 'decisions') {
    if (!decisions.includes(h.text)) fail(`NOT IN 07-decisions — ${h.where}:\n      “${h.text}”`);
    continue;
  }
  const at = holders(h.text);
  if (!at.length) {
    fail(`NOT IN THE PLAN — ${h.where}:\n      “${h.text.length > 140 ? h.text.slice(0, 140) + '…' : h.text}”`);
    continue;
  }
  if (!h.cover) continue;
  for (const i of at) {
    const t = paragraphs[i];
    if (h.cover === 'exact' && t.trim() !== h.text) continue;
    if (h.cover === 'start' && !t.startsWith(h.text)) continue;
    for (let from = t.indexOf(h.text); from >= 0; from = t.indexOf(h.text, from + 1)) {
      covered[i].fill(1, from, from + h.text.length);
      if (h.cover !== 'body') break;
    }
  }
}

// The unfixed spellings and the wordings he changed must not survive anywhere in the lesson text.
// (A note to him may quote his original words, so notes are left out of this search.)
const everything = JSON.stringify({ DAYS, PHRASES, GLOSSARY, WELCOME_PAGES, NOT_YET_PLACED, STATIONS, SLOTS }, (key, value) => (key === 'note' ? undefined : value));
for (const fix of CHANGES) if (everything.includes(fix.from)) fail(`the unchanged wording “${fix.from}” is still in the content`);


// ── 2. Coverage of the plan's Content section ────────────────────────────
/** Paragraphs that are structure, not content. */
const STRUCTURE = [/^Content$/, /^Day \d+$/, /^Add this:$/, /^Assignment$/, /^Graphics List$/, /^Progression\/Days$/, /^Ayah of the day$/, /^Hadith of the day$/, /^Quran Memorization$/];

/** Paragraphs deliberately not shown as text, by how they begin, with the reason. */
const NOT_SHOWN = [
  ['For the Salah tutorial, we did good work', 'a note to Claude about Ashuddahuma'],
  ['I am still adding/building the content', 'a note to Claude about the plan itself'],
  ['Can we create this function based on location?', 'a build instruction: the prayer-times tool and its settings (a later session); the prayer-times box stands in its place'],
  ['Can we create that Qibla function in the app?', 'a build instruction: the Qibla compass (a later session); the compass box stands in its place'],
  ['Use an app to find the Qibla.', 'his ruling of 2026-12-08: it does not apply, because the Qibla compass will be built in the app'],
  ['Qibla facing, compass.', 'the list of pictures: shown as the picture box in the Qibla step'],
  ['Each one of the stations above.', 'the list of pictures: each station has its picture box'],
  ['Each of the wudu steps above.', 'the list of pictures: each wudu step has its picture box'],
  ['Two pictures, for the attire', 'the list of pictures: the two attire picture boxes'],
  ['All graphics should be Islamic style.', 'an instruction about the pictures (docs/planning/04-graphics-plan.md)'],
  ['إن الذين آمنوا وعملوا الصالحات', 'Quran text he typed (10:9): shown on Day 3 from the Tanzil text instead'],
  ['قل يا عبادي الذين أسرفوا', 'Quran text he typed (39:53): shown on Day 1 from the Tanzil text instead'],
  ['والعصر إن الإنسان لفي خسر', 'Quran text he typed (Al-’Asr): never shown from typed text; listed in the Library as not yet placed'],
  ['والذين جاهدوا فينا', 'Quran text he typed (29:69): shown on Day 2 from the Tanzil text instead'],
];

/** What may be left of a paragraph after its shown parts are taken out, with the reason. */
const LEFTOVERS = [
  ['سبعة يظلهم الله في ظله', 'Assign to day 2', 'his instruction: it is why this hadith is on Day 2'],
];

const leftoverOf = (i) => {
  const t = paragraphs[i];
  let out = '';
  for (let k = 0; k < t.length; k++) out += covered[i][k] ? '\u0000' : t[k];
  return out
    .split('\u0000')
    .map((s) => s.replace(/^[\s.,;:()]+|[\s.,;:()]+$/g, ''))
    .filter(Boolean);
};

const uncovered = [];
const notShown = [];
for (let i = contentStart; i < paragraphs.length; i++) {
  const t = paragraphs[i];
  if (!t.trim()) continue;
  if (STRUCTURE.some((re) => re.test(t.trim()))) continue;
  const skip = NOT_SHOWN.find(([prefix]) => t.startsWith(prefix));
  if (skip) {
    notShown.push([t, skip[1]]);
    continue;
  }
  let left = leftoverOf(i);
  const allowed = LEFTOVERS.find(([prefix]) => t.startsWith(prefix));
  if (allowed) left = left.filter((s) => s !== allowed[1]);
  if (left.length) uncovered.push([i, t, left]);
}
for (const [i, t, left] of uncovered) {
  fail(`A PARAGRAPH OF THE PLAN IS NOT FULLY ACCOUNTED FOR (paragraph ${i + 1}):\n      “${t.slice(0, 90)}${t.length > 90 ? '…' : ''}”\n      left over: ${left.map((s) => `“${s}”`).join(' · ')}`);
}

// ── Report ───────────────────────────────────────────────────────────────
console.log(`Plan: ${PLAN_PATH}`);
console.log(`\nThe only changes to his words.`);
console.log(`Typo fixes he approved:`);
for (const fix of TYPO_FIXES) console.log(`  ${fix.page.padEnd(5)} “${fix.from}” → “${fix.to}”`);
console.log(`Changes of wording he decided:`);
for (const fix of WORDING_CHANGES) console.log(`  ${fix.page.padEnd(5)} “${fix.from}” → “${fix.to}”   (his ruling: ${fix.ruling})`);
console.log(`Spellings he settled:`);
for (const fix of SPELLING_RULINGS) console.log(`  ${fix.page.padEnd(5)} “${fix.from}” → “${fix.to}”${fix.count ? ` (${fix.count} times)` : ''}   (his ruling: ${fix.ruling})`);

console.log(`\nStrings of his checked against the plan: ${checked}`);

const days = [...new Set(approvedPieces.map(([, day]) => day))].sort();
console.log(`\nNot his word for word, and approved by him: ${approvedPieces.length} pieces (${days.join(', ')}) —`);
const kinds = { 'glossary meanings': (w) => w.startsWith('glossary '), 'paragraphs and hadith written up from his notes': (w) => w.startsWith('Day ') || w.startsWith('first run'), other: () => true };
const left = [...approvedPieces];
for (const [name, test] of Object.entries(kinds)) {
  const mine = left.filter(([w]) => test(w));
  for (const m of mine) left.splice(left.indexOf(m), 1);
  if (mine.length) console.log(`  ${String(mine.length).padStart(3)}  ${name}`);
}
console.log(`  The translations and transliterations of the table of ayat and azkar: approved as a whole on 2026-12-08 (docs/review/01-ayat-and-azkar.md).`);

console.log(`\nAyat and azkar complete (Arabic, transliteration, translation): ${PHRASES.length - lacking.length} of ${PHRASES.length}.`);

console.log(`\nDrafts waiting for his review (never in a built app): ${drafts.length}`);
for (const d of drafts) console.log(`  ${d}`);

console.log(`\nWhat each day holds (blocks):`);
console.log(`  ${'day'.padEnd(6)}${'steps'.padEnd(7)}${'his words'.padEnd(11)}${'approved'.padEnd(10)}${'his notes (hints)'.padEnd(19)}still to come`);
for (const day of DAYS) {
  const c = counts.get(day.day) ?? { kg: 0, hint: 0, gap: 0, published: 0 };
  console.log(`  ${String(day.day).padEnd(6)}${String(day.steps.length).padEnd(7)}${String(c.kg).padEnd(11)}${String(c.published).padEnd(10)}${String(c.hint).padEnd(19)}${c.gap}`);
}

console.log(`\nParagraphs of the plan's Content section that are deliberately not shown as text: ${notShown.length}`);
for (const [t, why] of notShown) console.log(`  “${t.slice(0, 46)}…” — ${why}`);

if (problems.length) {
  console.error(`\n${problems.length} PROBLEM${problems.length === 1 ? '' : 'S'}:\n`);
  for (const p of problems) console.error(`  ✗ ${p}\n`);
  process.exit(1);
}
console.log(`\n✓ Every line presented as his is in his plan, letter for letter; everything else carries the day he approved it; every paragraph of the plan's Content section is accounted for; every line of the table has its Arabic, its transliteration and its translation.`);
