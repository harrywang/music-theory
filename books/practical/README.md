# A Practical Approach to Understanding Music Theory

A website for Charles Brooks's open textbook
[*A Practical Approach to Understanding Music Theory*](https://una.pressbooks.pub/music-theory/) (Digital Press at
Collier Library, University of North Alabama, 2022), in two editions built from the same text, in English and
Simplified Chinese:

| Edition | What it is |
|---|---|
| **Original** | The book as published, converted from its EPUB: every section, with the book's own figures. |
| **Interactive** | The same text with the music brought to life: 96 notation figures redrawn as scores you can play, loop, slow down and download as MIDI, a keyboard you can click to hear, and 12 diagrams redrawn with Mermaid (among them the circle of fifths, the whole-note breakdown and the sonata-form sections). |

The book teaches music theory the way you learn a language. It covers how music is written and read, intervals,
form, scales and modes, the circle of fifths and harmony, rhythm, and how to practice and perform. It is written for
musicians who play by ear, music business students and audio engineers.

```
cd web && pnpm install && pnpm dev      # http://localhost:3000 (Chinese: /zh)
```

## Features

- **Two editions, one site.** The landing page offers both. A switcher at the top of the sidebar moves between them.
- **Playable notation** ([alphaTab](https://alphatab.net)), with play/pause, loop, metronome, count-in, speed
  (50–125%), MIDI download and full screen. It covers clefs, grand staves, scales, intervals, chords, dynamics,
  articulations, slash-chord charts, tuplets and odd meters. Rhythm figures are on a one-line staff, as the book
  draws them.
- **English and Simplified Chinese.** Every section and interface label is translated, with a language switcher.
  Search works in both languages.
- **Search, dark mode and sidebar navigation**, from [Fumadocs](https://fumadocs.dev).

The site is built like [Fundamentals of Music Theory](https://github.com/harrywang/music-theory), which carries the
University of Edinburgh's book, and shares its score player, keyboard and figure blocks.

## Repository layout

```
chapters/      Original edition: Markdown converted from the book's EPUB, plus images/ (117 figures, sizes.json)
chapters-v2/   Interactive edition: a copy of chapters/ with figure blocks after the figures (below)
chapters-zh/   Simplified Chinese translation of chapters-v2/ (serves both editions), + GLOSSARY.md
tools/         convert.py: EPUB -> chapters/ (pandoc)
web/           the website (Next.js 16, Fumadocs, Tailwind/shadcn, alphaTab, Mermaid)
```

## Running the site

Needs Node.js 22+ and pnpm.

```sh
cd web
pnpm install
pnpm dev                  # development server, http://localhost:3000 (Chinese: /zh)
pnpm build && pnpm start  # production build
pnpm check:scores        # validate every figure block in chapters-v2/
pnpm copy:blocks          # copy the figure blocks of chapters-v2/ into chapters-zh/
pnpm check:zh             # check chapters-zh/ keeps the structure of chapters-v2/
pnpm lint
```

`dev` and `build` first run `web/scripts/sync-content.mjs`. It turns `chapters/` and `chapters-v2/` into MDX under
`web/content/docs/{original,interactive}` (`*.mdx`), and `chapters-zh/` into the Chinese pages for both editions
(`*.zh.mdx`). It also copies the figures to `web/public/images/<edition>`, and alphaTab's script, music font and
soundfont to `web/public/alphatab`. Those folders are generated: **edit `chapters*/`, never `web/content`.** Section descriptions and the sidebar's part
separators are set in `sync-content.mjs`; titles come from each chapter's first heading.

## Editing the Interactive Edition

In `chapters-v2/`, a figure line followed by a fenced block is replaced on the site by a redrawn, interactive
version. The figure line stays in the Markdown as a reference to the original, which the Original edition shows.

````markdown
![The musical alphabet with a treble clef.](images/MusicalAlphabitTreble.jpg)

```alphatex
\tempo 80
\clef G2 \ts 4 4
:1 G4{txt "G"} | A4{txt "A"} | B4{txt "B"} | C5{txt "C"} | D5{txt "D"} | E5{txt "E"} | F5{txt "F"}
```
````

| Block | Renders | Body |
|---|---|---|
| ` ```alphatex ` | A notation player | [alphaTex](https://alphatab.net/docs/alphatex/introduction). A piano track with one staff is added unless the block starts its own `\track` (the rhythm figures use a one-line staff this way). Dynamics (`{dy p}`) are drawn only in scores that set them. |
| ` ```piano ` | A clickable keyboard | `FROM TO [mode]`, e.g. `C4 B4 book`. Modes: `book`, `labels` (adds enharmonic names), `blank` (click to reveal). |
| ` ```guitar ` | A clickable fretboard, standard tuning | `[frets] [mode]`, e.g. `12 names`. Modes: `names`, `blank`. |
| ` ```mermaid ` | A diagram | [Mermaid](https://mermaid.js.org) source. |

Run `pnpm check:scores` after editing (`-- --notes` prints each score bar by bar, to compare with the figure), then
`pnpm copy:blocks` to put the same blocks in the Chinese chapters.

Figures left without a block keep the book's image in both editions: the cover, empty staves and lone accidental
symbols, and one figure combining two articulations that alphaTab can't draw on one note. The circle of fifths is a
Mermaid radar chart: its twelve axes put the keys around a circle in the book's order.

**Errors in the book's figures** are redrawn as printed: the Retrograde and Inversion labels swapped in the
composition-techniques figure, "vi" twice in the Rule 1 diagram, a missing ♯ on "iv°7" in the blues substitution
chart, missing ° on diminished chords and "Leading Tone" for the natural-minor VII in the scale-chord charts, and the
second 6/8 figure repeating the first.

## Chinese translation

`chapters-zh/` translates `chapters-v2/`, chapter for chapter. Terms follow `chapters-zh/GLOSSARY.md`, which starts from
the Fundamentals of Music Theory glossary so the two books use the same words. Note names, chord symbols and Roman
numerals stay as in English. One translation serves both editions: the Chinese Original drops the figure blocks, so the book's figures show.
Chinese pages are served at `/zh/docs/...`. An untranslated chapter falls back to English.

The translation keeps the source's structure:

- the same headings, at the same levels and in the same order, so links to a heading work in both languages;
- every figure line, with the same image, in the same order;
- every figure block copied unchanged, byte for byte (`pnpm copy:blocks` does this). Text inside the Mermaid diagrams
  stays in English.

`pnpm check:zh` verifies this and flags untranslated English. **If you change an English chapter, update its Chinese
copy too.**

Translation notes:

- **Emphasis.** The author writes key terms in capitals ("a CLEF"). The Chinese sets them in bold, with the English
  in brackets on first mention.
- **English-only explanations.** Explanations built on English letters or words stay in English, with a Chinese
  gloss.

## Regenerating the chapters

`chapters/` is already converted and committed, so you only need this to redo the conversion. The EPUB is not in the
repository. Download it from the [book's page](https://una.pressbooks.pub/music-theory/) and save it in the repository
root (`*.epub` is ignored by git), then run:

```sh
python3 -I tools/convert.py     # needs pandoc
```

This rebuilds `chapters/` and overwrites any hand edits there. It never touches `chapters-v2/`. It:

- writes one file per section, and front matter with the title page, license, dedication and acknowledgements;
- turns the book's headings, printed as bold capitals ("THE STAFF"), into real headings ("The Staff");
- keeps each figure's alt text and caption, and records its printed width in `chapters/images/sizes.json`;
- puts a full-width figure printed in the middle of a paragraph on its own line (small symbols stay inline);
- drops empty paragraphs and colour highlighting.

## License and credits

The book is © 2022 Charles B. Brooks and is licensed under a
[Creative Commons Attribution-NonCommercial 4.0 International License](https://creativecommons.org/licenses/by-nc/4.0/),
except where otherwise noted. The book's content in this repository (`chapters/`, `chapters-v2/`, `chapters-zh/`) is shared under
the same license ([LICENSE-CONTENT](LICENSE-CONTENT)). That covers both editions, the redrawn figures and the Chinese
translation. It may not be used for
commercial purposes. The site's code (`web/`, `tools/`) is under the [MIT License](LICENSE). The translation is
unofficial; the English book is authoritative.

Made by [Harry Wang](https://harrywang.me/).
