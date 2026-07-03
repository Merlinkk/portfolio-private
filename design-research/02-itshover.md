# itshover.com/icons — "The Mono Terminal Aesthetic"

**Type:** Product/library site (animated icon collection for shadcn)
**Screenshot:** `screenshots/itshover-viewport.png`

## Layout
- Classic top navbar: logo left, links center-left, stats/social/theme/search right. Search shows `Ctrl+K` hint chip.
- Hero split: left = statement + description; right = terminal-style install card.
- Below: full-width search input, then a dense responsive grid of icon cards (6-up at 1440px).
- Long page (8400px) — the grid IS the content.

## Signature elements
- **Monospace everything**: Geist Mono is the body, heading, and button font. Instantly gives a "built by a terminal person" identity without being a terminal cosplay.
- **Two-tone headline**: "static icons ~feel dead now~" — black + orange, with the orange in a lighter weight. Selective color inside a sentence.
- **Terminal install card**: tab row (npm/pnpm/yarn/bun) + macOS traffic-light dots + `$` prompt line. Decorative but functional.
- **Icon hover cards**: bordered rounded cards; hovering plays the icon's animation; copy + CLI buttons appear in card footer. The interaction is the product demo.
- Warm radial glow in the top-right corner of the hero — barely-there atmosphere on a white page.
- Inline pill-link ("motion →") with soft accent background.

## Tokens
| Token | Value |
|---|---|
| Font | Geist Mono everywhere; JetBrains Mono declared for code |
| Light bg | white, text near-black `#141414`-ish |
| Dark theme | bg `#121113`, fg `#c1c1c1`, muted `#222`, border `#222` |
| Accent | `#e78a53` (warm orange) — same in both themes |
| Radius | 0.75rem |
| Grays | muted-fg `#888`, accent-surface `#333` |

## What to steal
- **Mono-as-identity** typography (or mono for UI labels/headings with a readable body face).
- The warm orange accent on near-neutral base — distinctive vs. the usual blue/violet.
- Terminal card with tabs + traffic lights as a decorative motif (great for a dev portfolio "now playing / stack / install" widget).
- Ctrl+K search affordance.
- Cards whose hover state *demonstrates* something rather than just highlighting.

## What to avoid
- All-mono body text at 18px hurts long-form reading — fine for a tool site, wrong for blog articles.
