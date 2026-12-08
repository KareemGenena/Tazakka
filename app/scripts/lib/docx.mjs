/**
 * Reads Kareem's plan (.docx) as a list of paragraphs, text only.
 *
 * Nothing is normalised: the characters are exactly those in the file
 * (curly and straight apostrophes are kept apart, as he typed them).
 * Tracked deletions are left out; a line break inside a paragraph is "\n".
 */
import { existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { readZipEntry } from './zip.mjs';

const here = dirname(fileURLToPath(import.meta.url));

/** The plan sits beside the repo, outside it. TAZAKKA_PLAN overrides the path. */
export const PLAN_PATH =
  process.env.TAZAKKA_PLAN ||
  join(here, '..', '..', '..', '..', 'iPray Initial Plan and Content Skeleton', 'iPray Initial Plan and Content Skeleton.docx');

export const planExists = () => existsSync(PLAN_PATH);

const decode = (s) =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&amp;/g, '&');

/** @returns {{ text: string, style: string | null, list: string | null }[]} */
export function readPlanParagraphs(path = PLAN_PATH) {
  const xml = readZipEntry(path, 'word/document.xml').toString('utf8');
  const body = xml.slice(xml.indexOf('<w:body>'));
  const token = /<w:p[ >]|<\/w:p>|<w:pStyle w:val="([^"]*)"|<w:numId w:val="([^"]*)"|<w:t(?: [^>]*)?>([^<]*)<\/w:t>|<w:tab\/>|<w:br\/>|<w:br [^>]*\/>|<w:cr\/>|<w:noBreakHyphen\/>/g;
  const paragraphs = [];
  let cur = null;
  let m;
  while ((m = token.exec(body))) {
    const t = m[0];
    if (t === '<w:p>' || t === '<w:p ') {
      cur = { text: '', style: null, list: null };
    } else if (t === '</w:p>') {
      if (cur) paragraphs.push(cur);
      cur = null;
    } else if (!cur) {
      continue;
    } else if (t.startsWith('<w:pStyle')) {
      cur.style = m[1];
    } else if (t.startsWith('<w:numId')) {
      cur.list = m[2];
    } else if (t.startsWith('<w:t>') || t.startsWith('<w:t ')) {
      cur.text += decode(m[3]);
    } else if (t === '<w:tab/>') {
      cur.text += '\t';
    } else if (t.startsWith('<w:br') || t === '<w:cr/>') {
      cur.text += '\n';
    } else if (t === '<w:noBreakHyphen/>') {
      cur.text += '‑';
    }
  }
  return paragraphs;
}
