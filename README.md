# anshuklk.tech

Personal portfolio + blog + notes garden. Astro 5, bun, zero-framework islands,
two switchable skins (lab notebook / catppuccin garden).

```sh
bun install
bun run dev       # local dev at :4321
bun run build     # static build into dist/
bun run preview   # serve the built site
```

## where to change what

| Content | File |
|---|---|
| Hero headline, bio bullets, stack list | `src/pages/index.astro` |
| Name/handle in sidebar, social links, footer badges, webring | `src/layouts/Base.astro` |
| Projects (all of them) | `src/data/projects.ts` |
| Blog posts | `src/content/writing/*.md` (one file per post; `draft: true` hides a post) |
| Garden notes | `src/content/notes/*.md` (link between them with `[[filename]]`) |
| Colophon text | `src/pages/colophon.astro` |
| Heatmap (currently seeded sample data) | `src/components/Heatmap.astro` |
| Site URL (canonical + RSS) | `astro.config.mjs` → `site` |
| Colors / skins / all styling | `src/styles/global.css` (CSS variables at the top) |
| Fonts | `public/fonts/` + `@font-face` in `global.css` |

## post frontmatter

```yaml
---
title: my post title
description: one-line summary shown in lists
date: 2026-07-03
tags: [meta, astro]
draft: true   # optional — hides it everywhere
---
```

## note frontmatter

```yaml
---
title: note-title
tended: 2026-07-03
summary: one-liner for the card view
---
```

Notes support `[[wikilinks]]`; backlinks are computed at build time
(`src/lib/garden.ts` + `src/lib/remark-wikilinks.mjs`).

## still stubbed

- Webring links in the footer (`Base.astro`) point to `#`.
- Heatmap shows generated sample data (the caption admits it).
- Four example blog posts sit in `src/content/writing/` with `draft: true` — delete when no longer useful.
- Project links point at the GitHub profile until each project has a repo/live URL.

Design research and the original HTML mockup live in `design-research/`.
