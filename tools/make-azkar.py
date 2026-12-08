"""Writes app/src/content/azkar.json: the Arabic of every zikr Tazakka teaches,
with its marks, cut out of the hadith it is taken from.

    python tools/make-azkar.py            reads docs/sources/azkar.json, writes app/src/content/azkar.json
    python tools/make-azkar.py --fetch    first copies the hadiths the source file does not hold yet from sunnah.com
    python tools/make-azkar.py --fetch --pages DIR --seed FILE
                                          the same, but a hadith is taken first from FILE (another project's source
                                          file, written by the same method) or from DIR/<id>.html (a page saved
                                          earlier), so the site is not asked for what is already at hand

This is Ashuddahuma's tools/make-salah.py, the method Kareem already uses and
has checked there, with Tazakka's hadiths and Tazakka's cuts. The cutting, the
respelling and the checks are the same code.

Nothing that is said is typed by hand:
- docs/sources/azkar.json holds the Arabic text of each hadith as printed at
  sunnah.com, with its address and the day it was copied (--fetch writes it:
  one request at a time, three seconds apart, and it stops at the first page
  the site refuses);
- each phrase is cut out of that text. What is typed below is only where to
  cut: the words a phrase opens and closes with and the words it stands
  between, without their marks. The script finds them, checks that they are
  there exactly once and that the cut is whole, and takes the printed words
  with their marks as they are.

Three kinds of change are made to the printed words, to follow Modern
Standard Arabic spelling, and every changed word is listed in the output, one
by one, for Kareem to check:
- lam-alif: sunnah.com stores the marks of lam-alif after the alif (the old
  typesetting habit); they are moved onto the lam;
- dotless yeh: sunnah.com prints ى for a ي that carries a mark; it gets its dots;
- sukoon: the lam of the article before a hamza is printed bare (الأَعْلَى); full
  voweling writes its sukoon (الْأَعْلَى).
The letters and the reading are the same. After these, every word is checked
for a letter left without a mark that full voweling would give one; the
script stops if it finds any. Standard library only.

The ids are those of app/src/content/phrases.ts. Kareem approved this source
("Ok to use sunnah.com as a source") and the respelled words on 2026-12-08.
"""
import datetime
import html
import io
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
SOURCE = os.path.join(HERE, '..', 'docs', 'sources', 'azkar.json')
TARGET = os.path.join(HERE, '..', 'app', 'src', 'content', 'azkar.json')

AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
PAUSE = 3  # seconds between two requests

# The hadiths, in the order the course meets them: id, the reference as the
# page itself prints it, the page.
HADITHS = [
    ('ibnmajah-803', 'Sunan Ibn Majah 803', 'https://sunnah.com/ibnmajah:803'),
    ('bukhari-6224', 'Sahih al-Bukhari 6224', 'https://sunnah.com/bukhari:6224'),
    ('abudawud-996', 'Sunan Abi Dawud 996', 'https://sunnah.com/abudawud:996'),
    ('muslim-772', 'Sahih Muslim 772', 'https://sunnah.com/muslim:772'),
    ('muslim-591', 'Sahih Muslim 591', 'https://sunnah.com/muslim:591'),
    ('bukhari-732', 'Sahih al-Bukhari 732', 'https://sunnah.com/bukhari:732'),
    ('bukhari-831', 'Sahih al-Bukhari 831', 'https://sunnah.com/bukhari:831'),
    ('bukhari-782', 'Sahih al-Bukhari 782', 'https://sunnah.com/bukhari:782'),
    ('bukhari-843', 'Sahih al-Bukhari 843', 'https://sunnah.com/bukhari:843'),
    ('bukhari-3370', 'Sahih al-Bukhari 3370', 'https://sunnah.com/bukhari:3370'),
    ('abudawud-3767', 'Sunan Abi Dawud 3767', 'https://sunnah.com/abudawud:3767'),
    ('muslim-597a', 'Sahih Muslim 597a', 'https://sunnah.com/muslim:597a'),
    ('tirmidhi-2739', 'Jami` at-Tirmidhi 2739', 'https://sunnah.com/tirmidhi:2739'),
    ('nasai-78', "Sunan an-Nasa'i 78", 'https://sunnah.com/nasai:78'),
    ('muslim-234a', 'Sahih Muslim 234a', 'https://sunnah.com/muslim:234a'),
    ('abudawud-874', 'Sunan Abi Dawud 874', 'https://sunnah.com/abudawud:874'),
    ('muslim-482', 'Sahih Muslim 482', 'https://sunnah.com/muslim:482'),
]

