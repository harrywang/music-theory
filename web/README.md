# web

The website for *A Practical Approach to Understanding Music Theory*, in English and Simplified Chinese (Next.js 16 +
Fumadocs). See the [repository README](../README.md) for how to run it and how the content is built.

| Path | Purpose |
|---|---|
| `app/[lang]/(home)/page.tsx` | Landing page |
| `app/[lang]/docs/` | Docs layout and chapter pages |
| `components/mdx/figure.tsx` | Shows each figure at its printed width |
| `scripts/sync-content.mjs` | `chapters/` and `chapters-zh/` → `content/docs`, English `*.mdx` and Chinese `*.zh.mdx` (runs before `dev`/`build`) |
| `scripts/check-zh.mjs` | Checks `chapters-zh/` keeps the structure of `chapters/` (`pnpm check:zh`) |
| `lib/i18n.ts`, `lib/labels.ts` | Languages (`en`, `zh`) and the components' interface text in each |
