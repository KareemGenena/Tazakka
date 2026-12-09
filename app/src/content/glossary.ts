import type { GlossaryEntry } from './types.ts';

/**
 * The glossary of Arabic-origin words, as Kareem approved it on 2026-12-08
 * (docs/review/02-glossary.md is the same list, set out for reading).
 *
 * The LIST is the first capture in 02-content-map §5, plus the Arabic
 * phrases that stand inside his finished paragraphs (marked `added`).
 * "Subhan Allah" from that capture is not here: his plan writes it in Arabic
 * letters only, so there is no word in the text to tap yet.
 *
 * The MEANINGS are of two kinds:
 *  - a run of words lifted unchanged from a sentence of his plan (`quote`)
 *    that says what the word means;
 *  - where his plan does not say, a short line drafted for him ("You draft.
 *    I review."), which he reviewed and approved, some with his own edits.
 *    These carry `approved`, the day he approved them.
 *
 * `forms` are the spellings found in his text. They are matched as whole
 * words, with the capital letters exactly as listed.
 *
 * `phraseId`: the entry is a whole phrase of the master table (phrases.ts);
 * its Arabic is shown from there, never typed here.
 *
 * The check script verifies every form and quote against his plan, and every
 * meaning against its quote or its approval.
 */
const APPROVED = '2026-12-08';