# Where to cut. Words here are without marks and only find the place: the
# words a phrase opens with, the words it closes with, the words printed just
# before it and just after it ('' after: it is the last words of the hadith),
# and how many words it must have. They are spelled as the page spells them
# (شىء, with the dotless yeh the page prints).
CUTS = [
    # Day 1.
    ('takbeer', 'ibnmajah-803', [('الله أكبر', 'الله أكبر', 'يديه وقال', '', 2)]),
    ('hamd', 'bukhari-6224', [('الحمد لله', 'الحمد لله', 'أحدكم فليقل', 'وليقل له', 2)]),
    # The salam: the hadith gives it twice, once to each side.
    ('tasleem', 'abudawud-996', [('السلام عليكم', 'ورحمة الله', 'بياض خده', 'السلام عليكم', 4)]),
    # Day 2.
    ('rukoo', 'muslim-772', [('سبحان ربي العظيم', 'سبحان ربي العظيم', 'فجعل يقول', 'فكان ركوعه', 3)]),
    ('istighfar', 'muslim-591', [('أستغفر الله', 'أستغفر الله', 'قال تقول', 'أستغفر الله', 2)]),
    # Day 3.
    ('rising-1', 'bukhari-732', [('سمع الله', 'لمن حمده', 'وإذا قال', 'فقولوا', 4)]),
    ('rising-2', 'bukhari-732', [('ربنا ولك', 'ولك الحمد', 'فقولوا', '', 3)]),
    ('sujood', 'muslim-772', [('سبحان ربي الأعلى', 'سبحان ربي الأعلى', 'سجد فقال', 'فكان سجوده', 3)]),
    # Days 4 and 6: the first part of the tashahhud, in the four sentences of
    # his plan. In the middle of it the hadith holds a remark of the
    # Prophet's, peace and blessings be upon him, to his companions, which is
    # not said in the prayer: the fourth sentence is the words after it.
    ('tashahhud-1-1', 'bukhari-831', [('التحيات لله', 'والصلوات والطيبات', 'فليقل', 'السلام عليك', 4)]),
    ('tashahhud-1-2', 'bukhari-831', [('السلام عليك أيها', 'الله وبركاته', 'والطيبات', 'السلام علينا', 7)]),
    ('tashahhud-1-3', 'bukhari-831', [('السلام علينا', 'الله الصالحين', 'وبركاته', 'فإنكم إذا', 6)]),
    ('tashahhud-1-4', 'bukhari-831', [('أشهد أن لا إله إلا الله', 'عبده ورسوله', 'في السماء والأرض', '', 11)]),
    # Day 5.
    ('ameen', 'bukhari-782', [('آمين', 'آمين', 'فقولوا', 'فإنه من', 1)]),
    ('tasbeeh', 'bukhari-843', [('سبحان الله', 'سبحان الله', 'تقول', 'والحمد لله', 2)]),
    # Days 7 and 8: the second part of the tashahhud, in the wording he chose
    # on 2026-12-08 ("B": al-Bukhari 3370). Its closing words come after each
    # of the two sentences; they are cut once.
    ('tashahhud-2-1', 'bukhari-3370', [('اللهم صل على محمد', 'وعلى آل إبراهيم', 'قولوا', 'إنك حميد مجيد', 14)]),
    ('tashahhud-2-2', 'bukhari-3370', [('اللهم بارك على محمد', 'وعلى آل إبراهيم', 'حميد مجيد', 'إنك حميد مجيد', 14)]),
    ('tashahhud-2-3', 'bukhari-3370', [('إنك حميد مجيد', 'إنك حميد مجيد', 'آل إبراهيم', 'اللهم بارك', 3)]),
    ('bismillah', 'abudawud-3767', [('بسم الله', 'بسم الله', 'فليقل', 'أوله وآخره', 2)]),
    # Day 9.
    ('tahleel', 'muslim-597a', [('لا إله إلا الله وحده', 'شىء قدير', 'تمام المائة', 'غفرت خطاياه', 17)]),
    # Day 10. His plan has "yarhamukum-ullah", and he kept it on 2026-12-07;
    # those exact words are in al-Tirmidhi 2739. The hadith that teaches the
    # reply (al-Bukhari 6224) has "yarhamuka-llah"; it is cut too, so that he
    # sees both.
    ('yarhamukum', 'tirmidhi-2739', [('يرحمكم الله', 'يرحمكم الله', 'يقول لهم', 'فيقول', 2)]),
    ('yarhamuka', 'bukhari-6224', [('يرحمك الله', 'يرحمك الله', 'أو صاحبه', 'فإذا قال', 2)]),
    ('yahdeekum', 'bukhari-6224', [('يهديكم الله', 'ويصلح بالكم', 'الله فليقل', '', 4)]),
    # Day 11. Before wudu: the short form, as in the hadith that names the
    # words at wudu (al-Nasa'i 78). His ruling of 2026-12-08: "bismillah, as in
    # the hadith". His plan had the whole basmalah.
    ('bismillah-wudu', 'nasai-78', [('بسم الله', 'بسم الله', 'توضئوا', 'فرأيت الماء', 2)]),
    # After wudu, in the wording he chose on 2026-12-08 ("A": Muslim 234a).
    ('shahada-wudu', 'muslim-234a', [('أشهد أن لا إله إلا الله', 'عبد الله ورسوله', 'ثم يقول', 'إلا فتحت', 11)]),
    # Not in his plan. The sitting between the two sujood: the words Ashuddahuma
    # uses there, which he agreed to on 2026-12-08. The hadith says them twice.
    ('sitting', 'abudawud-874', [('رب اغفر لي', 'رب اغفر لي', 'وكان يقول', 'رب اغفر لي', 3)]),
    # NOT A ZIKR. The hadith his Day 3 tip asks for ("Show the corresponding
    # Hadith"), which he typed without its marks.
    ('closest-in-sujood', 'muslim-482', [('أقرب ما يكون', 'فأكثروا الدعاء', 'وسلم قال', '', 10)]),
]

