import type { GlossaryEntry } from './types.ts';

/**
 * The glossary of Arabic-origin words — first load.
 *
 * The LIST is the first capture in 02-content-map §5, plus the Arabic
 * phrases that stand inside his finished paragraphs (marked `added`).
 * "Subhan Allah" from that capture is not here: his plan writes it in Arabic
 * letters only, so there is no word in the text to tap yet.
 *
 * The MEANINGS are his, and only his: a `meaning` is a run of words lifted
 * unchanged from a sentence of his plan (`quote`) that says what the word
 * means. Where his plan does not say, there is no meaning and the app shows
 * "meaning to come". He confirms each one — a sentence written for a lesson
 * is not necessarily the line he wants in a glossary.
 *
 * `forms` are the spellings found in his text. They are matched as whole
 * words, with the capital letters exactly as listed.
 *
 * The check script verifies every form, meaning and quote against his plan.
 */
export const GLOSSARY: GlossaryEntry[] = [
  // ── Welcome and Day 1 (02 §5) ────────────────────────────────────────
  {
    id: 'salah',
    term: 'Salah',
    forms: ['Salah', 'Salat', 'Namaz'],
    note: 'The plan never says outright what “Salah” means. The nearest line (p.7): “Namaz is used in several Muslim countries to refer to the Islamic prayer.”',
  },
  {
    id: 'allahu-akbar',
    term: 'Allahu akbar',
    forms: ['Allahu akbar', 'Allah-u Akbar'],
    meaning: 'Allah is the greatest',
    quote: 'You begin by saying Allah-u Akbar which means Allah is the greatest.',
    src: 'p.7',
    arabic: 'الله أكبر',
    phrase: true,
  },
  { id: 'quran', term: 'Quran', forms: ['Quran'] },
  { id: 'hadith', term: 'Hadith', forms: ['Hadith', 'hadith'] },
  {
    id: 'qiyam',
    term: 'Qiyam',
    forms: ['Qiyam'],
    meaning: 'voluntary Salah at night',
    quote: 'those who used to pray voluntary Salah at night (Qiyam)',
    src: 'p.7',
  },
  {
    id: 'masjid',
    term: 'Masjid',
    forms: ['Masjid'],
    meaning: 'literally means a place for sujood',
    quote: 'Masjid literally means a place for sujood.',
    src: 'p.11',
  },
  { id: 'fajr', term: 'Fajr', forms: ['Fajr'] },
  { id: 'zuhr', term: 'Zuhr', forms: ['Zuhr'] },
  { id: 'asr', term: 'Asr', forms: ['Asr'] },
  { id: 'maghrib', term: 'Maghrib', forms: ['Maghrib'] },
  { id: 'ishaa', term: 'Ishaa', forms: ['Ishaa'] },
  { id: 'rakaa', term: 'rakaa', forms: ['rakaa'] },
  { id: 'azan', term: 'Azan', forms: ['Azan'] },
  { id: 'iqama', term: 'Iqama', forms: ['Iqama'] },
  {
    id: 'jamaa',
    term: 'Jama’a',
    forms: ['Jama’a', 'jama’a'],
    meaning: 'congregation',
    quote: 'praying in congregation (jama’a)',
    src: 'p.18',
  },
  { id: 'qibla', term: 'Qibla', forms: ['Qibla'] },
  { id: 'takbeerat-ul-ihram', term: 'Takbeerat-ul Ihram', forms: ['Takbeerat-ul Ihram', 'Takbirat-ul Ihram'] },
  { id: 'rukoo', term: 'Rukoo', forms: ['Rukoo', 'rukoo'] },
  { id: 'sujood', term: 'Sujood', forms: ['Sujood', 'sujood', 'sajda'] },
  { id: 'tashahhud', term: 'tashahhud', forms: ['tashahhud'] },
  { id: 'tasleem', term: 'Tasleem', forms: ['Tasleem', 'tasleem'] },
  {
    id: 'wudu',
    term: 'Wudu',
    forms: ['Wudu', 'wudu'],
    meaning: 'washing certain parts of your body in preparation for Salah',
    quote:
      'Wudu means washing in the Arabic language. In Islamic context, it means washing certain parts of your body in preparation for Salah.',
    src: 'p.10',
  },
  {
    id: 'tayammum',
    term: 'tayammum',
    forms: ['tayammum'],
    quote:
      "If you can't find water, or the water you have is only enough to drink, you can use sand/dirt instead. This is called tayammum.",
    src: 'p.11',
    note: 'His sentences explain it, but there is no short meaning to lift out of them.',
  },
  {
    id: 'hijab',
    term: 'hijab',
    forms: ['hijab'],
    meaning: 'the head cover/veil',
    quote: 'For women wearing the hijab, the head cover/veil',
    src: 'p.11',
  },
  { id: 'shahada', term: 'shahada', forms: ['shahada'] },
  {
    id: 'ghusl',
    term: 'Ghusl',
    forms: ['Ghusl', 'ghusl'],
    meaning: 'a shower with the intention of purification',
    quote:
      'take a shower with the intention of purification after having said the shahada. This is called “Ghusl”.',
    src: 'p.12',
  },
  {
    id: 'al-hamdulellah',
    term: 'Al hamdulellah',
    forms: ['Al hamdulellah', 'Al-hamdulellah'],
    meaning: 'praise belongs to Allah',
    quote: 'Now say الحمد لله 33 times. It means praise belongs to Allah.',
    src: 'p.17',
    arabic: 'الحمد لله',
    phrase: true,
  },

  // ── Day 2 ────────────────────────────────────────────────────────────
  {
    id: 'surah',
    term: 'Surah',
    forms: ['Surah', 'surah'],
    meaning: 'chapter',
    quote: 'a surah (chapter) of the Quran',
    src: 'p.19',
  },
  { id: 'fatihah', term: 'Fatihah', forms: ['Al-Fatihah', 'Al Fatihah', 'Fatihah', 'Fatiha'] },
  {
    id: 'ayah',
    term: 'ayah',
    forms: ['ayah', 'ayat'],
    note: 'His note on p.13 asks for this to be explained (“Explain meaning of “ayah”. Explain that ayat is the plural of ayah.”).',
  },
  { id: 'zikr', term: 'zikr', forms: ['zikr'] },
  {
    id: 'sunnah',
    term: 'Sunnah',
    forms: ['Sunnah', 'sunnah'],
    meaning: 'something the prophet did, said or endorsed',
    quote:
      'Sunnah means way in the Arabic language. In Islamic context, it is something the prophet did, said or endorsed.',
    src: 'p.17',
  },
  {
    id: 'astaghfirullah',
    term: 'Astaghfirullah',
    forms: ['Astaghfirullah'],
    arabic: 'أستغفر الله',
    phrase: true,
  },

  // ── Day 3 ────────────────────────────────────────────────────────────
  { id: 'imam', term: 'imam', forms: ['imam'] },
  { id: 'tahara', term: 'tahara', forms: ['tahara'] },
  {
    id: 'dunya',
    term: 'dunya',
    forms: ['dunya'],
    meaning: 'worldly life',
    quote: 'In this dunya (worldly life), when you spend in charity, Allah spends on you.',
    src: 'p.14',
  },
  {
    id: 'sirat',
    term: 'Sirat',
    forms: ['Sirat'],
    meaning: 'the bridge which crosses to Heaven on the day of Judgment',
    quote:
      'Allah makes your feet steady on the [Sirat], the bridge which crosses to Heaven on the day of Judgment.',
    src: 'p.14',
  },

  // ── Day 4 ────────────────────────────────────────────────────────────
  {
    id: 'halal',
    term: 'Halal',
    forms: ['Halal'],
    meaning: 'permissible by Allah',
    quote: 'Halal means permissible by Allah.',
    src: 'p.15',
  },
  {
    id: 'haram',
    term: 'Haram',
    forms: ['Haram'],
    meaning: 'forbidden by Allah',
    quote: 'It is the opposite of Haram (forbidden by Allah).',
    src: 'p.15',
  },
  {
    id: 'niyyah',
    term: 'Niyyah',
    forms: ['Niyyah'],
    meaning: 'intention',
    quote: 'Your intention (Niyyah in Arabic)',
    src: 'p.15',
  },
  {
    id: 'ummah',
    term: 'Ummah',
    forms: ['Ummah'],
    meaning: 'the Muslim nation',
    quote: 'the Muslim nation (Ummah in Arabic)',
    src: 'p.15',
  },
  {
    id: 'ikhlas',
    term: 'ikhlas',
    forms: ['ikhlas'],
    meaning: 'sincerity',
    quote: 'Allah only accepts what is sincere for his sake. This sincerity is called [ikhlas].',
    src: 'p.15',
  },

  // ── Day 5 ────────────────────────────────────────────────────────────
  { id: 'ameen', term: 'Ameen', forms: ['Ameen'] },
  { id: 'murattal', term: 'Murattal', forms: ['Murattal'] },

  // ── Day 6 ────────────────────────────────────────────────────────────
  {
    id: 'duaa',
    term: 'Duaa',
    forms: ['Duaa', 'duaa'],
    meaning: 'supplication to Allah',
    quote:
      'Duaa is the Arabic word for supplication to Allah. The word originally means to call upon in the Arabic language. In Islamic context, it means to call upon Allah asking for something.',
    src: 'p.16',
  },

  // ── Day 7 ────────────────────────────────────────────────────────────
  {
    id: 'bismillah',
    term: 'bismillah',
    forms: ['bismillah'],
    meaning: 'In the name of Allah',
    quote: 'Saying bismillah بسم الله before you eat is another Sunnah. It means “In the name of Allah”.',
    src: 'p.17',
    arabic: 'بسم الله',
    phrase: true,
  },
  { id: 'in-shaa-allah', term: 'in shaa Allah', forms: ['in shaa Allah'] },

  // ── Day 9 ────────────────────────────────────────────────────────────
  { id: 'azkar', term: 'azkar', forms: ['azkar'] },
  {
    id: 'yawm-ul-qiyama',
    term: 'Yawm-ul Qiyama',
    forms: ['Yawm-ul Qiyama'],
    meaning: 'the day of judgment',
    quote: 'on the day of judgment (Yawm-ul Qiyama)',
    src: 'p.18',
  },

  // ── Day 10 ───────────────────────────────────────────────────────────
  {
    id: 'al-ikhlas',
    term: 'Al-Ikhlas',
    forms: ['Al-Ikhlas'],
    meaning: 'The Sincerity',
    quote:
      'Al-Ikhlas means The Sincerity. It refers to worshipping Allah alone and not associating any partners with him.',
    src: 'p.19',
  },
  {
    id: 'yarhamukum-ullah',
    term: 'yarhamukum-ullah',
    forms: ['yarhamukum-ullah'],
    meaning: 'may Allah have mercy on you',
    quote: 'you say yarhamukum-ullah. This means may Allah have mercy on you.',
    src: 'p.19',
    phrase: true,
    added: true,
  },
  {
    id: 'yahdeekum-ullah',
    term: 'yahdeekum-ullah wa yuslih-u balakom',
    forms: ['yahdeekum-ullah wa yuslih-u balakom'],
    meaning: 'may Allah guide you and fix your affairs',
    quote:
      'They then should respond yahdeekum-ullah wa yuslih-u balakom. This means may Allah guide you and fix your affairs.',
    src: 'p.19',
    phrase: true,
    added: true,
  },

  // ── Day 11 ───────────────────────────────────────────────────────────
  { id: 'tawbah', term: 'tawbah', forms: ['tawbah'] },
  {
    id: 'basmalah',
    term: 'bismillah-ir-Rahman-ir-Raheem',
    forms: ['bismillah-ir-Rahman-ir-Raheem'],
    phrase: true,
    added: true,
  },
  {
    id: 'shahada-words',
    term: 'Ash-hadu alla ilaha illa-Allah, w ashadu anna Muhammad-ar-rasool-ullah',
    forms: ['Ash-hadu alla ilaha illa-Allah, w ashadu anna Muhammad-ar-rasool-ullah'],
    phrase: true,
    added: true,
    note: 'Decided on 2026-12-07: the words after wudu become the wording of Sahih Muslim. Until he picks one of its two wordings, his original words stay.',
  },
];
