#!/usr/bin/env python3
"""Convert Fundamentals+of+Music+Theory.docx into chapters/*.md (one file per topic) + chapters/images/.

Run from the repo root:  python3 -I tools/convert.py
Needs pandoc. tools/docx-filter.lua does the AST-level clean-up (images, tables, transcripts, emphasis).
This script splits the result into files and tidies headings, links and image alt text.
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCX = ROOT / 'Fundamentals+of+Music+Theory.docx'
OUT = ROOT / 'chapters'
FILTER = ROOT / 'tools' / 'docx-filter.lua'

# H1 in the docx -> output file. Front matter H1s become H2s inside 00-front-matter.md.
FILES = [
    ('00-front-matter', None),
    ('01-critical-context', 'Topic 0'),
    ('02-notes-scales-notation', 'Topic 1'),
    ('03-tonal-music-language', 'Topic 2'),
    ('04-time-and-rhythm', 'Topic 3'),
    ('05-more-on-chords', 'Topic 4'),
    ('06-reference-guide', 'Topic 5'),
    ('07-chord-functions', 'Topic 6'),
]

# Headings that need renaming to match the book's own table of contents.
RENAME = {
    'Musical Notes': '1.1. Musical Notes',
    'Octaves and scales': '1.2. Octaves and scales',
}
# Headings that sit inside a numbered section in the book but were styled one level too high.
DEMOTE = {'Common Time', 'Perfect and imperfect cadences', 'Interrupted/deceptive cadences'}


def github_slug(text, seen):
    """Same ids as github-slugger (used by Fumadocs) for a heading's plain text."""
    s = text.lower()
    s = ''.join(ch for ch in s if ch in ' -_' or unicodedata.category(ch)[0] in 'LNM')
    s = s.replace(' ', '-')
    base, n = s, seen.get(s, 0)
    if n:
        s = f'{base}-{n}'
    seen[base] = n + 1
    return s


def pandoc_id(text):
    """Pandoc's gfm auto-identifier for the original heading text (what the docx bookmarks point at)."""
    s = text.lower()
    s = ''.join(ch for ch in s if ch in ' -_' or unicodedata.category(ch)[0] in 'LNM')
    return s.replace(' ', '-')