LAM, ALIF, YEH, DOTLESS = 'ل', 'ا', 'ي', 'ى'
FATHA, DAMMA, KASRA, SHADDA, SUKOON, FATHATAN = 'َ', 'ُ', 'ِ', 'ّ', 'ْ', 'ً'
MARKS = 'ًٌٍَُِّْ'
LETTER = re.compile('[ء-غف-ي]')
COMMA = '،'
HAMZA_ALIFS = 'أإآ'


def bare(text):
    """The letters alone: no marks, no punctuation."""
    return ''.join(LETTER.findall(text))


def fetch(url):
    request = urllib.request.Request(url, headers={'User-Agent': AGENT, 'Accept': 'text/html'})
    with urllib.request.urlopen(request, timeout=40) as response:
        return response.read().decode('utf-8')


def printed(page, reference, url):
    """The hadith's Arabic text as the page prints it, and a check that the page is the hadith asked for."""
    named = re.search(r'<b>Reference</b></td><td>&nbsp;:&nbsp;<a href="[^"]*">([^<]*)</a>', page)
    if not named or named.group(1).strip() != reference:
        sys.exit('%s does not say it is %s (it says: %s)' % (url, reference, named.group(1) if named else 'nothing'))
    blocks = re.findall(r'<div class="arabic_hadith_full arabic">(.*?)</div>', page, re.S)
    if len(blocks) != 1:
        sys.exit('%s: expected one Arabic text, found %d' % (url, len(blocks)))
    text = html.unescape(re.sub(r'<[^>]+>', '', blocks[0]))
    return re.sub(r'\s+', ' ', text).strip()


def option(name):
    """The value that follows an option on the command line, or None."""
    args = sys.argv[1:]
    return args[args.index(name) + 1] if name in args and args.index(name) + 1 < len(args) else None


