# Fundamentals of Music Theory: Original and Interactive Editions

A website for the University of Edinburgh's open textbook
[*Fundamentals of Music Theory*](https://doi.org/10.2218/ED.9781912669226) (Michael Edwards, John Kitchen,
Nikki Moran, Zack Moir and Richard Worth, 2021), in two editions built from the same text:

| Edition | What it is |
|---|---|
| **Original** | The book as published, converted from its Word file: every chapter, video-lecture link and transcript, with the book's own figures. |
| **Interactive** | The same text with the music brought to life: 82 notation figures redrawn as scores you can play, loop, slow down and download as MIDI. Keyboards and guitar fretboards you can click to hear, and diagrams redrawn with Mermaid. |

Both editions are also available in **Simplified Chinese** at `/zh`, with a language switcher. If you'd like the
book in another language, [open an issue](https://github.com/harrywang/music-theory/issues/new).

```
cd web && pnpm install && pnpm dev      # http://localhost:3000 (Chinese: /zh)
```

## Features

- **Two editions, one site.** A landing page offers both. A switcher at the top of the sidebar moves between them.
- **Playable notation** ([alphaTab](https://alphatab.net)), with play/pause, loop, metronome, count-in, speed
  (50–125%), MIDI download and full screen. Covers treble, bass, alto and tenor clefs, grand staves, key and
  time signatures, tuplets, ties, repeats and first/second-time endings.
- **Clickable instruments.** Piano keyboards and a guitar fretboard play each note. Blank versions reveal the name
  when you click, for find-the-note practice.
- **Video lectures and transcripts.** Each section opens with a card linking to its University of Edinburgh lecture.
  The transcript sits in a collapsible box at the end of the section.
- **English and Simplified Chinese.** Every chapter, transcript and interface label is translated. Both editions
  are at `/zh`, with a language switcher, and search works in both languages.
- **Search, dark mode and sidebar navigation**, from [Fumadocs](https://fumadocs.dev).

## How it's built

**Libraries:**

- **[alphaTab](https://alphatab.net) 1.9** (`@coderline/alphatab`) draws the notation from
  [alphaTex](https://alphatab.net/docs/alphatex/introduction) and plays it as MIDI. It handles the synthesizer,
  cursor, loop, metronome, count-in, speed and MIDI export. It comes with the Bravura music font and the Sonivox
  soundfont, copied to `web/public/alphatab`.
- **[Mermaid](https://mermaid.js.org)** draws the diagrams.
- **[Next.js](https://nextjs.org)** and **[Fumadocs](https://fumadocs.dev)** run the site: pages, MDX, search,
  sidebar, dark mode and language switching.
- **[pandoc](https://pandoc.org)** converts the Word file.

**Written for this project:**

- **The score player around alphaTab** (`web/components/mdx/score-player.tsx`). It provides the controls, plus:
  - each score is drawn only as it nears the screen;
  - the soundfont loads only on first play;
  - only one score plays at a time;
  - redrawing for dark mode;
  - a full-screen view.
- **The piano keyboard and guitar fretboard** (`piano.tsx`, `guitar.tsx`). The fretboard has fret spacing like a
  real neck.
- **The sound of clicked notes** (`web/lib/synth.ts`). It is a small Web Audio synth: a triangle wave plus an
  octave sine, with a short attack and a fade. So clicks need no soundfont and sound immediately.
- **The content pipeline and checks** (`web/scripts/`) and the pandoc filter and script (`tools/`).
- **All 90 figure blocks** in `chapters-v2/`, transcribed by hand from the book's figures.

## Repository layout

```
chapters/        Original edition: Markdown generated from the book's Word file, plus images/ (102 figures)
chapters-v2/     Interactive edition: a copy of chapters/, hand-edited with figure blocks (below)
chapters-zh/     Simplified Chinese translation of chapters-v2/ (serves both editions), + GLOSSARY.md
tools/           convert.py + docx-filter.lua: Word -> chapters/ (pandoc)
web/             the website (Next.js 16, Fumadocs, Tailwind/shadcn, alphaTab, Mermaid)
```


## Running the site

Needs Node.js 22+ and pnpm.

```sh
cd web
pnpm install
pnpm dev                  # development server, http://localhost:3000 (Chinese: /zh)
pnpm build && pnpm start  # production build
pnpm check:scores         # validate every figure block in chapters-v2/
pnpm check:zh             # check chapters-zh/ keeps the structure of chapters-v2/
pnpm lint
```

`dev` and `build` first run `web/scripts/sync-content.mjs`. It turns `chapters/` and `chapters-v2/` into MDX under
`web/content/docs/{original,interactive}` (`*.mdx`), and `chapters-zh/` into the Chinese pages for both editions
(`*.zh.mdx`). It also copies the figures to `web/public/images/<edition>`, and alphaTab's script, music font and
soundfont to `web/public/alphatab`. Those folders are generated: **edit `chapters*/`, never `web/content`.**

Interface text for the site's own components (player buttons, video cards, transcript boxes, instrument captions,
footer) is in `web/lib/labels.ts`, in English and Chinese. Fumadocs' own interface (search, theme, table of
contents) uses its built-in Chinese preset.

## Editing the Interactive Edition

In `chapters-v2/`, a figure line followed by a fenced block is replaced on the site by a redrawn, interactive
version. The figure line stays in the Markdown as a reference to the original, which the Original edition shows.

````markdown
![Figure: Rudiments: Naming the notes](images/image5.png)

```alphatex
\tempo 80
\clef G2 \ts 4 4
:1 A4{txt "A"} | B4{txt "B"} | C5{txt "C"} | D5{txt "D"} | E5{txt "E"} | F5{txt "F"} | G5{txt "G"} | A5{txt "A"}
```
````

| Block | Renders | Body |
|---|---|---|
| ` ```alphatex ` | A notation player | [alphaTex](https://alphatab.net/docs/alphatex/introduction). A piano track with one staff is added unless the block starts its own `\track` (e.g. a grand staff with two `\staff {score}`). |
| ` ```piano ` | A clickable keyboard | `FROM TO [mode]`, e.g. `C4 C5 book`. Modes: `book` (names as the book prints them), `labels` (adds enharmonic names), `blank` (click to reveal). |
| ` ```guitar ` | A clickable fretboard, standard tuning | `[frets] [mode]`, e.g. `12 names`. Modes: `names`, `blank`. |
| ` ```mermaid ` | A diagram | [Mermaid](https://mermaid.js.org) source. |

Run `pnpm check:scores` after editing. It parses every block and checks that each one follows a figure line.
`pnpm check:scores -- --notes` prints each score bar by bar (pitch, duration, labels), for comparing against the
figure.

Figures that are photos, non-musical diagrams, or excerpts of copyrighted songs have no block, and both editions
show the book's image.

## Chinese translation

`chapters-zh/` translates `chapters-v2/`, chapter for chapter. Terms follow `chapters-zh/GLOSSARY.md`; note names,
chord symbols, Roman numerals and T/S stay as in English. One translation serves both editions. The Chinese
Interactive Edition uses it as is. The Chinese Original drops the figure blocks, so the book's figures show, as in
English. Chinese pages are served at `/zh/docs/...`, and an untranslated chapter falls back to English.

The translation keeps the source's structure, so the site can map cross-reference anchors to the Chinese headings:

- the same headings, at the same levels and in the same order,
- the same fixed Chinese heading for every transcript, and the same Chinese "Video:" prefix on every video line
  (the exact strings are matched in `web/scripts/sync-content.mjs`),
- every figure line and figure block copied unchanged (blocks byte for byte).

`pnpm check:zh` verifies this and flags untranslated English. **If you change an English chapter in
`chapters-v2/`, update its Chinese copy too.**

Translation notes:

- **Mnemonics.** English-only mnemonics (Every Good Boy Deserves Fruit, the order-of-sharps sentences) stay in
  English with the letters and a Chinese gloss.
- **Titles.** Song and work titles use the established Chinese title where there is one, with the
  English on first mention.
- **Lyrics.** Quoted song lyrics are not translated: a short Chinese note saying the lyrics are not translated stands in their place.
- **Source errors.** Obvious errors in the source are kept as printed, as in the English.

## Regenerating the Original Edition

`chapters/` is already converted and committed, so you only need this to redo the conversion. The Word file is not
in the repository. Get the book's `.docx` from its [DOI page](https://doi.org/10.2218/ED.9781912669226), save it in
the repository root as `Fundamentals+of+Music+Theory.docx` (ignored by git), then run:

```sh
python3 -I tools/convert.py     # needs pandoc
```

This rebuilds `chapters/` and overwrites any hand edits there. It never touches `chapters-v2/`.
The pandoc filter (`tools/docx-filter.lua`):

- turns video-transcript tables into timestamped paragraphs,
- flattens the book's real tables into Markdown tables,
- moves stray spaces out of bold/italic markers,
- records each figure's display width (`chapters/images/sizes.json`), so the site shows figures at their printed size.

`convert.py` then:

- splits the book into one file per topic,
- drops the Word table of contents,
- fixes heading levels and numbering,
- rewrites cross-references as links,
- adds alt text to the figures.

## Licence and credits

The book is © Michael Edwards, John Kitchen, Nikki Moran, Zack Moir, Richard Worth and the University of Edinburgh.
It is published under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) unless otherwise indicated.
DOI: [10.2218/ED.9781912669226](https://doi.org/10.2218/ED.9781912669226). The book's content in this repository
(`chapters/`, `chapters-v2/`, `chapters-zh/`) is shared under the same licence ([LICENSE-CONTENT](LICENSE-CONTENT)).
That covers both editions, the redrawn figures and the Chinese translation. The site's code (`web/`, `tools/`) is
under the [MIT License](LICENSE). The translation
is unofficial; the English book is authoritative. The video lectures are hosted by the
University of Edinburgh and are not included.

Made by [Harry Wang](https://harrywang.me/).
