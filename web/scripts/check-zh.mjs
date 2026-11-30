// Check that each chapters-zh/*.md translation keeps the structure of its source in chapters-v2/.
// Run: node scripts/check-zh.mjs [file-substring]
//  - same headings: same count, levels and order (so cross-reference anchors can be mapped by position);
//  - figure blocks (```alphatex / piano / guitar / mermaid) byte-identical and in the same order;
//  - same figures (image paths), video URLs and transcript timestamps, in the same order;
//  - no long run of untranslated English prose.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const en = join(root, 'chapters-v2');
const zh = join(root, 'chapters-zh');
const filter = process.argv[2] ?? '';

const strip = (md) => md.replace(/^```[\s\S]*?^```$/gm, '');
const headings = (md) => [...strip(md).matchAll(/^(#{1,6}) /gm)].map((m) => m[1].length);
const blocks = (md) => [...md.matchAll(/^```(alphatex|piano|guitar|mermaid)\n[\s\S]*?^```$/gm)].map((m) => m[0]);
const images = (md) => [...md.matchAll(/\]\((images\/[^)]+)\)/g)].map((m) => m[1]);
const videos = (md) => [...md.matchAll(/\]\((https:\/\/media\.ed\.ac\.uk[^)]+)\)/g)].map((m) => m[1]);
const stamps = (md) => [...md.matchAll(/\*\*\\\[(\d+:\d+)\\\]\*\*/g)].map((m) => m[1]);

let bad = 0;
let done = 0;
const files = readdirSync(en).filter((f) => /^\d\d-.*\.md$/.test(f) && f.includes(filter)).sort();
for (const f of files) {
  if (!existsSync(join(zh, f))) {
    console.log(`… ${f}: not translated yet`);
    continue;
  }
  const a = readFileSync(join(en, f), 'utf8');
  const b = readFileSync(join(zh, f), 'utf8');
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
