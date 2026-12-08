import quran from '../content/quran.json';

/**
 * Quran text for display.
 *
 * The text in quran.json is the Tanzil Uthmani text exactly as downloaded
 * (scripts/fetch-quran.mjs). It is never changed in storage. The KFGQPC
 * Uthmanic Hafs font, however, does not draw two marks where Unicode puts
 * them (learned in IQRA 1447 and Ashuddahuma, tested there on screen):
 *
 *  - the sukoon — the small head of khah — is drawn by the font on U+06E1,
 *    while Tanzil writes it as U+0652;
 *  - the round zero over a silent letter (the alif of قَالُوا۟) is drawn and
 *    positioned by the font on U+0652, while Tanzil writes it as U+06DF,
 *    which the font cannot place.
 *
 *  - a tanween that turns into a meem (iqlab) is drawn by the font as ONE
 *    vowel mark with the small meem (أَحَدُۢ), while Tanzil writes the full
 *    tanween and then the small meem (أَحَدٌۢ);
 *  - a dagger alif stands on its letter in the font's own spelling
 *    (ٱلرَّحۡمَٰنِ), while Tanzil puts a tatweel under it (ٱلرَّحْمَـٰنِ).
 *
 * `mushafText` maps those for display only — the first two as
 * `mushafText()` does in Ashuddahuma's app.js, the last two as the IQRA
 * `quranic-word-tables-v3` skill records them (§2 and §5). Nothing else is
 * touched, and the result is never written back.
 */
export function mushafText(text: string): string {
  return text
    .replace(/ـ(?=ٰ)/g, '')
    .replace(/ًۢ/g, 'َۢ')
    .replace(/ٌۢ/g, 'ُۢ')
    .replace(/ٍۭ/g, 'ِۭ')
    .replace(/[ْ۟]/g, (mark) => (mark === 'ْ' ? 'ۡ' : 'ْ'));
}

/** The ayah number as the Mushaf font draws it: bare Arabic-Indic digits (the font adds the ornament). */
export function ayahNumber(n: number): string {
  return String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
}

const AYAT = quran.ayat as Record<string, string>;

/** The stored text of an ayah, or undefined if it has not been fetched. */
export function ayah(surah: number, n: number): string | undefined {
  return AYAT[`${surah}:${n}`];
}

/** The last word of an ayah, as stored. The app's name in Arabic letters is one (87:14). */
export function lastWord(surah: number, n: number): string {
  return ayah(surah, n)?.trim().split(/\s+/).pop() ?? '';
}

export const QURAN_SOURCE = { source: quran.source, checkedAgainst: quran.checkedAgainst, fetched: quran.fetched };