export const GLOSSARY: GlossaryEntry[] = [
  // ── Welcome and Day 1 (02 §5) ────────────────────────────────────────
  {
    id: 'salah',
    term: 'Salah',
    forms: ['Salah', 'Salat', 'Namaz'],
    meaning: 'the prayer a Muslim prays five times every day',
    approved: APPROVED,
  },
  {
    id: 'allahu-akbar',
    term: 'Allahu akbar',
    forms: ['Allahu akbar', 'Allah-u Akbar'],
    meaning: 'Allah is the greatest',
    quote: 'You begin by saying Allah-u Akbar which means Allah is the greatest.',
    src: 'p.7',
    phraseId: 'takbeer',
    phrase: true,
  },
  {
    id: 'quran',
    term: 'Quran',
    forms: ['Quran'],
    meaning: 'the book of Allah, revealed to the Prophet Muhammad, peace be upon him',
    approved: APPROVED,
  },
  {
    id: 'hadith',
    term: 'Hadith',
    forms: ['Hadith', 'hadith'],
    meaning: 'a report of something the Prophet, peace be upon him, said, did or endorsed',
    approved: APPROVED,
  },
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
    meaning: 'Mosque in English; literally means a place for sujood',
    approved: APPROVED,
    his: true,
    quote: 'Masjid literally means a place for sujood.',
    src: 'p.11',
    note: 'Your edit of 2026-12-08: “Keep what is there but add that is Mosque in English.”',
  },
  { id: 'fajr', term: 'Fajr', forms: ['Fajr'], meaning: 'the dawn prayer', approved: APPROVED },
  { id: 'zuhr', term: 'Zuhr', forms: ['Zuhr'], meaning: 'the midday prayer', approved: APPROVED },
  { id: 'asr', term: 'Asr', forms: ['Asr'], meaning: 'the afternoon prayer', approved: APPROVED },
  { id: 'maghrib', term: 'Maghrib', forms: ['Maghrib'], meaning: 'the sunset prayer', approved: APPROVED },
  { id: 'ishaa', term: 'Ishaa', forms: ['Ishaa'], meaning: 'the night prayer', approved: APPROVED },
  {
    id: 'rakaa',
    term: 'rakaa',
    forms: ['rakaa'],
    meaning: 'one round of the prayer: standing, rukoo and two sujood',
    approved: APPROVED,
  },
  {
    id: 'azan',
    term: 'Azan',
    forms: ['Azan'],
    meaning: 'the call that announces that the time of a prayer has begun',
    approved: APPROVED,
  },
  {
    id: 'iqama',
    term: 'Iqama',
    forms: ['Iqama'],
    meaning: 'the second call, made when the prayer is about to start',
    approved: APPROVED,
  },
  {
    id: 'jamaa',
    term: 'Jama’a',
    forms: ['Jama’a', 'jama’a'],
    meaning: 'congregation',
    quote: 'praying in congregation (jama’a)',
    src: 'p.18',
  },
  {
    id: 'qibla',
    term: 'Qibla',
    forms: ['Qibla'],
    meaning: 'the direction of the Kaaba in Makkah, which we face in Salah',
    approved: APPROVED,
  },
  {
    id: 'takbeerat-ul-ihram',
    term: 'Takbeerat-ul-Ihram',
    forms: ['Takbeerat-ul-Ihram'],
    meaning: 'the first Allahu akbar, which begins the prayer',
    approved: APPROVED,
    note: 'Your rulings of 2026-12-08: “Takbeerat-”, and the article written with a hyphen (“Keep the two terms”). Your plan had “Takbeerat-ul Ihram” (p.9) and “Takbirat-ul Ihram” (p.12).',
  },
  { id: 'rukoo', term: 'Rukoo', forms: ['Rukoo', 'rukoo'], meaning: 'bowing in the prayer', approved: APPROVED },
  {
    id: 'sujood',
    term: 'Sujood',
    forms: ['Sujood', 'sujood', 'sajda'],
    meaning: 'placing the forehead on the ground in the prayer; one of them is a sajda',
    approved: APPROVED,
  },
  {
    id: 'tashahhud',
    term: 'tashahhud',
    forms: ['tashahhud'],
    meaning: 'the words said in the sitting after the second rakaa, and in the last sitting',
    approved: APPROVED,
  },
  {
    id: 'tasleem',
    term: 'Tasleem',
    forms: ['Tasleem', 'tasleem'],
    meaning: 'the greeting of peace that ends the prayer',
    approved: APPROVED,
  },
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
    meaning: 'using clean earth in place of water when water cannot be used',
    approved: APPROVED,
    quote:
      "If you can't find water, or the water you have is only enough to drink, you can use sand/dirt instead. This is called tayammum.",
    src: 'p.11',
  },
  {
    id: 'hijab',
    term: 'hijab',
    forms: ['hijab'],
    meaning: 'the head cover/veil',
    quote: 'For women wearing the hijab, the head cover/veil',
    src: 'p.11',
  },
  {
    id: 'shahada',
    term: 'shahada',
    forms: ['shahada'],
    meaning: 'the testimony of faith, by which a person enters Islam',
    approved: APPROVED,
  },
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
    term: 'Al-hamdulellah',
    forms: ['Al-hamdulellah'],
    meaning: 'praise belongs to Allah',
    quote: 'Now say الحمد لله 33 times. It means praise belongs to Allah.',
    src: 'p.17',
    phraseId: 'hamd',
    phrase: true,
    note: 'Your ruling of 2026-12-08: “Write with a hyphen and make it a general rule for ال التعريف.”',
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
  {
    id: 'fatihah',
    term: 'Fatihah',
    forms: ['Al-Fatihah', 'Fatihah', 'Fatiha'],
    meaning: 'The Opening: the first surah of the Quran',
    approved: APPROVED,
  },
  {
    id: 'ayah',
    term: 'ayah',
    forms: ['ayah', 'ayat'],
    meaning: 'a verse of the Quran; the plural is ayat',
    approved: APPROVED,
  },
  { id: 'zikr', term: 'zikr', forms: ['zikr'], meaning: 'remembering Allah with words of praise', approved: APPROVED },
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
    meaning: 'I ask Allah for forgiveness',
    approved: APPROVED,
    phraseId: 'istighfar',
    phrase: true,
  },
  {
    id: 'basmalah',
    term: 'Bismillah-ir-Rahman-ir-Raheem',
    forms: ['Bismillah-ir-Rahman-ir-Raheem'],
    meaning: 'In the name of Allah, the All-Merciful, the Bestower of mercy',
    approved: APPROVED,
    phraseId: 'fatihah-1',
    phrase: true,
    added: true,
    note: 'Your plan had these words on Day 11, before wudu. By your ruling of 2026-12-08 the short form is said there, so this entry now stands for ayah 1 of Al-Fatihah (Day 2). Its meaning follows your rule for الرحمن الرحيم.',
  },

  // ── Day 3 ────────────────────────────────────────────────────────────
  { id: 'imam', term: 'imam', forms: ['imam'], meaning: 'the one who leads the prayer', approved: APPROVED },
  {
    id: 'tahara',
    term: 'tahara',
    forms: ['tahara'],
    meaning: 'the state of being purified for the prayer',
    approved: APPROVED,
  },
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
    meaning:
      'the bridge which crosses to Heaven on the day of Judgment. The word Sirat in the Arabic language means path.',
    approved: APPROVED,
    his: true,
    quote:
      'Allah makes your feet steady on the [Sirat], the bridge which crosses to Heaven on the day of Judgment.',
    src: 'p.14',
    note: 'Your edit of 2026-12-08: “Keep what’s there but add: The word Sirat in the Arabic language means path.”',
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
    meaning: 'nation',
    quote: 'the Muslim nation (Ummah in Arabic)',
    src: 'p.15',
    note: 'Your edit of 2026-12-08: “Only say: nation. Not Muslim Nation.”',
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
  { id: 'ameen', term: 'Ameen', forms: ['Ameen'], meaning: 'O Allah, answer', approved: APPROVED },
  {
    id: 'murattal',
    term: 'Murattal',
    forms: ['Murattal'],
    meaning: 'a recitation of the Quran',
    approved: APPROVED,
    note: 'Your edit of 2026-12-08: “Drop the calm measured pace.”',
  },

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
    phraseId: 'bismillah',
    phrase: true,
  },
  { id: 'in-shaa-allah', term: 'in shaa Allah', forms: ['in shaa Allah'], meaning: 'if Allah wills', approved: APPROVED },

  // ── Day 9 ────────────────────────────────────────────────────────────
  {
    id: 'azkar',
    term: 'azkar',
    forms: ['azkar'],
    meaning: 'the plural of zikr: words of remembrance',
    approved: APPROVED,
  },
  {
    id: 'yawm-ul-qiyama',
    term: 'Yawm-ul-Qiyama',
    forms: ['Yawm-ul-Qiyama'],
    meaning: 'the day of judgment',
    quote: 'on the day of judgment (Yawm-ul-Qiyama)',
    src: 'p.18',
    note: 'The article is written with a hyphen, by your general rule of 2026-12-08 (“Keep the two terms”). Your plan had “Yawm-ul Qiyama”.',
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
    phraseId: 'yarhamukum',
    phrase: true,
    added: true,
  },
  {
    id: 'yahdeekum-ullah',
    term: 'yahdeekum-ullah wa yuslih-u balakum',
    forms: ['yahdeekum-ullah wa yuslih-u balakum'],
    meaning: 'may Allah guide you and fix your affairs',
    quote:
      'They then should respond yahdeekum-ullah wa yuslih-u balakum. This means may Allah guide you and fix your affairs.',
    src: 'p.19',
    phraseId: 'yahdeekum',
    phrase: true,
    added: true,
    note: 'Your ruling of 2026-12-08: “You can change balakom to balakum.”',
  },

  // ── Day 11 ───────────────────────────────────────────────────────────
  {
    id: 'tawbah',
    term: 'tawbah',
    forms: ['tawbah'],
    meaning: 'repentance: turning back to Allah after a sin',
    approved: APPROVED,
  },
  {
    id: 'shahada-words',
    term: 'Ash-hadu alla ilaha illa-Allah, wa anna Muhammadan abd-ullah-i wa rasooluh',
    forms: ['Ash-hadu alla ilaha illa-Allah, wa anna Muhammadan abd-ullah-i wa rasooluh'],
    meaning: 'I bear witness that there is no god but Allah, and that Muhammad is the servant of Allah and His Messenger',
    approved: APPROVED,
    phraseId: 'shahada-wudu',
    phrase: true,
    added: true,
    note: 'The words after wudu, in the wording you chose on 2026-12-08 (the shorter one of Sahih Muslim 234). Your plan had “Ash-hadu alla ilaha illa-Allah, w ashadu anna Muhammad-ar-rasool-ullah”.',
  },
];
