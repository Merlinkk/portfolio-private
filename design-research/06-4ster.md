# 4ster.dev — "The Focused Blog Home"

**Type:** Developer blog + intro, single column, dark
**Screenshot:** `screenshots/4ster-viewport.png`

## Layout
- Top navbar: wordmark `✰λster✰` (lambda-as-a, star glyphs) left; right side has icon+label button-cards (Link Tree / Projects / Support Me) — soft dark buttons with borders.
- Single centered column (~900px). Intro row: rounded-square avatar + paragraph with inline highlighted links.
- `Projects` and `Blog Posts` as H2 sections divided by hairlines — the homepage IS the blog index.

## Signature elements
- **Post list items**: teal left-border rule, title (teal link), one-line description, date, then a row of small tag pills (`rant` `github` `issue` `developer-experience`). Language badge (`EN`) floats right.
- **Language filter chips**: `English 🇬🇧 (4)` / `Español 🇪🇸 (1)` with counts — same count-pill pattern as the anime page.
- Inline links colored teal at multiple brightness levels; name in bold near-white — emphasis via color temperature, not underlines.
- Unicode/ASCII personality in the wordmark itself — zero-cost branding.

## Tokens
| Token | Value |
|---|---|
| Font | system ui-sans stack (no webfont) |
| Bg | `#0f1419` (dark slate w/ blue-green cast) |
| Text | `#dce8ea` at 80–100% opacity |
| Accent | teal `#3d8c7e` (H2s ~`#3d8c7e`, links lighter) |
| Buttons | dark surface + 1px lighter border, rounded ~8px |
| Post accent | 3px teal left border on list items |

## What to steal
- The **post list anatomy**: left-accent border, title/description/date stack, tag pills. Best blog-index item pattern in the whole set.
- Homepage = brief intro + real content lists immediately (opposite failure mode of the empty hero).
- Count-badge filter chips for post categories/languages.
- Icon+label bordered button-cards for top-level actions.

## What to avoid
- System-font-only + one accent color leaves little brand memory; needs a stronger typographic identity.
