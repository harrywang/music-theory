# Music Theory Library

A website for open music theory textbooks, each in two editions built from the same text, in English and
Simplified Chinese:

| Book | Licence | Notes |
|---|---|---|
| [*Fundamentals of Music Theory*](https://doi.org/10.2218/ED.9781912669226), Michael Edwards, John Kitchen, Nikki Moran, Zack Moir and Richard Worth (The University of Edinburgh, 2021) | CC BY-SA 4.0 | [books/fundamentals](books/fundamentals/README.md) |
| [*A Practical Approach to Understanding Music Theory*](https://una.pressbooks.pub/music-theory/), Charles Brooks (Digital Press at Collier Library, University of North Alabama, 2022) | CC BY-NC 4.0 | [books/practical](books/practical/README.md) |

| Edition | What it is |
|---|---|
| **Original** | The book as published, converted from its source file, with the book's own figures. |
| **Interactive** | The same text with the music brought to life: notation figures redrawn as scores you can play, loop, slow down and download as MIDI; keyboards and a guitar fretboard you can click to hear; diagrams redrawn with Mermaid. |

```
cd web && pnpm install && pnpm dev      # http://localhost:3000 (Chinese: /zh)
```

If you'd like a book in another language, [open an issue](https://github.com/harrywang/music-theory/issues/new).

## Features

- **One landing page, every book.** Each book has its own sidebar, About page and licence link. A switcher at the
  top of the sidebar moves between the book's two editions.
- **Playable notation** ([alphaTab](https://alphatab.net)), with play/pause, loop, metronome, count-in, speed
  (50–125%), MIDI download and full screen.
- **Clickable instruments.** Piano keyboards and a guitar fretboard play each note. Blank versions reveal the name
  when you click, for find-the-note practice.
- **Video lectures and transcripts**, where a book has them (Fundamentals): a card linking each lecture, and the
  transcript in a collapsible box.
- **English and Simplified Chinese.** Every chapter and interface label is translated, with a language switcher.
  Search works in both languages.
- **Search, dark mode and sidebar navigation**, from [Fumadocs](https://fumadocs.dev).

## Addresses

| Page | URL |
|---|---|
| Home | `/` (Chinese: `/zh`) |
| A book's About page | `/docs/<book>` |
| A chapter | `/docs/<book>/<edition>/<chapter>`, e.g. `/docs/practical/interactive/modes` |
| An edition | `/docs/<book>/<edition>` opens its first chapter |

Fundamentals was once the only book, at `/docs/original/...` and `/docs/interactive/...`. Those addresses, in both
languages, redirect to `/docs/fundamentals/...` (`web/next.config.mjs`), so older links, the Riffalo app's among
them, keep working. The redirects are temporary (307) for now.

## Repository layout

```
books/
  fundamentals/   Fundamentals of Music Theory
  practical/      A Practical Approach to Understanding Music Theory
    book.mjs        what the site needs to know about the book (below)
    chapters/       Original edition: Markdown converted from the book, plus images/ (and images/sizes.json)
    chapters-v2/    Interactive edition: a copy of chapters/ with figure blocks after the figures (optional)
    chapters-zh/    Simplified Chinese translation of chapters-v2/, serving both editions (optional), + GLOSSARY.md
    tools/          the book's converter (pandoc)
    LICENSE-CONTENT the book's licence
web/              the website (Next.js 16, Fumadocs, Tailwind/shadcn, alphaTab, Mermaid), shared by every book
```

## Running the site

Needs Node.js 22+ and pnpm.

```sh
cd web
pnpm install
pnpm dev                  # development server, http://localhost:3000 (Chinese: /zh)
pnpm build && pnpm start  # production build
pnpm check:scores         # validate every figure block
pnpm copy:blocks          # copy the figure blocks of chapters-v2/ into chapters-zh/
pnpm check:zh             # check each chapters-zh/ keeps the structure of its source
pnpm lint
```

The check scripts take an optional `book/file` filter, such as `fundamentals`, `practical/08` or `03`.

`dev` and `build` first run `web/scripts/sync-content.mjs`, which reads every `books/*/book.mjs` and:

- turns `chapters/` and `chapters-v2/` into MDX under `web/content/docs/<book>/{original,interactive}`, and
  `chapters-zh/` into the Chinese pages (`*.zh.mdx`);
- writes each book's About page from its `book.mjs`;
- writes `web/content/books.json`, which the home page and the book layouts read;
- copies the figures to `web/public/images/<book>/<edition>`, and alphaTab's files to `web/public/alphatab`.

Those folders are generated: **edit `books/`, never `web/content`.** Interface text for the site's own components
is in `web/lib/labels.ts`, in English and Chinese.

## Adding a book

Make a folder `books/<slug>/`. The slug becomes the book's URL, so keep it short. It can't be `docs`, `api`, `zh`,
`en`, `images`, `alphatab`, `original` or `interactive`. Then add:

1. **`chapters/`**: the book converted to Markdown, one file per chapter, named `NN-name.md` and starting with an
   `# H1`, plus `images/`. Link chapters to each other as `NN-name.md#heading`. An optional `images/sizes.json`
   (`{"figure.png": 240}`) gives each figure's printed width in pixels, so small symbols stay small.
2. **`book.mjs`**, which default-exports:

   | Field | |
   |---|---|
   | `order` | Position on the home page |
   | `title`, `short` | Full and short title, `{ en, zh }`. The short one heads the sidebar |
   | `authors`, `intro` | `{ en, zh }`, for the home page card |
   | `license` | `{ name, url }`, e.g. `{ name: 'CC BY 4.0', url: '…' }`, shown on the card and in the nav |
   | `source` | `{ url }` of the original, linked from the home page card |
   | `start` | Slug of the chapter the edition buttons open |
   | `chapters` | `{ 'NN-name': { slug, title?, description } }` for every file. `title` and `description` are `{ en, zh }`; without a `title`, the file's H1 is used |
   | `parts` | Optional: `{ 'NN-name': { en, zh } }`, a sidebar separator before that chapter |
   | `editions` | Optional: `{ original, interactive }`, each with a `description` for the edition switcher and `features` (`{ en: [...], zh: [...] }`). The home page card lists the Interactive edition's features, or the Original's without one |
   | `about` | `{ en, zh }` Markdown for the book's About page. `{{original}}` and `{{interactive}}` become the editions' links |
   | `zhTitle(h1)` | Optional: turns a Chinese chapter's H1 into its sidebar title |

   `books/practical/book.mjs` is a complete example.
3. **`LICENSE-CONTENT`** with the book's licence, and a **`README.md`** with how the book was converted.
4. Optionally **`chapters-v2/`** (the Interactive edition) and **`chapters-zh/`** (the translation). A book with
   only `chapters/` has only the Original edition; one without `chapters-zh/` shows English on the Chinese site.

Nothing under `web/` needs to change. Run `pnpm build` and check the book in both languages.

Only add books whose licence allows them to be shared and adapted. Keep each book's licence with it: books under
different licences sit side by side here, but their text must never be mixed.

## Editing the Interactive Edition

In a book's `chapters-v2/`, a figure line followed by a fenced block is replaced on the site by a redrawn,
interactive version. The figure line stays in the Markdown as a reference to the original, which the Original
edition shows.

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
| ` ```alphatex ` | A notation player | [alphaTex](https://alphatab.net/docs/alphatex/introduction). A piano track with one staff is added unless the block starts its own `\track` (a grand staff, or a one-line rhythm staff). Dynamics (`{dy p}`) are drawn only in scores that set them. |
| ` ```piano ` | A clickable keyboard | `FROM TO [mode]`, e.g. `C4 C5 book`. Modes: `book` (names as the book prints them), `labels` (adds enharmonic names), `blank` (click to reveal). |
| ` ```guitar ` | A clickable fretboard, standard tuning | `[frets] [mode]`, e.g. `12 names`. Modes: `names`, `blank`. |
| ` ```mermaid ` | A diagram | [Mermaid](https://mermaid.js.org) source. |

Run `pnpm check:scores` after editing (`-- --notes` prints each score bar by bar, to compare with the figure), then
`pnpm copy:blocks` to put the same blocks in the Chinese chapters.

## Chinese translation

A book's `chapters-zh/` translates its `chapters-v2/`, chapter for chapter, following its `GLOSSARY.md`. Both
glossaries start from the same terms, so the books use the same words. One translation serves both editions: the
Chinese Original drops the figure blocks, so the book's figures show. An untranslated chapter falls back to English.

The translation keeps the source's structure, so links to a heading work in both languages:

- the same headings, at the same levels and in the same order;
- every figure line and figure block unchanged (blocks byte for byte; text inside Mermaid diagrams stays English);
- for Fundamentals, the same video links and transcript timestamps.

`pnpm check:zh` verifies this and flags untranslated English. **If you change an English chapter, update its
Chinese copy too.** Each book's README has its own translation notes.

## How it's built

- **[alphaTab](https://alphatab.net) 1.9** (`@coderline/alphatab`) draws the notation from alphaTex and plays it as
  MIDI, with the Bravura music font and the Sonivox soundfont.
- **[Mermaid](https://mermaid.js.org)** draws the diagrams.
- **[Next.js](https://nextjs.org)** and **[Fumadocs](https://fumadocs.dev)** run the site.
- **[pandoc](https://pandoc.org)** converts the books.

Written for this project: the score player around alphaTab (`web/components/mdx/score-player.tsx`: lazy drawing,
soundfont on first play, one score at a time, dark mode, full screen), the piano and guitar (`piano.tsx`,
`guitar.tsx`), a small Web Audio synth for clicked notes (`web/lib/synth.ts`), the content pipeline and checks
(`web/scripts/`), each book's converter, and every figure block, transcribed by hand from the books' figures.

## Licence and credits

Each book's content (`books/<book>/chapters*/`) is under the book's own licence, in its `LICENSE-CONTENT`, which
also covers its redrawn figures and Chinese translation:

- *Fundamentals of Music Theory* © Michael Edwards, John Kitchen, Nikki Moran, Zack Moir, Richard Worth and the
  University of Edinburgh, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- *A Practical Approach to Understanding Music Theory* © 2022 Charles B. Brooks,
  [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/): not for commercial use.

The site's code (`web/`, `books/*/tools/`) is under the [MIT License](LICENSE). The translations are unofficial;
the English books are authoritative.

Made by [Harry Wang](https://harrywang.me/).
