import type { Phrase } from './types.ts';

/**
 * The master table of ayat and azkar — first load, from Kareem's plan only.
 *
 * Every piece here is his, copied as he wrote it:
 *  - `translit` is his spelling, including where the plan spells the same
 *    sound in two ways (Session 3 lists those for him to settle);
 *  - `arabic` is the Arabic he typed, which has no diacritics yet;
 *  - `meaning` is given only where his text gives one.
 * Where the plan has no Arabic, no transliteration or no meaning for a
 * phrase, the field is absent and the app shows a labelled "to come" box.
 * Quran text is never stored here: it comes from quran.json (Tanzil).
 *
 * The full table for his review (verified Arabic with diacritics, one
 * transliteration style, meanings, segments) is a Session 3 deliverable.
 */
/** The two surahs taught so far, by number, in his spelling. */
export const SURAH_NAMES: Record<number, string> = { 1: 'Al-Fatihah', 112: 'Al-Ikhlas' };

export const PHRASES: Phrase[] = [
  // ── Day 1 ────────────────────────────────────────────────────────────
  {
    id: 'takbeer',
    arabic: 'الله أكبر',
    translit: 'Allahu akbar',
    meaning: 'Allah is the greatest',
    src: 'p.12 (the words) · p.18 (the Arabic and the meaning)',
  },
  {
    id: 'hamd',
    arabic: 'الحمد لله',
    translit: 'Al hamdulellah',
    meaning: 'praise belongs to Allah',
    src: 'p.12 (the words) · p.17 (the Arabic and the meaning)',
    note: 'The plan also spells it “Al-hamdulellah” (p.19).',
  },
  { id: 'tasleem', translit: 'Assalamu alikom w rahmatullah', src: 'p.12' },

  // ── Day 2 ────────────────────────────────────────────────────────────
  { id: 'fatihah-1', quran: { surah: 1, ayah: 1 }, translit: 'Bismillah-i-rahman-i-raheem', src: 'p.13' },
  { id: 'fatihah-2', quran: { surah: 1, ayah: 2 }, translit: 'Al hamdulellahi rab-il aalamin', src: 'p.13' },
  { id: 'rukoo', translit: 'Subhan-a-rabi-al-azeem', src: 'p.13' },
  { id: 'istighfar', arabic: 'أستغفر الله', translit: 'Astaghfirullah', src: 'p.13 (the word) · p.16 (the Arabic)' },

  // ── Day 3 ────────────────────────────────────────────────────────────
  { id: 'fatihah-3', quran: { surah: 1, ayah: 3 }, translit: 'Ar-rahman-i-raheem', src: 'p.14' },
  {
    id: 'fatihah-4',
    quran: { surah: 1, ayah: 4 },
    translit: 'Malik-i yawm-i-deen',
    src: 'p.14',
    note: 'Typo fixed with his approval: the plan has “Mailk-i”.',
  },
  { id: 'rising-1', translit: 'Sami-a Allah-u liman hamidah', src: 'p.14' },
  { id: 'rising-2', translit: 'Rabana wa laka-l hamd', src: 'p.14' },
  {
    id: 'sujood',
    translit: 'Subhan-rabi-al-aala',
    src: 'p.14',
    note: 'The matching phrase on p.13 is spelled “Subhan-a-rabi-al-azeem”, with “-a-”.',
  },

  // ── Day 4 ────────────────────────────────────────────────────────────
  { id: 'fatihah-5', quran: { surah: 1, ayah: 5 }, translit: 'Iyyaka na’budu wa-iayaka nasta’een', src: 'p.15' },
  { id: 'fatihah-6', quran: { surah: 1, ayah: 6 }, translit: 'Ihdina-s-sirat-al-mustaqeem', src: 'p.15' },
  { id: 'tashahhud-1-1', arabic: 'التحيات لله والصلوات والطيبات', src: 'p.15' },

  // ── Day 5 ────────────────────────────────────────────────────────────
  { id: 'fatihah-7', quran: { surah: 1, ayah: 7 }, src: 'p.16' },
  { id: 'ameen', translit: 'Ameen', src: 'p.16' },
  { id: 'tasbeeh', arabic: 'سبحان الله', src: 'p.16' },

  // ── Day 6 ────────────────────────────────────────────────────────────
  { id: 'tashahhud-1-2', arabic: 'السلام عليك أيها النبي ورحمة الله وبركاته', src: 'p.16' },
  { id: 'tashahhud-1-3', arabic: 'السلام علينا وعلى عباد الله الصالحين', src: 'p.16' },
  { id: 'tashahhud-1-4', arabic: 'أشهد ألا إله إلا الله وأشهد أن محمدا عبده ورسوله', src: 'p.16' },

  // ── Day 7 ────────────────────────────────────────────────────────────
  { id: 'tashahhud-2-1', arabic: 'اللهم صل على محمد وعلى آل محمد كما صليت على آل إبراهيم', src: 'p.17' },
  { id: 'bismillah', arabic: 'بسم الله', translit: 'bismillah', meaning: 'In the name of Allah', src: 'p.17' },

  // ── Day 8 ────────────────────────────────────────────────────────────
  { id: 'tashahhud-2-2', arabic: 'اللهم بارك على محمد وعلى آل محمد كما باركت على آل إبراهيم', src: 'p.18' },
  { id: 'tashahhud-2-3', arabic: 'إنك حميد مجيد', src: 'p.18' },

  // ── Day 9 ────────────────────────────────────────────────────────────
  {
    id: 'tahleel',
    arabic: 'لا إله إلا الله وحده لا شريك له له الملك وله الحمد وهو على كل شيء قدير',
    src: 'p.18',
  },

  // ── Day 10 ───────────────────────────────────────────────────────────
  { id: 'ikhlas-1', quran: { surah: 112, ayah: 1 }, src: 'p.19' },
  { id: 'ikhlas-2', quran: { surah: 112, ayah: 2 }, src: 'p.19' },
  { id: 'yarhamukum', translit: 'yarhamukum-ullah', meaning: 'may Allah have mercy on you', src: 'p.19' },
  {
    id: 'yahdeekum',
    translit: 'yahdeekum-ullah wa yuslih-u balakom',
    meaning: 'may Allah guide you and fix your affairs',
    src: 'p.19',
  },

  // ── Day 11 ───────────────────────────────────────────────────────────
  { id: 'ikhlas-3', quran: { surah: 112, ayah: 3 }, src: 'p.19' },
  { id: 'ikhlas-4', quran: { surah: 112, ayah: 4 }, src: 'p.19' },
  { id: 'basmalah-wudu', translit: 'bismillah-ir-Rahman-ir-Raheem', src: 'p.19' },
  {
    id: 'shahada-wudu',
    translit: 'Ash-hadu alla ilaha illa-Allah, w ashadu anna Muhammad-ar-rasool-ullah',
    src: 'p.19',
    note: 'Decided on 2026-12-07: the words after wudu become the wording of Sahih Muslim (he picks one of its two wordings in Session 3). Until then his original words stay.',
  },
];
