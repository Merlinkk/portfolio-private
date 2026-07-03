# Synthesis — The Blend for Anshul's Portfolio + Blog

Seven pages analyzed, six distinct philosophies. They split cleanly into three camps:

| Camp | Sites | Core idea |
|---|---|---|
| **Statement** | sujshrest, dhravya | One sentence about you, lots of air, one color accent |
| **Library** | ajratnam-anime, 4ster, brainspace | Content as a filterable, linked database |
| **Handmade** | namishh, itshover | Identity through texture: mono type, pixels, badges, hover play |

The unique blend: **a statement site that opens into a library, finished with handmade details.** None of the seven does all three.

---

## Recommended direction: "Lab Notebook"

A personal site that reads like a well-kept engineer's notebook — editorial calm on the surface, database underneath, indie-web warmth in the margins.

### Structure (dhravya × namishh × brainspace)
- **Slim fixed left rail** (dhravya's execution) but with namishh's file-tree semantics:
  `~/` home · `writing/` · `notes/` · `projects/` · `stuff/` — content types as directories, mono labels, collapsible on article pages.
- Home = statement hero **plus immediate content** (4ster's lesson: never an empty viewport):
  1. Statement headline with 2 colored keywords (dhravya)
  2. Bullet-point bio with squiggly-underline links (dhravya)
  3. `WRITING` — latest 5, title-left/date-right hairline rows
  4. `PROJECTS` — 2 image cards (namishh) + underlined link-list for the rest
  5. Footer: badges row, webring/friends, "built with ..." (namishh)

### Typography (itshover × dhravya)
- **Two-font system, mono as seasoning, not the meal:**
  - UI/labels/meta/code: **Geist Mono** or JetBrains Mono — nav items, section labels (`## writing/`), dates, tag pills, filter chips.
  - Display + body: a grotesk with character — **Hanken Grotesk** or Schibsted Grotesk. H1 ~48–56px/700 with tight tracking (sujshrest's tightness at dhravya's scale).
- Small-caps/mono section labels instead of big H2s on index pages.

### Color
- **Light:** warm off-white `#fbfbf9`, ink `#15171c`, body gray `#5c6669` (unanimous across dhravya/brainspace/ajratnam — this is the right base).
- **Dark (default):** layered near-blacks, not flat: `#101012` canvas → `#161618` panels → `#1e1e21` cards (ajratnam's 3-tier elevation).
- **One accent: warm orange `#e78a53`** (itshover). It's the most distinctive option in the set — everyone else is blue/teal/violet. Used for: colored keywords in the hero, active states, left-borders on post rows, link hovers. Optional secondary: desaturated sky for visited/secondary states (nod to Catppuccin without adopting it wholesale).
- Sujshrest's **dotted-grid texture** on the hero canvas only, at ~4% opacity.

### Blog & notes (4ster × ajratnam × brainspace)
- **Writing index**: 4ster's row anatomy — accent left-border on hover, title, one-line description, date, mono tag pills — with ajratnam's **filter pills with live counts** (`all (23)` `systems (8)` `rants (4)`) and a search field. Ctrl+K command palette (itshover).
- **Two content tiers**: `writing/` (polished posts) and `notes/` (garden). Notes get brainspace's machinery: wikilinks with tinted-chip styling, **backlinks panel**, "linked from" — and article pages get a right-rail ToC with scroll highlighting. Skip the graph view v1; it's the most work for the least reading value (add later as a toy page).
- Article pages: single ~700px column, brainspace's bookish reading comfort, Obsidian-style callouts.

### Personality layer (namishh × dhravya × ajratnam)
- GitHub-style contribution heatmap in accent orange, self-aware caption (dhravya).
- One small pixel/generative widget in the hero corner (namishh's game-of-life).
- 88×31 badges + webring/friends row in the footer (namishh).
- One "database" fun page — media list/music/reading — with the full ajratnam filter treatment (`stuff/`).
- Guestbook (dhravya) — optional v2.
- Hover states that *do* something (itshover): project cards play a preview, icons animate.

### Motion
- Restrained: 150–200ms ease on hovers; underline draw-ins; heatmap cells fade in on scroll; pixel widget ticks slowly. No scroll-jacking, no page-load theatrics.

---

## Alternate flavors (same skeleton, different skin)

1. **"Terminal Editorial"** — lean harder into itshover: all-mono headings, terminal card motif for the stack/now section, traffic-light chrome on code blocks. Riskier, nerdier.
2. **"Catppuccin Garden"** — sujshrest's Mocha palette (`#181825`/`#cdd6f4`/mauve `#cba6f7`) over the same structure, softer and rounder (0.35rem radii), gradient name in the hero. Cozier, more anime-adjacent.

## Open questions for Anshul
- Dark-first or light-first default?
- Orange accent vs. Catppuccin mauve vs. teal?
- Is a `notes/` garden tier realistic for your writing habits, or blog-only v1?
- Stack preference (Astro is the natural fit for this shape; Next.js also fine)?
