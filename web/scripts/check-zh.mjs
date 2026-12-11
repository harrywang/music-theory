// Check that each book's chapters-zh/*.md keeps the structure of its source (chapters-v2/, or chapters/ without one).
// Run: node scripts/check-zh.mjs [book/][file-substring]   e.g. practical, fundamentals/03
//  - same headings: same count, levels and order (so cross-reference anchors can be mapped by position);
//  - figure blocks (```alphatex / piano / guitar / mermaid) byte-identical and in the same order;
//  - same figures (image paths), video URLs and transcript timestamps, in the same order;
//  - no long run of untranslated English prose.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { BLOCK_TYPES, chapterTargets, stripFences as strip } from './books.mjs';

const filter = process.argv[2] ?? '';

const headings = (md) => [...strip(md).matchAll(/^(#{1,6}) /gm)].map((m) => m[1].length);
const BLOCK = new RegExp(`^\`\`\`(${BLOCK_TYPES.join('|')})\n[\\s\\S]*?^\`\`\`$`, 'gm');
const blocks = (md) => [...md.matchAll(BLOCK)].map((m) => m[0]);
const images = (md) => [...md.matchAll(/\]\((images\/[^)]+)\)/g)].map((m) => m[1]);
const videos = (md) => [...md.matchAll(/\]\((https:\/\/media\.ed\.ac\.uk[^)]+)\)/g)].map((m) => m[1]);
const stamps = (md) => [...md.matchAll(/\*\*\\\[(\d+:\d+)\\\]\*\*/g)].map((m) => m[1]);

let bad = 0;
let done = 0;
for (const { book, dir: en, file, name: f } of await chapterTargets(filter, (book) => book.zhDir && book.zhSource)) {
  const zh = book.zhDir;
  if (!existsSync(join(zh, file))) {
    console.log(`… ${f}: not translated yet`);
    continue;
  }
  const a = readFileSync(join(en, file), 'utf8');
  const b = readFileSync(join(zh, file), 'utf8');
  const problems = [];
  const same = (name, x, y) => {
    if (JSON.stringify(x) === JSON.stringify(y)) return;
    const i = x.findIndex((v, k) => JSON.stringify(v) !== JSON.stringify(y[k]));
    problems.push(`${name}: ${x.length} in English, ${y.length} in Chinese; first difference at #${i + 1}`);
  };
  same('headings (count/levels/order)', headings(a), headings(b));
  same('figure blocks (must be byte-identical)', blocks(a), blocks(b));
  same('figures', images(a), images(b));
  same('video links', videos(a), videos(b));
  same('transcript timestamps', stamps(a), stamps(b));
  // Untranslated prose: a non-code, non-table line with 12+ consecutive English words.
  const english = strip(b)
    .split('\n')
    .filter((l) => !/^\s*(\||!\[|<!--)/.test(l))
    .filter((l) => /(?:\b[A-Za-z’']{2,}\b[ ,;:.]+){12,}/.test(l.replace(/\[[^\]]*\]\([^)]*\)/g, '')));
  if (english.length) problems.push(`${english.length} line(s) look untranslated, e.g. "${english[0].slice(0, 90)}"`);
  if (problems.length) {
    bad++;
    console.log(`✗ ${f}\n  - ${problems.join('\n  - ')}`);
  } else {
    done++;
    console.log(`✓ ${f}`);
  }
}
console.log(`${done} ok, ${bad} with problems`);
process.exit(bad ? 1 : 0);
