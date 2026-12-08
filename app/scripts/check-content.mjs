/**
 * Proves that the app's content is Kareem's, letter for letter.
 *
 *     npm run check-content
 *
 * 1. FIDELITY. Every string in src/content that is presented as his words —
 *    finished text (`kg`), notes of his quoted in "still to come" cards
 *    (`hint`), quotations, his Arabic, his transliterations, the meanings in
 *    the glossary, the names of the stations — must be found, character for
 *    character, inside one paragraph of his plan (.docx), after the typo
 *    fixes he approved and the changes of wording he decided
 *    (src/content/typoFixes.ts), and nothing else. Quotations from his
 *    answers of 2026-12-07 are checked against docs/planning/07-decisions.md.
 *
 * 2. COVERAGE. Every paragraph of the plan's Content section must be
 *    accounted for: shown in the app, or listed below with the reason it is
 *    not. Whatever is left over is printed, so nothing of his is dropped
 *    silently.
 *
 * 3. STRUCTURE. Ids are unique, every reference (tag, phrase, station, slot,
 *    ayah) exists, and nothing called "the five rulings" sits before Day 8.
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
const { TYPO_FIXES, WORDING_CHANGES } = await content('typoFixes.ts');
/** Every change made to his words: the typo fixes he approved, then the changes of wording he decided. */
const CHANGES = [...TYPO_FIXES, ...WORDING_CHANGES];
const QURAN = JSON.parse(readFileSync(join(here, '..', 'src', 'content', 'quran.json'), 'utf8'));

const problems = [];
const fail = (msg) => problems.push(msg);

if (!planExists()) {
  console.error(`The plan was not found at:\n  ${PLAN_PATH}\nSet IPRAY_PLAN to its path and run again.`);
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
  if (n !== 1) fail(`the change “${fix.from}” → “${fix.to}” was found ${n} times in the plan (expected exactly once)`);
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

const counts = new Map(); // day → { kg, hint, gap }
const bump = (day, kind) => {
  const c = counts.get(day) ?? { kg: 0, hint: 0, gap: 0 };
  c[kind]++;
  counts.set(day, c);
};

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
        } else fail(`${at}: status “${b.status}” — nothing is drafted or published yet`);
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
        bump(day, 'kg');
        break;
      case 'hadith':
        add(b.arabic, at, { cover: 'body' });
        bump(day, 'kg');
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

add(MOTTO.name, 'motto (name)');
add(MOTTO.arabicName, 'motto (Arabic name)');
add(MOTTO.hadith, 'motto (hadith)');

for (const p of PHRASES) {
  add(p.translit, `phrase ${p.id} (transliteration)`, { cover: 'exact' });
  add(p.arabic, `phrase ${p.id} (Arabic)`);
  add(p.meaning, `phrase ${p.id} (meaning)`);
  if (p.quran && !QURAN.ayat[`${p.quran.surah}:${p.quran.ayah}`]) fail(`phrase ${p.id}: ${p.quran.surah}:${p.quran.ayah} is not in quran.json`);
  if (p.quran && p.arabic) fail(`phrase ${p.id}: Quran text must not be stored in the phrase table`);
}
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
  add(g.meaning, `glossary ${g.id} (meaning)`);
  add(g.quote, `glossary ${g.id} (quote)`);
  add(g.arabic, `glossary ${g.id} (Arabic)`);
  if (g.meaning && g.quote && !g.quote.includes(g.meaning)) fail(`glossary ${g.id}: the meaning is not inside its quote`);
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

// ── Ayat and azkar: what each still lacks ────────────────────────────────
// His rule of 2026-12-08: "All azkar should show the Arabic text, the
// transliteration, the translation." Not a failure yet: it is the list of
// what Session 3 has to bring for his review.
const lacking = [];
for (const p of PHRASES) {
  const missing = [];
  if (!p.quran && !p.arabic) missing.push('Arabic');
  if (!p.translit) missing.push('transliteration');
  if (!p.meaning) missing.push('translation');
  if (missing.length) lacking.push([p, missing]);
}

// ── 2. Coverage of the plan's Content section ────────────────────────────
/** Paragraphs that are structure, not content. */
const STRUCTURE = [/^Content$/, /^Day \d+$/, /^Add this:$/, /^Assignment$/, /^Graphics List$/, /^Progression\/Days$/, /^Ayah of the day$/, /^Hadith of the day$/, /^Quran Memorization$/];

/** Paragraphs deliberately not shown as text, by how they begin, with the reason. */
const NOT_SHOWN = [
  ['For the Salah tutorial, we did good work', 'a note to Claude about Ashuddahuma'],
  ['I am still adding/building the content', 'a note to Claude about the plan itself'],
  ['Can we create this function based on location?', 'a build instruction: the prayer-times tool and its settings (a later session); the prayer-times box stands in its place'],
  ['Can we create that Qibla function in the app?', 'a build instruction: the Qibla compass (a later session); the compass box stands in its place'],
  ['Use an app to find the Qibla.', 'his ruling of 2026-12-08: it does not apply, because the Qibla compass will be built in iPray'],
  ['Qibla facing, compass.', 'the list of pictures: shown as the picture box in the Qibla step'],
  ['Each one of the stations above.', 'the list of pictures: each station has its picture box'],
  ['Each of the wudu steps above.', 'the list of pictures: each wudu step has its picture box'],
  ['Two pictures, for the attire', 'the list of pictures: the two attire picture boxes'],
  ['All graphics should be Islamic style.', 'an instruction about the pictures (docs/planning/04-graphics-plan.md)'],
  ['إن الذين آمنوا وعملوا الصالحات', 'Quran text he typed (10:9): never shown from typed text; listed in the Library as not yet placed'],
  ['قل يا عبادي الذين أسرفوا', 'Quran text he typed (39:53): never shown from typed text; listed in the Library as not yet placed'],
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

console.log(`\nStrings of his checked against the plan: ${checked}`);

const label = (p) => p.translit ?? (p.quran ? `${SURAH_NAMES[p.quran.surah] ?? 'Quran'} ${p.quran.surah}:${p.quran.ayah}` : p.arabic ?? p.id);
console.log(`\nAyat and azkar complete (Arabic, transliteration, translation): ${PHRASES.length - lacking.length} of ${PHRASES.length}. Still lacking:`);
for (const [p, missing] of lacking) console.log(`  ${label(p).slice(0, 44).padEnd(46)}${missing.join(' · ')}`);

console.log(`\nWhat each day holds (blocks):`);
console.log(`  ${'day'.padEnd(6)}${'steps'.padEnd(7)}${'his words'.padEnd(11)}${'his notes (hints)'.padEnd(19)}still to come`);
for (const day of DAYS) {
  const c = counts.get(day.day) ?? { kg: 0, hint: 0, gap: 0 };
  console.log(`  ${String(day.day).padEnd(6)}${String(day.steps.length).padEnd(7)}${String(c.kg).padEnd(11)}${String(c.hint).padEnd(19)}${c.gap}`);
}

console.log(`\nParagraphs of the plan's Content section that are deliberately not shown as text: ${notShown.length}`);
for (const [t, why] of notShown) console.log(`  “${t.slice(0, 46)}…” — ${why}`);

if (problems.length) {
  console.error(`\n${problems.length} PROBLEM${problems.length === 1 ? '' : 'S'}:\n`);
  for (const p of problems) console.error(`  ✗ ${p}\n`);
  process.exit(1);
}
console.log(`\n✓ Every line presented as his is in his plan, letter for letter, and every paragraph of the plan's Content section is accounted for.`);
