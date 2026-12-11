# web

The website for both editions of *A Practical Approach to Understanding Music Theory*, in English and Simplified Chinese (Next.js 16 +
Fumadocs). See the [repository README](../README.md) for how to run it and how the content is built.

| Path | Purpose |
|---|---|
| `app/[lang]/(home)/page.tsx` | Landing page with the two editions |
| `app/[lang]/docs/` | Docs layout and pages for both editions |
| `components/mdx/` | Score player (alphaTab), piano, guitar, Mermaid figure, figure sizing |
| `scripts/sync-content.mjs` | `chapters*/` → `content/docs/{original,interactive}`, English `*.mdx` and Chinese `*.zh.mdx` (runs before `dev`/`build`) |
| `scripts/check-scores.mjs` | Validates the figure blocks in `chapters-v2/` (`pnpm check:scores`) |
| `scripts/copy-blocks.mjs` | Copies the figure blocks into `chapters-zh/` (`pnpm copy:blocks`) |
| `scripts/check-zh.mjs` | Checks `chapters-zh/` keeps the structure of `chapters-v2/` (`pnpm check:zh`) |
| `lib/i18n.ts`, `lib/labels.ts` | Languages (`en`, `zh`) and the components' interface text in each |
