"""Convert the book's EPUB into chapters/*.md and chapters/images/.

Usage (from the repository root, with the EPUB saved there; it is ignored by git):

    python3 -I tools/convert.py [path/to/book.epub]

Needs pandoc. Rebuilds chapters/ and overwrites any hand edits there.

What it does:
- one Markdown file per section of the book (front matter, introduction, sections 1.1 to 5.1);
- the book's headings, printed as bold capitals ("THE STAFF"), become real headings ("## The Staff");
- figures keep the book's alt text and point at images/; their printed widths go to images/sizes.json;
- a figure's caption (a label printed under it) stays below it in italics;
- empty paragraphs, the repeated chapter number and subtitle, and colour highlighting are dropped.
"""

import json
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "chapters"
SOURCE = "https://una.pressbooks.pub/music-theory/"

# EPUB file -> (output file, title). The five one-line "part" pages become sidebar separators on the site.
SECTIONS = [
    ("chapter-001-section-1-1-basics.xhtml", "02-basics", "1.1 · Basics"),
    ("chapter-002-section-1-2.xhtml", "03-reading-music", "1.2 · Reading Music"),
    ("chapter-003-section-1-3-form-and-structure.xhtml", "04-form-and-structure", "1.3 · Form and Structure"),
    ("chapter-004-section-2-1-scales.xhtml", "05-scales", "2.1 · Scales"),
    ("chapter-005-section-2-2-flavor-of-music-using-scales.xhtml", "06-flavor-of-music", "2.2 · Flavor of Music Using Scales"),
    ("chapter-006-section-2-3-modes.xhtml", "07-modes", "2.3 · Modes"),
    ("chapter-007-section-3-1-circle-of-fifths.xhtml", "08-circle-of-fifths", "3.1 · Circle of Fifths"),
    ("chapter-008-section-4-1-notation.xhtml", "09-rhythm-notation", "4.1 · Notation"),
    ("chapter-009-section-5-1-practice-application-and-performance.xhtml", "10-practice-application-performance", "5.1 · Practice, Application, and Performance"),
]

SMALL = {"a", "an", "and", "as", "at", "but", "by", "for", "in", "nor", "of", "on", "or", "the", "to", "vs"}


def title_case(caps: str) -> str:
    words = re.sub(r"\s+", " ", caps.strip()).lower().split(" ")
    out = []
    for i, w in enumerate(words):
        if i and w in SMALL:
            out.append(w)
        else:
            out.append("-".join(p[:1].upper() + p[1:] for p in w.split("-")))
    return " ".join(out)


def pandoc(html: str) -> str:
    return subprocess.run(
        ["pandoc", "-f", "html", "-t", "gfm-raw_html", "--wrap=none"],
        input=html, capture_output=True, text=True, check=True,
    ).stdout


def body_of(xhtml: str) -> str:
    """The section's own text: what is inside <div class="ugc ...">, without the title block."""
    start = xhtml.index('<div class="ugc')
    html = xhtml[xhtml.index(">", start) + 1 :]
    html = html[: html.rindex("</section>")]
    html = re.sub(r"<span[^>]*>|</span>", "", html)  # colour highlighting
    # A figure with a caption -> the image, then its caption as a marked italic paragraph.
    html = re.sub(
        r"<figure[^>]*>(<img[^>]*>)<figcaption[^>]*>(.*?)</figcaption></figure>",
        lambda f: f"<p>{f.group(1)}</p><p>FIGCAPTION:{re.sub(r'[ \u00a0]{2,}', ' · ', f.group(2).strip())}</p>",
        html,
        flags=re.S,
    )
    return html