def copy_sources():
    """Fill the source file with every listed hadith it does not hold yet: from another project's source file
    (--seed), from a page saved earlier (--pages), or from the site."""
    today = datetime.date.today().isoformat()
    held = {}
    if os.path.exists(SOURCE):
        held = {hadith['id']: hadith for hadith in json.load(io.open(SOURCE, encoding='utf-8'))['hadiths']}
    seed = {}
    if option('--seed'):
        seed = {hadith['id']: hadith for hadith in json.load(io.open(option('--seed'), encoding='utf-8'))['hadiths']}
    pages = option('--pages')
    hadiths = []
    asked = 0
    for name, reference, url in HADITHS:
        if name in held:
            hadiths.append({key: held[name][key] for key in ('id', 'reference', 'source_url', 'copied', 'hadith') if key in held[name]})
            if 'from' in held[name]:
                hadiths[-1]['from'] = held[name]['from']
            continue
        if name in seed and seed[name]['reference'] == reference and seed[name]['source_url'] == url:
            hadiths.append({'id': name, 'reference': reference, 'source_url': url, 'copied': seed[name]['copied'],
                            'hadith': seed[name]['hadith'], 'from': 'Ashuddahuma, docs/sources/salah-azkar.json (the same method)'})
            print('taken from the seed file:', reference)
            continue
        saved = os.path.join(pages, name + '.html') if pages else None
        if saved and os.path.exists(saved):
            page = io.open(saved, encoding='utf-8').read()
            copied = datetime.date.fromtimestamp(os.path.getmtime(saved)).isoformat()
        else:
            if asked:
                time.sleep(PAUSE)
            asked += 1
            try:
                page = fetch(url)
            except (urllib.error.URLError, OSError) as error:
                sys.exit('sunnah.com refused %s (%s): stopped, nothing written' % (url, error))
            copied = today
            if pages:
                os.makedirs(pages, exist_ok=True)
                io.open(saved, 'w', encoding='utf-8', newline='\n').write(page)
        hadiths.append({'id': name, 'reference': reference, 'source_url': url, 'copied': copied, 'hadith': printed(page, reference, url)})
        print('copied', reference)
    source = {
        'about': 'The Arabic text of each hadith as printed at sunnah.com, copied by tools/make-azkar.py --fetch, '
                 'and under it the phrases the script cut from it, as printed. Never edit by hand.',
        'hadiths': hadiths,
    }
    for hadith in hadiths:
        hadith['phrases'] = [
            {'id': name, 'text': line}
            for name, where, pieces in CUTS if where == hadith['id']
            for line in (cut(hadith['hadith'], piece, name) for piece in pieces)
        ]
    write(SOURCE, source)


def keep_listed(source):
    """The source file without what the lists above no longer name. A hadith taken off HADITHS and a phrase taken off
    CUTS are dropped from the file here, by the script; nothing is asked of the site. A hadith that is listed and not
    in the file can only come from the site. A phrase that is listed and not in the file is cut now."""
    listed = [name for name, _, _ in HADITHS]
    held = [hadith['id'] for hadith in source['hadiths']]
    missing = [name for name in listed if name not in held]
    if missing:
        sys.exit('docs/sources/azkar.json does not hold %s: run with --fetch' % ', '.join(missing))
    hadiths = []
    changed = []
    for hadith in source['hadiths']:
        if hadith['id'] not in listed:
            changed.append('dropped ' + hadith['reference'])
            continue
        cut_here = [name for name, where, _ in CUTS if where == hadith['id']]
        phrases = [phrase for phrase in hadith['phrases'] if phrase['id'] in cut_here]
        changed += ['dropped %s (%s)' % (phrase['id'], hadith['reference']) for phrase in hadith['phrases'] if phrase['id'] not in cut_here]
        have = [phrase['id'] for phrase in phrases]
        for name, where, pieces in CUTS:
            if where == hadith['id'] and name not in have:
                phrases += [{'id': name, 'text': cut(hadith['hadith'], piece, name)} for piece in pieces]
                changed.append('cut %s (%s)' % (name, hadith['reference']))
        hadiths.append(dict(hadith, phrases=phrases))
    if changed:
        source = dict(source, hadiths=hadiths)
        write(SOURCE, source)
        print(os.path.normpath(SOURCE) + ':', ', '.join(changed))
    return source


def cut(text, piece, name):
    """The printed words from the opening words to the closing ones, found between the words given."""
    opens, closes, before, after, count = [part.split() if isinstance(part, str) else part for part in piece]
    tokens = [(n, bare(token)) for n, token in enumerate(text.split())]
    words = [(n, letters) for n, letters in tokens if letters]
    letters = [w for _, w in words]

    def at(i, wanted):
        return i >= 0 and letters[i:i + len(wanted)] == wanted

    starts = [i for i in range(len(letters)) if at(i, opens) and at(i - len(before), before)]
    found = []
    for i in starts:
        j = i + count - 1
        whole = at(j - len(closes) + 1, closes) and (at(j + 1, after) if after else j == len(letters) - 1)
        if whole:
            found.append((i, j))
    assert len(found) == 1, '%s: found %d places for "%s ... %s"' % (name, len(found), ' '.join(opens), ' '.join(closes))
    i, j = found[0]
    first, last = words[i][0], words[j][0]
    # Whole: no sign stands between its words that is not part of a word.
    assert last - first == j - i, '%s: something that is not a word stands inside the cut' % name
    raw = text.split()[first:last + 1]
    # The signs around the cut (a quotation mark, the full stop that ends the hadith's sentence) are not part of it.
    raw[0] = re.sub('^[^ء-ي]+', '', raw[0])
    raw[-1] = re.sub('[^ء-يً-ْ]+$', '', raw[-1])
    line = ' '.join(raw)
    assert re.fullmatch('[ء-يً-ْ، ]+', line), '%s: an unexpected sign in "%s"' % (name, line)
    return line


