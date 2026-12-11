// Validate the figure blocks of every book's interactive edition (books/<book>/chapters-v2).
// Run: node scripts/check-scores.mjs [book/][file-substring] [--notes]   e.g. practical/08, fundamentals, 03
//  - the block parses with alphaTab (with the header the site adds);
//  - it sits right after a figure line (![..](images/..)), so the site can put the original behind a toggle;
//  - --notes prints each block's notes per bar (scientific pitch, duration, text), to compare with the figure.
// Also checks every ```piano block ("from to [mode]") follows a figure and names valid notes.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as at from '@coderline/alphatab';
import { loadBooks, chapterFiles } from './books.mjs';

const HEADER = '\\track "Piano" \\instrument 0\n\\staff {score}\n';
const header = (tex) => (/\\track\b/.test(tex) ? '' : HEADER);
const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const pitch = (n) => `${NAMES[n.realValue % 12]}${Math.floor(n.realValue / 12) - 1}${n.isTieDestination ? '~' : ''}`;
const CLEF = ['neutral', 'C3', 'C4', 'F4', 'G2'];

export function parse(tex) {
  const importer = new at.importer.AlphaTexImporter();
  importer.initFromString(header(tex) + tex, new at.Settings());
  return importer.readScore();
}

const args = process.argv.slice(2);
const showNotes = args.includes('--notes');
const filter = args.find((a) => !a.startsWith('--')) ?? '';
let ok = 0;
let bad = 0;

const targets = [];
for (const book of await loadBooks()) {
  const v2 = book.editions.find((e) => e.slug === 'interactive');
  if (!v2) continue;
  for (const f of chapterFiles(v2.dir)) if (`${book.slug}/${f}`.includes(filter)) targets.push([v2.dir, f, `${book.slug}/${f}`]);
}

for (const [dir, f, file] of targets) {
  const lines = readFileSync(join(dir, f), 'utf8').split('\n');
  for (let i = 0; i < lines.length; i++) {
    const m = /^```(alphatex|piano|guitar|mermaid)\s*$/.exec(lines[i]);
    if (!m) continue;
    let j = i + 1;
    while (j < lines.length && lines[j] !== '```') j++;
    const body = lines.slice(i + 1, j).join('\n');
    let k = i - 1;
    while (k >= 0 && !lines[k].trim()) k--;
    const fig = /^!\[[^\]]*\]\(images\/([^)]+)\)(?:\s*\*[^\n]*\*)?\s*$/.exec(lines[k] ?? ''); // may carry an italic caption
    const where = `${file}:${i + 1}${fig ? ` (${fig[1]})` : ''}`;
    const fail = (msg) => {
      bad++;
      console.log(`✗ ${where}: ${msg}`);
    };
    i = j;
    if (!fig) {
      fail('block does not follow a figure line');
      continue;
    }
    if (m[1] === 'mermaid') {
      if (!body.trim()) fail('empty mermaid block');
      else ok++;
      continue;
    }
    if (m[1] === 'guitar') {
      if (!/^\s*(\d+)?\s*(names|blank)?\s*$/.test(body)) fail(`bad guitar block "${body.trim()}"`);
      else ok++;
      continue;
    }
    if (m[1] === 'piano') {
      const [from, to, mode = 'book'] = body.trim().split(/\s+/);
      if (!/^[A-G]\d$/.test(from ?? '') || !/^[A-G]\d$/.test(to ?? '') || !['book', 'labels', 'blank'].includes(mode))
        fail(`bad piano block "${body.trim()}"`);
      else ok++;
      continue;
    }
    try {
      const score = parse(body);
      ok++;
      if (showNotes) {
        console.log(`\n${where}`);
        for (const track of score.tracks)
          for (const staff of track.staves) {
            const b0 = staff.bars[0];
            const bars = staff.bars.map((bar) =>
              bar.voices
                .filter((v) => v.beats.length && !v.isEmpty)
                .map((v) =>
                  v.beats
                    .map(
                      (b) =>
                        (b.isRest ? 'r' : b.notes.map(pitch).join('+')) +
                        `/${b.duration}${'.'.repeat(b.dots)}` +
                        (b.text ? ` "${b.text}"` : '') +
                        (b.chord ? ` [${b.chord.name}]` : '') +
                        (b.lyrics?.[0] ? ` {${b.lyrics[0]}}` : ''),
                    )
                    .join(' '),
                )
                .join(' // '),
            );
            const mb = b0.masterBar;
            console.log(
              `  clef ${CLEF[b0.clef]} key ${mb.keySignature} time ${mb.timeSignatureNumerator}/${mb.timeSignatureDenominator}: ${bars.join(' | ')}`,
            );
          }
      }
    } catch (e) {
      const diags = e?.lexerDiagnostics ?? e?.parserDiagnostics ?? e?.diagnostics;
      fail(String(e?.message ?? e) + (diags ? ` ${JSON.stringify(diags).slice(0, 300)}` : ''));
    }
  }
}
console.log(`${ok} blocks ok, ${bad} failing`);
process.exit(bad ? 1 : 0);
