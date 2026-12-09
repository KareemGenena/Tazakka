import type { Phrase } from './types.ts';

/**
 * The master table of ayat and azkar, as Kareem approved it on 2026-12-08
 * (docs/review/01-ayat-and-azkar.md is the same table, set out for reading).
 *
 * His rule: "All azkar should show the Arabic text, the transliteration, the
 * translation." Every line has the three.
 *
 *  - The ARABIC is never in this file. An ayah comes from quran.json (the
 *    Tanzil text); a zikr comes from azkar.json, cut by script from its hadith
 *    as printed at sunnah.com ("Ok to use sunnah.com as a source").
 *  - `translit` is in his one style, with the spellings he settled on
 *    2026-12-08 (typoFixes.ts lists each change to his plan's spelling).
 *  - `meaning` is his where his plan gives one, or where he worded it in his
 *    review; otherwise it is Claude's draft, which he reviewed and approved.
 *    His rule for every line: الرحمن الرحيم is "the All-Merciful, the Bestower
 *    of mercy" (the wording of the Bridges translation).
 *  - `plan` is what his plan itself holds for the line, checked against it
 *    letter for letter.
 *
 * For the ayat he chose this reviewed wording over a published translation
 * (2026-12-08): "Use the reviewed wording not Clear Quran. This app will only
 * have a few Surahs of the Quran so it should be ok for me to review your
 * translations." So every translation of an ayah is drafted for him and
 * shown to him before the app shows it.
 */
/** The surahs taught so far, by number, in his spelling. */
export const SURAH_NAMES: Record<number, string> = { 1: 'Al-Fatihah', 112: 'Al-Ikhlas' };

/** الرحمن الرحيم, everywhere in the app (his rule of 2026-12-08). */
const MERCY = 'the All-Merciful, the Bestower of mercy';