def respell(word):
    """One printed word in Modern Standard spelling, and the rules that changed it."""
    rules = []
    # The page stores the marks of a lam-alif after the alif, and not always in
    # the same order: shadda then fatha in one hadith, fatha then shadda in
    # another (Muslim 234a). Both are moved onto the lam, shadda first.
    # (Ashuddahuma's script knows only the first order; its hadiths have no other.)
    fixed = re.sub(LAM + ALIF + '(' + SHADDA + '?[' + FATHA + FATHATAN + ']' + SHADDA + '?)',
                   lambda m: LAM + (SHADDA if SHADDA in m.group(1) else '') + m.group(1).replace(SHADDA, '') + ALIF, word)
    if fixed != word:
        rules.append('lam-alif')
    dotted = re.sub(DOTLESS + '(?=[' + MARKS + '])', YEH, fixed)
    if dotted != fixed:
        rules.append('dotless yeh')
    full = re.sub('^([وفبكل][' + FATHA + KASRA + '])?' + ALIF + LAM + '(?=[' + HAMZA_ALIFS + '])', lambda m: (m.group(1) or '') + ALIF + LAM + SUKOON, dotted)
    if full != dotted:
        rules.append('sukoon')
    return full, rules


def lacking(word):
    """The letters of a word left without a mark that full voweling gives one."""
    units = re.findall('([ء-غف-ي])([' + MARKS + ']*)', word)
    missing = []
    for n, (letter, marks) in enumerate(units):
        if marks:
            continue
        before = units[n - 1][1] if n else ''
        after = units[n + 1] if n + 1 < len(units) else ('', '')
        if letter in ALIF + 'آ' + DOTLESS:
            continue  # an alif carries no mark of its own; the alif madda and the alif maqsura neither
        if letter == 'و' and DAMMA in before:
            continue  # the long vowels
        if letter == YEH and KASRA in before:
            continue
        if letter == LAM and SHADDA in after[1] and n and units[n - 1][0] in ALIF + LAM:
            continue  # the article's lam before a sun letter, and the first lam of the Name
        missing.append(letter)
    return missing


def write(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    io.open(path, 'w', encoding='utf-8', newline='\n').write(json.dumps(data, ensure_ascii=False, indent=2) + '\n')


def main():
    # The report at the end prints Arabic: an output sent to a file or a pipe on Windows is not UTF-8 by itself.
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    if '--fetch' in sys.argv[1:]:
        copy_sources()
    source = keep_listed(json.load(io.open(SOURCE, encoding='utf-8')))
    hadiths = {hadith['id']: hadith for hadith in source['hadiths']}
    azkar = {}
    changed = 0
    for name, where, pieces in CUTS:
        hadith = hadiths[where]
        as_printed = [cut(hadith['hadith'], piece, name) for piece in pieces]
        kept = [phrase['text'] for phrase in hadith['phrases'] if phrase['id'] == name]
        assert kept == as_printed, '%s: the source file\'s phrase is not the one cut from its hadith' % name
        lines = []
        changes = []
        for line in as_printed:
            words = []
            for word in line.split():
                fixed, rules = respell(word)
                if rules:
                    changes.append({'printed': word, 'written': fixed, 'rule': ' and '.join(rules)})
                assert bare(fixed.replace(YEH, DOTLESS)) == bare(word.replace(YEH, DOTLESS)), (word, fixed)
                assert not lacking(fixed), '%s: "%s" lacks a mark on %s' % (name, fixed, ' '.join(lacking(fixed)))
                words.append(fixed)
            lines.append(' '.join(words))
        changed += len(changes)
        azkar[name] = {
            'lines': lines,
            'hadith': hadith['reference'],
            'url': hadith['source_url'],
            'copied': hadith['copied'],
            'printed': as_printed,
            'changes': changes,
        }
    out = {
        'source': 'Written by tools/make-azkar.py from docs/sources/azkar.json, the hadiths as printed at sunnah.com. '
                  'Never edit by hand. "lines" is what the app is to show; "printed" is the same words as the page prints them; '
                  '"changes" lists every word respelled, one by one (%d in all). Kareem approved this source and these respellings on 2026-12-08.' % changed,
        'azkar': azkar,
    }
    write(TARGET, out)
    print('wrote', os.path.normpath(TARGET), 'with', len(azkar), 'phrases;', changed, 'words respelled')
    for name, entry in azkar.items():
        for change in entry['changes']:
            print('  %-18s %s -> %s (%s)' % (name, change['printed'], change['written'], change['rule']))


if __name__ == '__main__':
    main()
