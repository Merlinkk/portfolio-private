# ngpal.github.io/brainspace — "The Digital Garden"

**Type:** Quartz-generated digital garden (Obsidian-notes-as-website)
**Screenshot:** `screenshots/brainspace-viewport.png`

## Layout — the three-column knowledge layout
- **Left sidebar:** site name (🧠 BrainSpace), search box, theme toggle, "Recent Writing" list (title + date + `#tag` chips), collapsible Explorer tree (More of Me / Projects).
- **Center:** article column ~790px wide. Title → "date · N min read" meta → prose.
- **Right rail:** interactive **Graph View** (force-directed node graph of note links), collapsible Table of Contents with current-section highlighting (grayed future sections), and **Backlinks** panel.

## Signature elements
- **Graph view** — the iconic digital-garden artifact; shows the notes network, expandable to fullscreen.
- **Backlinks + wikilinks**: notes reference each other; `Glide` appears as a highlighted-chip inline link (`[[wikilink]]` style with tinted background).
- **Recent writing with tag chips** in the sidebar — the blog index lives in navigation, not on a page.
- Obsidian-style **callouts** (note/tip/warning/quote… full icon set in CSS vars).
- Voice-forward prose ("a mix between a developer's lab notebook and an overly enthusiastic TED Talk").

## Tokens
| Token | Value |
|---|---|
| Heading font | Schibsted Grotesk 700 |
| Body font | Source Sans Pro |
| Code font | IBM Plex Mono |
| Light bg | `#faf8f8` (warm off-white), text `#2b2b2b` / `#4e4e4e` |
| Link color | `#284b63` (desaturated navy) |
| Dark theme | bg `#161618`, text `#ebebec`/`#d4d4d4`, secondary `#7b97aa`, tertiary `#84a59d` |
| Wikilink highlight | `#8f9fa926`; text highlight `#b3aa0288` |

## What to steal
- **Notes vs. polished posts as separate content types** — a garden section for rough notes alongside the blog.
- Backlinks/related-notes panel on articles ("linked from…").
- ToC with scroll-position highlighting in a right rail.
- Muted, bookish palette for *reading* surfaces: warm off-white, desaturated navy links — genuinely comfortable long-form reading.
- Tag chips + dates in a compact recent-writing list.

## What to avoid
- Full three-column chrome on every page is heavy; reserve the right rail for article pages, collapse elsewhere.
- Default-theme look — Quartz sites read as templates; the *patterns* are the value, not the skin.
