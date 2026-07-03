# namishh.com — "The Indie-Web Personal Site"

**Type:** Personal site + blog, handmade indie-web aesthetic (built with actix)
**Screenshots:** `screenshots/namishh-viewport.png`, `screenshots/namishh-full.png`

## Layout
- **Left file-tree sidebar** (dark panel, slightly lighter than content bg): collapsible `> blog`, `> journal`, `> notes`, `> poems` — content types as directories.
- **Center column** (~640px): pixel-avatar + name header with inline nav (art / projects / theme / search) on one row; then plain prose intro.
- **Top-right:** pixel-grid animation widget (Game-of-Life-style) — pure personality, no function.
- Single scroll page: intro → badges → art banner → project cards → project link-list → friends → webrings → footer.

## Signature elements
- **All-lowercase voice** everywhere — casual, deliberate identity ("hey there 👋 ! i like nixos, neovim and minimalism.").
- **Underlined inline links as the only emphasis** — no buttons, no color links; dotted-underline text on hover.
- **88×31 pixel badges** (retro web buttons: friends' sites, "made with aseprite", neovim…) — the classic indie-web artifact.
- **Webring links** (uni webring, threadlocked: prev/ring/next) + friends' avatar row — community as a design element.
- Project cards: large screenshot, lowercase title, one-line description. Then *more* projects as a plain underlined link-list — hierarchy by imagery, not uniform cards.
- Footer: "made out of ❤️ and boredom / built with actix".

## Tokens
| Token | Value |
|---|---|
| Font | Inter, 16px everywhere — no display sizes at all |
| Bg | `oklch(0.145 0 0)` ≈ `#0f0f0f` near-black, pure neutral |
| Sidebar bg | slightly lighter panel `#1a1a1a`-ish |
| Body text | `oklch(0.708)` ≈ `#a8a8a8`; links `oklch(0.922)` ≈ `#e8e8e8` |
| Accent | none — grayscale + image color only |
| Motion | pixel-grid widget; hover underline transitions |

## What to steal
- **Flat type scale as a stance**: no hero, no display text — the *content* is the interface. Strong counterweight to sujshrest's giant hero.
- File-tree sidebar mapping content types (blog / journal / notes / poems) — pairs perfectly with brainspace's garden idea.
- One small generative/pixel widget for life and personality.
- Badges, webrings, friends row — human-internet warmth that big-tech portfolios never have.
- Grayscale-plus-imagery: let project screenshots and art be the only color.

## What to avoid
- Zero visual hierarchy makes skimming hard; needs at least a modest type scale for a blog.
- Grayscale-only can read as unfinished if content imagery is sparse.
