# ajratnam.github.io/anime — "The Media Library Page"

**Type:** Personal-blog subpage acting as a filterable content database (Hexo-based blog, anime/manga tracker)
**Screenshot:** `screenshots/ajratnam-anime-viewport.png`

## Layout
- Warm gradient navbar (peach→lavender tint) with avatar + blog name left; icon-labeled nav (HOME / ANIME / RESUME / ARCHIVES / ABOUT ME) with active-page underline; search icon right.
- Content in a single elevated white card (rounded ~14px, soft shadow) on a subtle background.
- Inside the card: H1 → callout note → segmented control (Anime | Manga) → filter row → poster grid.

## Signature elements
- **The filter system** — this page is a UI pattern, not a decoration:
  - Segmented toggle for content type (active = filled crimson pill).
  - Status pills with live counts: `Completed (351)` `Watching (94)` `Planning (324)` — active pill gets outline treatment.
  - Sort dropdown ("Last Updated"), direction button, and search field on the same row.
- **Poster cards**: 6-up grid, media-type badge (TV/ONA/MOVIE) top-right, bottom gradient scrim with title + episode count. Circular reveal animation on some covers.
- **Callout bar**: left crimson border + tinted background for a personal note. Classic blog-callout done cleanly.
- Floating music player (bottom-left) and settings gear (bottom-right).

## Tokens
| Token | Value |
|---|---|
| Font | Geist Variable; H1 51px/650 |
| Accent | crimson `#a31f34` (MIT red), selection `#be243c` |
| Light text | `#343a3c` headings, `#5c6669` body |
| Dark theme vars | bg `#202124` / `#242529` / `#292b2f` layers, text `#d2d2d7` |
| Rainbow progress bar | gradient 45° red→orange→yellow→green→cyan→blue→magenta (pjax loading) |
| Callout colors | full set of note-* tinted backgrounds (blue/red/cyan/green/yellow/purple…) |

## What to steal
- **Filterable card-grid pattern** for the blog index and/or projects page: type tabs + status/tag pills with counts + sort + search. This makes a content-heavy site feel like an app.
- Count badges on filter pills — honest, informative, satisfying.
- Poster-style cards with badge + gradient scrim for projects with imagery.
- Layered dark bg (3 elevation tints) rather than one flat black.
- A "fun personal database" page (anime list, books, music) as a personality section — memorable in a way About pages aren't.

## What to avoid
- The chrome (music player + settings + heavy nav) is busy; steal the patterns, not the density.
