// Copy the figure blocks (```alphatex / piano / guitar / mermaid) of chapters-v2/ into chapters-zh/, after the same
// figure. Figures are matched by position: check-zh.mjs keeps them in the same order in both languages.
// A block already in chapters-zh/ is replaced, so this can be re-run after editing a block in English.
// Run: node scripts/copy-blocks.mjs [file-substring]
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const en = join(root, 'chapters-v2');
const zh = join(root, 'chapters-zh');
const filter = process.argv[2] ?? '';

const FIGURE = /^!\[[^\]]*\]\(images\/[^)]+\)/;
const BLOCK = /^```(alphatex|piano|guitar|mermaid)\s*$/;

// Split a chapter into figures, each with the block that follows it (or null).
function figures(lines) {
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (!FIGURE.test(lines[i])) continue;
    let j = i + 1;
    while (j < lines.length && !lines[j].trim()) j++;
    if (BLOCK.test(lines[j] ?? '')) {
      let k = j + 1;
      while (k < lines.length && lines[k] !== '```') k++;
      out.push({ line: i, start: j, end: k, block: lines.slice(j, k + 1).join('\n') });
    } else {
      out.push({ line: i, start: null, end: null, block: null });
    }
  }
  return out;
}

let changed = 0;
for (const file of readdirSync(en).filter((f) => /^\d\d-.*\.md$/.test(f) && f.includes(filter)).sort()) {
  if (!existsSync(join(zh, file))) continue;
  const a = figures(readFileSync(join(en, file), 'utf8').split('\n'));
  const lines = readFileSync(join(zh, file), 'utf8').split('\n');
  const b = figures(lines);
  if (a.length !== b.length) {
    console.log(`✗ ${file}: ${a.length} figures in English, ${b.length} in Chinese; not copied`);
    continue;
  }
  // From the end, so earlier line numbers stay valid.
  for (let n = b.length - 1; n >= 0; n--) {
    const want = a[n].block;
    const have = b[n];
    if (want === have.block) continue;
    if (have.block) lines.splice(have.line + 1, have.end - have.line, ...(want ? ['', want] : []));
    else if (want) lines.splice(have.line + 1, 0, '', want);
    changed++;
  }
  writeFileSync(join(zh, file), lines.join('\n'));
}
console.log(`${changed} figure block(s) copied`);
