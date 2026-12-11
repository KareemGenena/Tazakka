/**
 * Writes src/content/quran.json — every ayah the app shows — from the Tanzil
 * Uthmani text. Quran text is never typed and never altered.
 *
 *     npm run quran
 *
 * What it does:
 *  1. Downloads the Tanzil Uthmani text (one line per ayah, `sura|aya|text`)
 *     from the mirror the IQRA `quranic-word-tables-v3` skill verifies
 *     against, and reads the ayat listed in WANTED below.
 *  2. Checks each of them, character by character, against a second
 *     independent source: the Quran.com API (`text_uthmani`), the source
 *     Ashuddahuma uses. The two write a few marks with different code
 *     points; those known differences are listed in `comparable()` and are
 *     the only ones allowed. Any other difference stops the script.
 *  3. Checks the ayat Kareem typed in his plan (p.20) against the text by
 *     their letters alone, which confirms the surah:ayah references.
 *  4. Stores the Tanzil characters exactly as downloaded. The app maps a few
 *     code points for the KFGQPC Uthmanic Hafs font at display time only
 *     (src/lib/mushaf.ts) and never writes the result back.
 *
 * Standard library only.
 */
import { writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { planExists, readPlanParagraphs } from './lib/docx.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const TARGET = join(here, '..', 'src', 'content', 'quran.json');

const TANZIL_URL = 'https://archive.org/download/quran-uthmani_20250625/quran-uthmani-aya.txt';
const QURANCOM = (key) => `https://api.quran.com/api/v4/verses/by_key/${key}?fields=text_uthmani`;

/** The ayat the app shows. Add a reference here, run the script, never type the text. */
const WANTED = [
  { surah: 1, from: 1, to: 7, why: 'Al-Fatihah (Days 2–5)' },
  { surah: 112, from: 1, to: 4, why: 'Al-Ikhlas (Days 10–11)' },
  { surah: 29, from: 69, to: 69, why: 'Ayah of the day, Day 2 (his p.20)' },
  { surah: 87, from: 14, to: 17, why: 'The motto, and the name Tazakka (his decision of 2026-12-08)' },
  { surah: 39, from: 53, to: 53, why: 'Ayah of the day, Day 1 (his p.20; confirmed 2026-12-10)' },
  { surah: 10, from: 9, to: 9, why: 'Ayah of the day, Day 3 (his p.20; chosen 2026-12-10)' },
  // Proposed on 2026-12-10 for his review, shown only in the author view until he chooses.
  { surah: 2, from: 172, to: 172, why: 'Proposed: Ayah of the day, Day 4' },
  { surah: 54, from: 17, to: 17, why: 'Proposed: Ayah of the day, Day 5' },
  { surah: 25, from: 63, to: 63, why: 'Proposed: Ayah of the day, Day 6' },
  { surah: 7, from: 31, to: 31, why: 'Proposed: Ayah of the day, Day 7' },
  { surah: 14, from: 41, to: 41, why: 'Proposed: Ayah of the day, Day 8' },
  { surah: 72, from: 18, to: 18, why: 'Proposed: Ayah of the day, Day 9' },
  { surah: 2, from: 152, to: 152, why: 'Proposed: Ayah of the day, Day 10' },
  { surah: 26, from: 80, to: 80, why: 'Proposed: Ayah of the day, Day 11' },
];

/** References in his plan that are not shown yet; only their identity is checked. */
const CHECK_ONLY = [{ surah: 103, from: 1, to: 3 }];

const get = async (url) => {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0', Accept: '*/*' }, redirect: 'follow' });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res;
};

/**
 * Brings both sources to one spelling so they can be compared. The app never
 * shows this form. Tanzil and Quran.com differ only in:
 *  - the tatweel (U+0640) Tanzil may put under a dagger alif;
 *  - the small high rounded zero / sukun pair (U+06DF, U+0652, U+06E1);
 *  - where a combining mark sits among its neighbours (canonical order);
 *  - the rub-el-hizb sign ۞ (U+06DE) that Quran.com prints where a quarter
 *    of a hizb begins (before 39:53, for one). It marks a division of the
 *    Mushaf, it is not a word of the ayah, and this Tanzil file leaves it out.
 */
const comparable = (s) =>
  s
    .normalize('NFC')
    .replace(/۞/g, '')
    .replace(/ـ/g, '')
    .replace(/[۟ۡ]/g, 'ْ')
    // marks on one letter, put in one fixed order
    .replace(/[ً-ٰٟۖ-ۭ]+/g, (run) => [...run].sort().join(''))
    .replace(/\s+/g, ' ')
    .trim();

/**
 * The consonant letters only: enough to recognise an ayah typed in ordinary
 * spelling without marks. The Mushaf's spelling and ordinary spelling differ
 * mostly in the alifs (ٱلصَّـٰلِحَـٰتِ / الصالحات, ءَامَنُوا۟ / آمنوا), so every alif
 * and bare hamza is dropped on both sides; the two yehs are folded together.
 */
const letters = (s) =>
  s
    .normalize('NFC')
    .replace(/[^ء-ي]/g, '')
    .replace(/[ءآأإاـ]/g, '') // alifs, bare hamza, tatweel
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه');

const main = async () => {
  console.log('Tanzil Uthmani text:', TANZIL_URL);
  const raw = await (await get(TANZIL_URL)).text();
  const tanzil = new Map();
  const notice = [];
  for (const line of raw.split(/\r?\n/)) {
    const m = /^(\d+)\|(\d+)\|(.*)$/.exec(line);
    if (m) tanzil.set(`${Number(m[1])}:${Number(m[2])}`, m[3]);
    else if (line.startsWith('#')) notice.push(line);
  }
  if (tanzil.size !== 6236) throw new Error(`expected 6236 ayat in the Tanzil text, found ${tanzil.size}`);

  // Tanzil prints the basmalah in front of the first ayah of every surah
  // except 1 and 9. It is not part of that ayah; it is taken off, and only
  // when the prefix is exactly the basmalah of 1:1.
  const basmalah = tanzil.get('1:1');
  const ayahText = (key) => {
    const t = tanzil.get(key);
    if (!t) throw new Error(`no such ayah: ${key}`);
    const [s, a] = key.split(':').map(Number);
    if (a === 1 && s !== 1 && s !== 9) {
      if (!t.startsWith(basmalah + ' ')) throw new Error(`${key}: expected the basmalah in front of the first ayah`);
      return t.slice(basmalah.length + 1);
    }
    return t;
  };

  const ayat = {};
  const report = [];
  let qurancomChecked = 0;
  for (const set of [...WANTED, ...CHECK_ONLY]) {
    for (let a = set.from; a <= set.to; a++) {
      const key = `${set.surah}:${a}`;
      const text = ayahText(key);
      // the second source
      try {
        const verse = (await (await get(QURANCOM(key))).json()).verse;
        if (verse.verse_key !== key) throw new Error(`Quran.com answered ${verse.verse_key} for ${key}`);
        if (comparable(verse.text_uthmani) !== comparable(text)) {
          console.error(`\n${key} DIFFERS between the two sources:`);
          console.error('  Tanzil    :', text);
          console.error('  Quran.com :', verse.text_uthmani);
          throw new Error(`${key}: the two sources disagree`);
        }
        qurancomChecked++;
      } catch (e) {
        if (String(e.message).includes('disagree') || String(e.message).includes('answered')) throw e;
        report.push(`  ${key}: could not be checked against Quran.com (${e.message})`);
      }
      if (WANTED.includes(set)) ayat[key] = text;
    }
  }

  // His typed ayat (p.20), by their letters.
  const typedChecks = [];
  if (planExists()) {
    const paragraphs = readPlanParagraphs().map((p) => p.text);
    const start = paragraphs.findIndex((t) => t.trim() === 'Ayah of the day');
    const end = paragraphs.findIndex((t) => t.trim() === 'Hadith of the day');
    const typed = paragraphs.slice(start + 1, end).filter((t) => t.trim());
    const refs = [
      { ref: '10:9', keys: ['10:9'] },
      { ref: '39:53', keys: ['39:53'] },
      { ref: '103:1-3', keys: ['103:1', '103:2', '103:3'] },
      { ref: '29:69', keys: ['29:69'] },
    ];
    for (const line of typed) {
      const mine = letters(line.replace(/Day \d+/g, ''));
      const hit = refs.find((r) => {
        const full = letters(r.keys.map(ayahText).join(' '));
        return full === mine || full.startsWith(mine) || full.includes(mine);
      });
      const whole = hit && letters(hit.keys.map(ayahText).join(' ')) === mine;
      typedChecks.push({ line: line.slice(0, 40), ref: hit ? hit.ref : null, whole: !!whole });
    }
  }

  const out = {
    source:
      'Tanzil Project, Uthmani text (tanzil.net), downloaded by scripts/fetch-quran.mjs. Stored exactly as downloaded. Never edit by hand.',
    url: TANZIL_URL,
    checkedAgainst: qurancomChecked ? 'Quran.com API v4, text_uthmani' : null,
    fetched: new Date().toISOString().slice(0, 10),
    ayat,
  };
  mkdirSync(dirname(TARGET), { recursive: true });
  writeFileSync(TARGET, JSON.stringify(out, null, 2) + '\n', 'utf8');

  console.log(`\nWrote ${Object.keys(ayat).length} ayat to src/content/quran.json`);
  console.log(`Checked against Quran.com: ${qurancomChecked} of ${[...WANTED, ...CHECK_ONLY].reduce((n, s) => n + s.to - s.from + 1, 0)} ayat agree`);
  for (const r of report) console.log(r);
  if (typedChecks.length) {
    console.log('\nThe ayat typed in the plan (p.20), recognised by their letters:');
    for (const c of typedChecks) console.log(`  ${c.ref ?? 'NOT RECOGNISED'}${c.ref ? (c.whole ? ' (the whole ayah)' : ' (part of it)') : ''}  ←  ${c.line}…`);
  } else {
    console.log('\n(The plan .docx was not found, so the typed ayat were not checked.)');
  }
  if (notice.length) console.log(`\nTanzil's notice in the file: ${notice.length} lines (kept at the source).`);
};

main().catch((e) => {
  console.error('\nFAILED:', e.message);
  process.exit(1);
});
