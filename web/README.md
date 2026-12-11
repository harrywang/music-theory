# web

The website for every book in `../books`, in English and Simplified Chinese (Next.js 16 + Fumadocs). See the
[repository README](../README.md) for how to run it, how the content is built and how to add a book.

| Path | Purpose |
|---|---|
| `app/[lang]/(home)/page.tsx` | Landing page: a card for each book, with its two editions |
| `app/[lang]/docs/[book]/` | One book's layout (its own sidebar and edition switcher) and pages |
| `components/mdx/` | Score player (alphaTab), piano, guitar, Mermaid figure, video card, transcript, figure sizing |
| `lib/books.ts` | The books, read from the generated `content/books.json` |
| `scripts/books.mjs` | Finds the books in `../books` and their editions, for the scripts below |
| `scripts/sync-content.mjs` | `books/*/chapters*/` → `content/docs/<book>/{original,interactive}`, English `*.mdx` and Chinese `*.zh.mdx`, plus `content/books.json` (runs before `dev`/`build`) |
| `scripts/check-scores.mjs` | Validates every book's figure blocks (`pnpm check:scores`) |
| `scripts/copy-blocks.mjs` | Copies the figure blocks into the Chinese chapters (`pnpm copy:blocks`) |
| `scripts/check-zh.mjs` | Checks each `chapters-zh/` keeps the structure of its source (`pnpm check:zh`) |
| `next.config.mjs` | Redirects from Fundamentals' old addresses (`/docs/original/...`, `/docs/interactive/...`) |
| `lib/i18n.ts`, `lib/labels.ts` | Languages (`en`, `zh`) and the components' interface text in each |
