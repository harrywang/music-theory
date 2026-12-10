# A Practical Approach to Understanding Music Theory

A website for Charles Brooks's open textbook
[*A Practical Approach to Understanding Music Theory*](https://una.pressbooks.pub/music-theory/) (Digital Press at
Collier Library, University of North Alabama, 2022), in English and Simplified Chinese.

The book teaches music theory the way you learn a language. It covers how music is written and read, intervals,
form, scales and modes, the circle of fifths and harmony, rhythm, and how to practice and perform. It is written for
musicians who play by ear, music business students and audio engineers.

```
cd web && pnpm install && pnpm dev      # http://localhost:3000 (Chinese: /zh)
```

## Features

- **Every section of the book**, grouped by the book's five parts, with the book's 117 figures at their printed size.
- **English and Simplified Chinese.** Every section and interface label is translated, with a language switcher.
  Search works in both languages.
- **Search, dark mode and sidebar navigation**, from [Fumadocs](https://fumadocs.dev).

The site is built like [Fundamentals of Music Theory](https://github.com/harrywang/music-theory), which carries the
University of Edinburgh's book. This one has a single edition so far: the figures are the book's images, not
playable scores.

## Repository layout

```
chapters/      the book as Markdown, converted from its EPUB, plus images/ (117 figures and sizes.json)
chapters-zh/   Simplified Chinese translation of chapters/, + GLOSSARY.md
tools/         convert.py: EPUB -> chapters/ (pandoc)
web/           the website (Next.js 16, Fumadocs, Tailwind/shadcn)
```

## Running the site

Needs Node.js 22+ and pnpm.

```sh
cd web
pnpm install
pnpm dev                  # development server, http://localhost:3000 (Chinese: /zh)
pnpm build && pnpm start  # production build
pnpm check:zh             # check chapters-zh/ keeps the structure of chapters/
pnpm lint
```

`dev` and `build` first run `web/scripts/sync-content.mjs`. It turns `chapters/` into MDX under `web/content/docs`
(`*.mdx`) and `chapters-zh/` into the Chinese pages (`*.zh.mdx`), and copies the figures to `web/public/images`.
Those folders are generated: **edit `chapters*/`, never `web/content`.** Section descriptions and the sidebar's part
separators are set in `sync-content.mjs`; titles come from each chapter's first heading.

## Chinese translation

`chapters-zh/` translates `chapters/`, chapter for chapter. Terms follow `chapters-zh/GLOSSARY.md`, which starts from
the Fundamentals of Music Theory glossary so the two books use the same words. Note names, chord symbols and Roman
numerals stay as in English. Chinese pages are served at `/zh/docs/...`. An untranslated chapter falls back to English.

The translation keeps the source's structure:

- the same headings, at the same levels and in the same order, so links to a heading work in both languages;
- every figure line, with the same image, in the same order.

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

This rebuilds `chapters/` and overwrites any hand edits there. It:

- writes one file per section, and front matter with the title page, license, dedication and acknowledgements;
- turns the book's headings, printed as bold capitals ("THE STAFF"), into real headings ("The Staff");
- keeps each figure's alt text and caption, and records its printed width in `chapters/images/sizes.json`;
- drops empty paragraphs and colour highlighting.

## License and credits

The book is © 2022 Charles B. Brooks and is licensed under a
[Creative Commons Attribution-NonCommercial 4.0 International License](https://creativecommons.org/licenses/by-nc/4.0/),
except where otherwise noted. The book's content in this repository (`chapters/`, `chapters-zh/`) is shared under the
same license ([LICENSE-CONTENT](LICENSE-CONTENT)), which covers the Chinese translation. It may not be used for
commercial purposes. The site's code (`web/`, `tools/`) is under the [MIT License](LICENSE). The translation is
unofficial; the English book is authoritative.

Made by [Harry Wang](https://harrywang.me/).
