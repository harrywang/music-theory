# A Practical Approach to Understanding Music Theory

Charles Brooks's open textbook
[*A Practical Approach to Understanding Music Theory*](https://una.pressbooks.pub/music-theory/) (Digital Press at
Collier Library, University of North Alabama, 2022), served at `/docs/practical`. The
[repository README](../../README.md) covers the site, the figure blocks and the checks.

The book teaches music theory the way you learn a language: how music is written and read, intervals, form, scales
and modes, the circle of fifths and harmony, rhythm, and how to practice and perform. It is written for musicians who
play by ear, music business students and audio engineers.

| Edition | What it is |
|---|---|
| **Original** | The book as published, converted from its EPUB: every section, with the book's own figures (117). |
| **Interactive** | 96 notation figures redrawn as scores you can play (rhythm figures on a one-line staff, as the book draws them), a keyboard you can click to hear, and 12 diagrams redrawn with Mermaid, among them the circle of fifths (a radar chart with the keys around it in the book's order), the whole-note breakdown and the sonata-form sections. |

Titles come from each chapter's first heading. Descriptions and the sidebar's five part separators are in
`book.mjs`.

## Figures

Figures left without a block keep the book's image in both editions: the cover, empty staves and lone accidental
symbols, and one figure combining two articulations that alphaTab can't draw on one note.

**Errors in the book's figures** are redrawn as printed: the Retrograde and Inversion labels swapped in the
composition-techniques figure, "vi" twice in the Rule 1 diagram, a missing ♯ on "iv°7" in the blues substitution
chart, missing ° on diminished chords and "Leading Tone" for the natural-minor VII in the scale-chord charts, and the
second 6/8 figure repeating the first.

**Errors in the text** are translated as printed too: "a diminished 4th is five half-steps" (four), "M is short for
moderato" (mezzo), the muddled homophonic and heterophonic textures, the major scale's seventh chord called
"sub-tonic", and 5-, 6- and 7-beat groupings called "compound meter".

## Chinese translation

《实用乐理入门》. Terms follow `chapters-zh/GLOSSARY.md`, which starts from the Fundamentals glossary.

- **Emphasis.** The author writes key terms in capitals ("a CLEF"). The Chinese sets them in bold, with the English
  in brackets on first mention.
- **English-only explanations.** Explanations built on English letters or words stay in English, with a Chinese
  gloss.

## Regenerating the chapters

`chapters/` is already converted and committed, so you only need this to redo the conversion. The EPUB is not in the
repository. Download it from the [book's page](https://una.pressbooks.pub/music-theory/) and save it in this folder
(`*.epub` is ignored by git), then run, from this folder:

```sh
python3 -I tools/convert.py     # needs pandoc
```

This rebuilds `chapters/` and overwrites any hand edits there. It never touches `chapters-v2/`. It:

- writes one file per section, and front matter with the title page, license, dedication and acknowledgements;
- turns the book's headings, printed as bold capitals ("THE STAFF"), into real headings ("The Staff");
- keeps each figure's alt text and caption, and records its printed width in `chapters/images/sizes.json`;
- puts a full-width figure printed in the middle of a paragraph on its own line (small symbols stay inline);
- drops empty paragraphs and colour highlighting.

## License

The book is © 2022 Charles B. Brooks and is licensed under a
[Creative Commons Attribution-NonCommercial 4.0 International License](https://creativecommons.org/licenses/by-nc/4.0/),
except where otherwise noted. Its content here (`chapters/`, `chapters-v2/`, `chapters-zh/`) is shared under the
same license ([LICENSE-CONTENT](LICENSE-CONTENT)), which covers both editions, the redrawn figures and the Chinese
translation. It may not be used for commercial purposes. The translation is unofficial; the English book is
authoritative.