export const PHRASES: Phrase[] = [
  // ── Day 1 ────────────────────────────────────────────────────────────
  {
    id: 'takbeer',
    translit: 'Allahu akbar',
    meaning: 'Allah is the greatest',
    plan: { arabic: 'الله أكبر', translit: 'Allahu akbar', meaning: 'Allah is the greatest' },
    src: 'p.12 (the words) · p.18 (the Arabic and the meaning)',
  },
  {
    id: 'hamd',
    translit: 'Al-hamdulellah',
    meaning: 'praise belongs to Allah',
    plan: { arabic: 'الحمد لله', translit: 'Al-hamdulellah', meaning: 'praise belongs to Allah' },
    src: 'p.12 (the words) · p.17 (the Arabic and the meaning)',
    note: 'Your ruling of 2026-12-08: “Write with a hyphen and make it a general rule for ال التعريف.” Your p.12 had “Al hamdulellah”; your p.19 had the hyphen.',
  },
  {
    id: 'tasleem',
    translit: 'As-salamu alikom wa rahmatullah',
    meaning: 'Peace be upon you, and the mercy of Allah.',
    plan: { translit: 'As-salamu alikom wa rahmatullah' },
    src: 'p.12',
    note: 'Your rulings of 2026-12-08: “wa” for “and” (your plan had “w”); the article with a hyphen, “As-salamu” (your plan had “Assalamu”; “Revert to As-salamu alikom per the rule”); “alikom” stays, as “the odd one out”.',
  },

  // ── Day 2 ────────────────────────────────────────────────────────────
  {
    id: 'fatihah-1',
    quran: { surah: 1, ayah: 1 },
    translit: 'Bismillah-ir-Rahman-ir-Raheem',
    meaning: `In the name of Allah, ${MERCY}.`,
    plan: { translit: 'Bismillah-ir-Rahman-ir-Raheem' },
    src: 'p.13',
    note: 'Your ruling of 2026-12-08: the Day 11 form of the basmalah. Your p.13 had “Bismillah-i-rahman-i-raheem”.',
  },
  {
    id: 'fatihah-2',
    quran: { surah: 1, ayah: 2 },
    translit: 'Al-hamdulellahi rabb-il-aalamin',
    meaning: 'All praise belongs to Allah, Lord of the worlds.',
    plan: { translit: 'Al-hamdulellahi rabb-il-aalamin' },
    src: 'p.13',
    note: 'Your rulings of 2026-12-08: doubled letters for a shadda, and the article written with a hyphen. Your p.13 had “Al hamdulellahi rab-il aalamin”.',
  },
  {
    id: 'rukoo',
    translit: 'Subhan-a-rabbi-al-azeem',
    meaning: 'Glory be to my Lord, the Most Great.',
    plan: { translit: 'Subhan-a-rabbi-al-azeem' },
    src: 'p.13',
    note: 'Your ruling of 2026-12-08: doubled letters for a shadda. Your p.13 had “rabi”.',
  },
  {
    id: 'istighfar',
    translit: 'Astaghfirullah',
    meaning: 'I ask Allah for forgiveness.',
    plan: { arabic: 'أستغفر الله', translit: 'Astaghfirullah' },
    src: 'p.13 (the word) · p.16 (the Arabic)',
  },

  // ── Day 3 ────────────────────────────────────────────────────────────
  {
    id: 'fatihah-3',
    quran: { surah: 1, ayah: 3 },
    translit: 'Ar-Rahman-ir-Raheem',
    meaning: 'The All-Merciful, the Bestower of mercy.',
    plan: { translit: 'Ar-Rahman-ir-Raheem' },
    src: 'p.14',
    note: 'Written like the basmalah in its Day 11 form, which you chose on 2026-12-08. Your p.14 had “Ar-rahman-i-raheem”.',
  },
  {
    id: 'fatihah-4',
    quran: { surah: 1, ayah: 4 },
    translit: 'Malik-i yawm-id-deen',
    meaning: 'Master of the Day of Judgment.',
    plan: { translit: 'Malik-i yawm-id-deen' },
    src: 'p.14',
    note: 'Your p.14 had “Mailk-i yawm-i-deen”: the typo fixed with your approval, and the d doubled for its shadda, by your ruling of 2026-12-08. You then said: “Keep the two words.”',
  },
  {
    id: 'rising-1',
    translit: 'Sami-a Allah-u liman hamidah',
    meaning: 'Allah hears the one who praises Him.',
    plan: { translit: 'Sami-a Allah-u liman hamidah' },
    src: 'p.14',
  },
  {
    id: 'rising-2',
    translit: 'Rabbana wa laka-l-hamd',
    meaning: 'Our Lord, and to You belongs all praise.',
    plan: { translit: 'Rabbana wa laka-l-hamd' },
    src: 'p.14',
    note: 'Your rulings of 2026-12-08: “rabbana”, and the article written with a hyphen. Your p.14 had “Rabana wa laka-l hamd”.',
  },
  {
    id: 'sujood',
    translit: 'Subhan-a-rabbi-al-aala',
    meaning: 'Glory be to my Lord, the Most High.',
    plan: { translit: 'Subhan-a-rabbi-al-aala' },
    src: 'p.14',
    note: 'Your ruling of 2026-12-08: “Matching the zikr of rukoo.” Your p.14 had “Subhan-rabi-al-aala”.',
  },

  // ── Day 4 ────────────────────────────────────────────────────────────
  {
    id: 'fatihah-5',
    quran: { surah: 1, ayah: 5 },
    translit: 'Iyyaka na’budu wa-iyyaka nasta’een',
    meaning: 'You alone we worship, and You alone we ask for help.',
    plan: { translit: 'Iyyaka na’budu wa-iyyaka nasta’een' },
    src: 'p.15',
    note: 'Your p.15 had “wa-iayaka”: written like the “Iyyaka” that opens the ayah, by your ruling of 2026-12-08 on doubled letters. You then said: “Keep the two words.”',
  },
  {
    id: 'fatihah-6',
    quran: { surah: 1, ayah: 6 },
    translit: 'Ihdina-s-sirat-al-mustaqeem',
    meaning: 'Guide us to the straight path.',
    plan: { translit: 'Ihdina-s-sirat-al-mustaqeem' },
    src: 'p.15',
  },
  {
    id: 'tashahhud-1-1',
    translit: 'At-tahiyyat-u lellah, wa-s-salawat-u wa-t-tayyibat',
    meaning: 'All greetings of honor are for Allah, and all prayers and all good words.',
    plan: { arabic: 'التحيات لله والصلوات والطيبات' },
    src: 'p.15',
  },

  // ── Day 5 ────────────────────────────────────────────────────────────
  {
    id: 'fatihah-7',
    quran: { surah: 1, ayah: 7 },
    translit: 'Sirat-al-lazeena an’amta alayhim, ghayr-il-maghdoob-i alayhim wa la-d-daalleen',
    meaning: 'The path of those You have blessed; not of those who earned anger, nor of those who went astray.',
    src: 'p.16',
  },
  {
    id: 'ameen',
    translit: 'Ameen',
    meaning: 'O Allah, answer.',
    plan: { translit: 'Ameen' },
    src: 'p.16',
    // His instruction of 2026-12-08: "Show it after Fatiha, not as an ayah.
    // Mention it is Sunnah to say Ameen after the Surah ends. Make it clear
    // it's not an ayah when you design this."
    label: 'after the Surah · not an ayah',
    remark: 'Saying Ameen after the Surah ends is a Sunnah (practice of the prophet) but Ameen is not an ayah of the Surah.',
    note: 'The sentence under it is your note of p.16 without its first two words (“Explain that”).',
  },
  {
    id: 'tasbeeh',
    translit: 'Subhan-Allah',
    meaning: 'Glory be to Allah.',
    plan: { arabic: 'سبحان الله' },
    src: 'p.16',
  },

  // ── Day 6 ────────────────────────────────────────────────────────────
  {
    id: 'tashahhud-1-2',
    translit: 'As-salamu alayka ayyuha-n-nabiyy-u wa rahmatullah-i wa barakatuh',
    meaning: 'Peace be upon you, O Prophet, and the mercy of Allah and His blessings.',
    plan: { arabic: 'السلام عليك أيها النبي ورحمة الله وبركاته' },
    src: 'p.16',
  },
  {
    id: 'tashahhud-1-3',
    translit: 'As-salamu alayna wa ala ibad-illah-i-s-saliheen',
    meaning: 'Peace be upon us, and upon the righteous servants of Allah.',
    plan: { arabic: 'السلام علينا وعلى عباد الله الصالحين' },
    src: 'p.16',
  },
  {
    id: 'tashahhud-1-4',
    translit: 'Ash-hadu alla ilaha illa-Allah, wa ash-hadu anna Muhammadan abduhu wa rasooluh',
    meaning: 'I bear witness that there is no god but Allah, and I bear witness that Muhammad is His servant and His Messenger.',
    plan: { arabic: 'أشهد ألا إله إلا الله وأشهد أن محمدا عبده ورسوله' },
    src: 'p.16',
    note: 'You typed “ألا” as one word; the hadith prints “أن لا”. Your ruling of 2026-12-08: “Ok to use the spelling in the hadith.”',
  },

  // ── Day 7 ────────────────────────────────────────────────────────────
  {
    id: 'tashahhud-2-1',
    translit: 'Allahumma salli ala Muhammad, wa ala aal-i Muhammad, kama sallayta ala Ibrahim, wa ala aal-i Ibrahim',
    meaning:
      'O Allah, send Your praise and mercy upon Muhammad and upon the family of Muhammad, as You sent them upon Ibrahim and upon the family of Ibrahim.',
    plan: { arabic: 'اللهم صل على محمد وعلى آل محمد كما صليت على آل إبراهيم' },
    src: 'p.17',
    note: 'The wording you chose on 2026-12-08 (al-Bukhari 3370): it has “على إبراهيم وعلى آل إبراهيم” where your plan had “على آل إبراهيم”.',
  },
  {
    id: 'tashahhud-2-3',
    translit: 'Innaka Hameed-un Majeed',
    meaning: 'You are Worthy of all praise, Full of glory.',
    plan: { arabic: 'إنك حميد مجيد' },
    src: 'p.18',
    note: 'In the wording you chose these words close each of the two long sentences. Agreed on 2026-12-08: they are taught on Day 7, with the first.',
  },
  {
    id: 'bismillah',
    translit: 'bismillah',
    meaning: 'In the name of Allah',
    plan: { arabic: 'بسم الله', translit: 'bismillah', meaning: 'In the name of Allah' },
    src: 'p.17',
  },

  // ── Day 8 ────────────────────────────────────────────────────────────
  {
    id: 'tashahhud-2-2',
    translit: 'Allahumma barik ala Muhammad, wa ala aal-i Muhammad, kama barakta ala Ibrahim, wa ala aal-i Ibrahim',
    meaning: 'O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim.',
    plan: { arabic: 'اللهم بارك على محمد وعلى آل محمد كما باركت على آل إبراهيم' },
    src: 'p.18',
    note: 'The wording you chose on 2026-12-08, as in the first sentence.',
  },

  // ── Day 9 ────────────────────────────────────────────────────────────
  {
    id: 'tahleel',
    translit: 'La ilaha illa-Allah, wahdahu la shareeka lah, lahu-l-mulk-u wa lahu-l-hamd, wa huwa ala kull-i shay-in qadeer',
    meaning: 'There is no god but Allah, alone, with no partner. To Him belongs the kingdom, and to Him belongs all praise, and He is able to do all things.',
    plan: { arabic: 'لا إله إلا الله وحده لا شريك له له الملك وله الحمد وهو على كل شيء قدير' },
    src: 'p.18',
    note: 'The article is written with a hyphen (“lahu-l-mulk-u”, “lahu-l-hamd”), by your general rule of 2026-12-08.',
  },
  {
    id: 'sitting',
    translit: 'Rabb-i-ghfir lee',
    meaning: 'My Lord, forgive me.',
    note: 'Not in your plan. You agreed to these words on 2026-12-08: the words Ashuddahuma uses in this sitting. The hadith says them twice; you said they “can stay once”.',
  },

  // ── Day 10 ───────────────────────────────────────────────────────────
  {
    id: 'ikhlas-1',
    quran: { surah: 112, ayah: 1 },
    translit: 'Qul huwa-Allah-u ahad',
    meaning: 'Say: He is Allah, the Uniquely One.',
    reviewed: { meaning: true },
    src: 'p.19',
  },
  {
    id: 'ikhlas-2',
    quran: { surah: 112, ayah: 2 },
    translit: 'Allah-u-s-samad',
    meaning: 'Allah, the Eternal Refuge.',
    reviewed: { meaning: true },
    src: 'p.19',
  },
  {
    id: 'yarhamukum',
    translit: 'yarhamukum-ullah',
    meaning: 'may Allah have mercy on you',
    plan: { translit: 'yarhamukum-ullah', meaning: 'may Allah have mercy on you' },
    src: 'p.19',
  },
  {
    id: 'yahdeekum',
    translit: 'yahdeekum-ullah wa yuslih-u balakum',
    meaning: 'may Allah guide you and fix your affairs',
    plan: { translit: 'yahdeekum-ullah wa yuslih-u balakum', meaning: 'may Allah guide you and fix your affairs' },
    src: 'p.19',
    note: 'Your ruling of 2026-12-08: “You can change balakom to balakum.”',
  },

  // ── Day 11 ───────────────────────────────────────────────────────────
  {
    id: 'ikhlas-3',
    quran: { surah: 112, ayah: 3 },
    translit: 'Lam yalid wa lam yoolad',
    meaning: 'He does not beget, nor was He begotten.',
    src: 'p.19',
  },
  {
    id: 'ikhlas-4',
    quran: { surah: 112, ayah: 4 },
    translit: 'Wa lam yakun lahu kufuwan ahad',
    meaning: 'And there is none comparable to Him.',
    src: 'p.19',
  },
  {
    id: 'bismillah-wudu',
    translit: 'bismillah',
    meaning: 'In the name of Allah',
    plan: { translit: 'bismillah', meaning: 'In the name of Allah' },
    src: 'p.19',
    note: 'Your ruling of 2026-12-08: “bismillah, as in the hadith” (al-Nasa’i 78). Your plan had the whole basmalah here.',
  },
  {
    id: 'shahada-wudu',
    translit: 'Ash-hadu alla ilaha illa-Allah, wa anna Muhammadan abd-ullah-i wa rasooluh',
    meaning: 'I bear witness that there is no god but Allah, and that Muhammad is the servant of Allah and His Messenger.',
    // No `plan`: his plan's own transliteration was of the other wording. This one was drafted for the wording he chose.
    src: 'p.19',
    note: 'The wording you chose on 2026-12-08: the shorter one of Sahih Muslim 234. Your plan had “Ash-hadu alla ilaha illa-Allah, w ashadu anna Muhammad-ar-rasool-ullah”.',
  },
];
