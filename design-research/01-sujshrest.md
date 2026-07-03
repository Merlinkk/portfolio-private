# sujshrest.dev — "The Statement Hero"

**Type:** App-like single-viewport portfolio (no scroll on home; menu-driven navigation)
**Screenshot:** `screenshots/sujshrest-viewport.png`, `screenshots/sujshrest-full.png`

## Layout
- Fullscreen hero, exactly 100vh — page height equals viewport (900px). Navigation happens through a 9-dot grid menu (top-left), not scrolling.
- Content block sits left-of-center at ~34% from the left, vertically centered.
- Vertical social rail on the right edge: thin vertical rule → LinkedIn / mail / Discord / GitHub icons → rule. Elegant, out of the way.
- Dark/light toggle bottom-left (moon icon), floating alone.

## Signature elements
- **Dotted grid background** — a subtle dot matrix across the whole canvas gives texture to an otherwise empty page. This is the thing you notice first.
- **Massive display type**: "Hi. / I am Sujal." at 87px/700, tight letter-spacing (−2.2px), tight line-height (1.0).
- **Gradient name accent**: "Sujal." rendered in a purple→pink gradient against otherwise pure-black text. Single point of color on the page.
- Sub-line in a light-weight font at normal size — huge weight contrast against the display type.

## Tokens
| Token | Value |
|---|---|
| Display font | Outfit (700, letter-spacing −0.025em) |
| Secondary font | Pontano Sans (200) |
| Light bg | white + near-black text (`lab(2.86 …)` ≈ #0a0a0a) |
| Dark theme | Catppuccin Mocha: bg `#181825`, fg `#cdd6f4`, primary `#cba6f7` (mauve), accent `#89dceb` (sky) |
| Radius | 0.35rem |
| Fonts declared in vars | Montserrat (sans), Fira Code (mono) |

## What to steal
- The **confidence of emptiness**: one message, huge type, one color accent, nothing else above the fold.
- Dotted-grid canvas texture.
- Vertical social rail with rules.
- Catppuccin Mocha as a ready-made, developer-culture dark palette.

## What to avoid
- Zero content above the fold means zero information scent — visitors must hunt through the dot menu. A portfolio+blog needs visible pathways to writing/projects.
