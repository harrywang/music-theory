# Fundamentals of Music Theory

The University of Edinburgh's open textbook
[*Fundamentals of Music Theory*](https://doi.org/10.2218/ED.9781912669226) (Michael Edwards, John Kitchen,
Nikki Moran, Zack Moir and Richard Worth, 2021), served at `/docs/fundamentals`. The
[repository README](../../README.md) covers the site, the figure blocks and the checks.

| Edition | What it is |
|---|---|
| **Original** | The book as published, converted from its Word file: every chapter, video-lecture link and transcript, with the book's own figures (102). |
| **Interactive** | 82 notation figures redrawn as scores you can play, keyboards and a guitar fretboard you can click to hear, and diagrams redrawn with Mermaid, among them the circle of fifths. |

Chapter titles and descriptions are in `book.mjs`. A Chinese chapter's sidebar title comes from its H1
("主题 1：…" becomes "1 · …").

Each section opens with a card linking its video lecture, from a line `Video: [title](url)` (Chinese `视频：`), and
ends with its transcript under a `### Transcript of the Video` heading (Chinese `### 视频文字稿`), shown in a
collapsible box. The lectures are hosted by the University of Edinburgh.

Figures that are photos, non-musical diagrams, or excerpts of copyrighted songs have no block, and both editions
show the book's image.

## Chinese translation

《乐理基础》. Terms follow `chapters-zh/GLOSSARY.md`. Note names, chord symbols, Roman numerals and T/S stay as in
English. Every transcript uses the same Chinese heading, and every video line the same Chinese prefix, because the
site matches those exact strings.

- **Mnemonics.** English-only mnemonics (Every Good Boy Deserves Fruit, the order-of-sharps sentences) stay in
  English with the letters and a Chinese gloss.
- **Titles.** Song and work titles use the established Chinese title where there is one, with the English on first
  mention.
- **Lyrics.** Quoted song lyrics are not translated: a short Chinese note saying so stands in their place.
- **Source errors.** Obvious errors in the source are kept as printed, as in the English.

## Regenerating the Original Edition

`chapters/` is already converted and committed, so you only need this to redo the conversion. The Word file is not
in the repository. Get the book's `.docx` from its [DOI page](https://doi.org/10.2218/ED.9781912669226), save it in
this folder as `Fundamentals+of+Music+Theory.docx` (ignored by git), then run, from this folder:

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

## Licence

The book is © Michael Edwards, John Kitchen, Nikki Moran, Zack Moir, Richard Worth and the University of Edinburgh.
It is published under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) unless otherwise indicated.
DOI: [10.2218/ED.9781912669226](https://doi.org/10.2218/ED.9781912669226). Its content here (`chapters/`,
`chapters-v2/`, `chapters-zh/`) is shared under the same licence ([LICENSE-CONTENT](LICENSE-CONTENT)), which covers
both editions, the redrawn figures and the Chinese translation. The translation is unofficial; the English book is
authoritative. The video lectures are not included.