def tidy(md: str, sizes: dict) -> str:
    lines = []
    for line in md.split("\n"):
        s = line.strip()
        if s in ("", " "):
            lines.append("")
            continue
        # A whole-paragraph bold line in capitals is a heading.
        h = re.fullmatch(r"\*\*([^*]+?)\s*\*\*", s)
        if h and h.group(1).upper() == h.group(1) and re.search(r"[A-Z]", h.group(1)):
            lines += ["", f"## {title_case(h.group(1))}", ""]
            continue
        lines.append(line.rstrip())
    md = "\n".join(lines)
    # Spaces inside emphasis markers ("*text. *") stop Markdown from reading them: move them out.
    md = re.sub(r"(?<=[^\s*])[ \u00a0]+(\*+)(?=[\s.,;:)]|$)", r"\1 ", md, flags=re.M)
    md = re.sub(r"(?:^|(?<=\s))(\*+)[ \u00a0]+(?=[^\s*])", r" \1", md, flags=re.M)
    md = md.replace("](assets/", "](images/")
    # A caption directly after its figure: keep it on the figure's line, in italics.
    md = re.sub(r"(!\[[^\]]*\]\(images/[^)]+\))\n\nFIGCAPTION:(.*)", lambda m: f"{m.group(1)}*{m.group(2).strip()}*", md)
    md = re.sub(r"FIGCAPTION:(.*)", lambda m: f"*{m.group(1).strip()}*", md)
    # A full-width figure printed in the same paragraph as the text after it gets its own line. Small symbols
    # (an accidental before its description) stay inline.
    md = re.sub(
        r"^(!\[[^\]]*\]\(images/([^)]+)\))(?=[^\s*])",
        lambda m: m.group(1) + ("\n\n" if sizes.get(m.group(2), 999) > 100 else ""),
        md,
        flags=re.M,
    )
    md = re.sub(r"\n{3,}", "\n\n", md)
    return md.strip() + "\n"


def main() -> None:
    epub = Path(sys.argv[1]) if len(sys.argv) > 1 else next(ROOT.glob("*.epub"), None)
    if not epub or not epub.exists():
        sys.exit("Save the book's EPUB in the repository root (or pass its path).")

    with tempfile.TemporaryDirectory() as tmp:
        with zipfile.ZipFile(epub) as z:
            z.extractall(tmp)
        src = Path(tmp) / "EPUB"

        def read(name: str) -> str:
            return (src / name).read_text(encoding="utf-8")

        def convert(name: str) -> str:
            return tidy(pandoc(body_of(read(name))), sizes)

        if OUT.exists():
            shutil.rmtree(OUT)
        (OUT / "images").mkdir(parents=True)

        # Printed widths of every figure, from the <img width> attributes.
        sizes = {}
        for f in sorted(src.glob("*.xhtml")):
            for tag in re.findall(r"<img[^>]*>", read(f.name)):
                name = re.search(r'src="assets/([^"]+)"', tag)
                width = re.search(r'width="(\d+)"', tag)
                if name and width:
                    sizes[name.group(1)] = int(width.group(1))

        dedication = convert("front-matter-001-dedication.xhtml")
        thanks = convert("back-matter-001-acknowledgements.xhtml")
        front = f"""# Front Matter

![Cover of A Practical Approach to Understanding Music Theory](images/BookCover1-002.jpg)

**A Practical Approach to Understanding Music Theory**

Charles Brooks, DMA

Digital Press at Collier Library, University of North Alabama, 2022. ISBN 979-8-9859684-1-5.
The original is online at [una.pressbooks.pub/music-theory]({SOURCE}).

## License

*A Practical Approach to Understanding Music Theory* Copyright © 2022 by Charles B. Brooks is licensed under a
[Creative Commons Attribution-NonCommercial 4.0 International License](https://creativecommons.org/licenses/by-nc/4.0/),
except where otherwise noted.

This edition was converted from the book's EPUB. The text is the book's; the headings are set as headings, and the
figures are the book's images.

## Dedication

{dedication}
## Acknowledgements

{thanks}"""
        (OUT / "00-front-matter.md").write_text(re.sub(r"\n{3,}", "\n\n", front), encoding="utf-8")

        intro = convert("front-matter-002-introduction.xhtml")
        (OUT / "01-introduction.md").write_text(f"# Introduction\n\n{intro}", encoding="utf-8")

        for name, out, title in SECTIONS:
            (OUT / f"{out}.md").write_text(f"# {title}\n\n{convert(name)}", encoding="utf-8")

        # Copy only the figures the chapters use.
        used = set()
        for md in OUT.glob("*.md"):
            used |= set(re.findall(r"\]\(images/([^)]+)\)", md.read_text(encoding="utf-8")))
        for name in sorted(used):
            shutil.copy(src / "assets" / name, OUT / "images" / name)
        (OUT / "images" / "sizes.json").write_text(
            json.dumps({k: v for k, v in sorted(sizes.items()) if k in used}, indent=1) + "\n", encoding="utf-8"
        )
        print(f"wrote {len(list(OUT.glob('*.md')))} chapters and {len(used)} figures to {OUT}")


if __name__ == "__main__":
    main()