def plain(text):
    return re.sub(r'[*_`]', '', re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', text)).strip()


def main():
    if not DOCX.exists():
        sys.exit(f'{DOCX.name} not found in {ROOT}: download the book (https://doi.org/10.2218/ED.9781912669226) '
                 'and save the .docx there first.')
    tmp = Path(tempfile.mkdtemp())
    subprocess.run(
        ['pandoc', str(DOCX), '-t', 'gfm', '--wrap=none', '--extract-media=.',
         f'--lua-filter={FILTER}', '-o', 'full.md'],
        cwd=tmp, check=True, env={**os.environ, 'IMAGE_SIZES': str(tmp / 'sizes.json')})
    md = (tmp / 'full.md').read_text()

    # --- whole-document clean-up -------------------------------------------------
    md = md.replace(' ', ' ')
    # Drop the Word table of contents (page numbers, dead anchors): the site builds its own.
    md = re.sub(r'^# Table of Contents\n.*?(?=^# Preface)', '', md, flags=re.S | re.M)
    # Decorative "***\***" separators.
    md = re.sub(r"^[*\\]+[ \t]*\n", "", md, flags=re.M)
    # Topic 6 section titles are bold-italic paragraphs in the docx: make them headings.
    md = re.sub(r'^\*\*\*(6\.\d\.\s[^*]+?)\s*\*\*\*\s*$', r'## \1', md, flags=re.M)
    # Autolinks <https://...> -> [url](url) (MDX can't parse the angle-bracket form).
    md = re.sub(r'<(https?://[^>\s]+)>', r'[\1](\1)', md)
    # Video lines: "Video: [What we cover in this](url) book" -> link text joined; "Video link:" -> "Video:"
    md = re.sub(r'^Video(?: link)?:\s*\[([^\]]+)\]\(([^)]+)\)[ \t]*(\S[^\n]*?)?[ \t]*$',
                lambda m: f'Video: [{m[1].strip()}{" " + m[3].strip() if m[3] else ""}]({m[2]})',
                md, flags=re.M)
    # Pandoc separates numbered items Word stored as separate lists (1. / 2. / 3.): they are one list.
    md = re.sub(r'^<!-- -->\n\n', '', md, flags=re.M)
    # "instrument**, because ...**" (bold opening on punctuation after a letter won't render): move it out.
    def open_on_punct(m):
        line_start = md.rfind('\n', 0, m.start()) + 1
        if md[line_start:m.start()].count('**') % 2:  # an odd count before: this ** closes, leave it
            return m[0]
        return f'{m[1]}{m[2]} **'
    md = re.sub(r'(\w)\*\*([,.;:])[ ]+(?=[^*\n]+\*\*)', open_on_punct, md)
    # "F*-sharp*": italic can't open between a letter and a hyphen -> "F-*sharp*".
    md = re.sub(r'(\w)\*-(\w[^*\n]*)\*', r'\1-*\2*', md)
    # Bold/italic around punctuation only ("A**.**") can't render: keep just the punctuation.
    md = re.sub(r'(\*{1,3})([.,;:!?])\1', r'\2', md)
    # Trailing spaces.
    md = re.sub(r'[ \t]+$', '', md, flags=re.M)

    # --- headings ------------------------------------------------------------------
    def fix_heading(m):
        hashes, text = m[1], re.sub(r'\s+', ' ', m[2]).strip()
        text = re.sub(r'^(\d\.\d)\.?\s+', r'\1. ', text)  # "0.2 What" -> "0.2. What"
        text = RENAME.get(text, text)
        if text in DEMOTE:
            hashes += '#'
        return f'{hashes} {text}'
    md = re.sub(r'^(#{1,6})\s+(.+)$', fix_heading, md, flags=re.M)

    # --- split into files ------------------------------------------------------------
    parts = re.split(r'^(?=# )', md, flags=re.M)
    front, topics = [], {}
    for part in parts:
        h = re.match(r'# (.+)', part)
        topic = h and re.match(r'Topic (\d)', h[1])
        if topic:
            topics[f'Topic {topic[1]}'] = part
        else:
            front.append(part)

    files = {}
    head = front[0]  # title page (before the first H1)
    rest = ''.join(front[1:])
    rest = re.sub(r'^# ', '## ', rest, flags=re.M)
    head = head.replace('**FUNDAMENTALS OF MUSIC THEORY**\n', '', 1)
    files['00-front-matter'] = '# Fundamentals of Music Theory\n\n' + head.strip() + '\n\n' + rest
    for key, topic in FILES[1:]:
        if topic not in topics:
            sys.exit(f'missing {topic}')
        files[key] = topics[topic]

    # --- ids: old pandoc id -> (file, site id) for cross-references ----------------------
    anchor = {}
    for key, text in files.items():
        seen = {}
        for line in text.split('\n'):
            m = re.match(r'(#{1,6}) (.+)$', line)
            if not m:
                continue
            t = plain(m[2])
            sid = github_slug(t, seen) if len(m[1]) > 1 else ''
            anchor.setdefault(pandoc_id(t), (key, sid))
            # also the docx's own (pre-rename) heading text
            for old, new in RENAME.items():
                if new == t:
                    anchor.setdefault(pandoc_id(old), (key, sid))
            num = re.match(r'\d\.\d\. (.+)', t)
            if num:
                anchor.setdefault(pandoc_id(num[1]), (key, sid))
            if m[1] == '#':
                anchor.setdefault(pandoc_id(t), (key, ''))

    def relink(key):
        def sub(m):
            target = anchor.get(m[2])
            if not target:
                print(f'  warning: unresolved link #{m[2]} in {key}', file=sys.stderr)
                return m[0]
            f, sid = target
            href = (f'{f}.md' if f != key else '') + (f'#{sid}' if sid else '')
            return f'[{m[1]}]({href or "#"})'
        return sub

    # --- images ---------------------------------------------------------------------------
    img_out = OUT / 'images'
    if img_out.exists():
        shutil.rmtree(img_out)
    img_out.mkdir(parents=True)
    for f in (tmp / 'media').iterdir():
        shutil.copy(f, img_out / f.name)
    # Display width (CSS px) of each figure in the Word file; the site uses it as max-width.
    sizes = json.loads((tmp / 'sizes.json').read_text())
    (img_out / 'sizes.json').write_text(json.dumps(dict(sorted(sizes.items(), key=lambda kv: int(re.sub(r'\D', '', kv[0]) or 0))), indent=1) + '\n')

    def fix_images(text):
        out, heading = [], ''
        for line in text.split('\n'):
            m = re.match(r'#{1,6} (.+)$', line)
            if m:
                heading = plain(m[1])
            def img(m):
                alt = m[1]
                if m[2].endswith('image1.png') and heading == 'Fundamentals of Music Theory':
                    alt = 'Cover of Fundamentals of Music Theory'
                elif not alt or re.match(r'https?://|page\d+image', alt):
                    alt = f'Figure: {heading}' if heading else 'Figure'
                return f'![{alt}](images/{Path(m[2]).name})'
            out.append(re.sub(r'!\[([^\]]*)\]\(\./media/([^)]+)\)', img, line))
        return '\n'.join(out)

    for key, text in files.items():
        text = re.sub(r'\[([^\]]+)\]\(#([^)]+)\)', relink(key), text)
        text = fix_images(text)
        text = re.sub(r'\n{3,}', '\n\n', text).strip() + '\n'
        (OUT / f'{key}.md').write_text(text)
        print(f'{key}.md: {len(text.split()):,} words, {text.count("](images/")} images')

    shutil.rmtree(tmp)


if __name__ == '__main__':
    main()
