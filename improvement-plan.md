# Improvement plan

Date: 2026-12-17. Status: investigation only, no code changed.

## 0. Why the site feels static (root cause)

Motion 15.0.2 is installed and used in `src/lib/island.ts`, `src/lib/home-motion.ts` and `src/lib/project-motion.ts`. Animation is possible.

On this machine, Chrome reports `prefers-reduced-motion: reduce` = `true`. If Settings > Accessibility > Visual effects > Animation effects is off, Windows sends this value.

The code treats that flag as "no motion at all":

- `src/styles/global.css` sets `transition: none !important; animation: none !important` on every element.
- Every Motion call in `island.ts` and `home-motion.ts` checks `reducedMotion.matches` and jumps to the end state.
- The homepage intro also plays only once per browser session (`sessionStorage` key `intro-seen`).

So the island width jumps, hover has no easing, and the hero has no entrance. Previous agents tested with reduced motion off, which is why they saw motion and you do not.

Done (2026-12-17): the site ignores the OS setting. You decided this.

- `src/lib/motion.ts` pins Motion's internal reduced-motion state to off, and `reducedMotion` never matches.
- All `prefers-reduced-motion` CSS rules and inline checks are gone.

## Done on 2026-12-17

- Navbar: the AK mark is gone and "Resume" is a text link. On desktop the full pill is always open. Phones keep the compact label, and below 420 px the Resume link is hidden (search still has it).
- "Résumé" is now "Resume" in all text. URLs did not change.
- Smooth scroll: Lenis in `src/lib/smooth-scroll.ts`. Anchors stop 100 px below the top. The search list scrolls natively.
- Home: the original hero stays (dot grid, centered name, floating widgets). Below it, projects are a list in the same row style as Writing.
- Projects page: the same list (`src/components/ProjectList.astro`). The diagrams stay on the case study pages. `ProjectFeature.astro` is deleted.
- Smaller `h1` site-wide. Both resume buttons are outlined. The footer shows the local time in India.

## Open: fonts

Try the faces on these sites before you pick one. Type your own name in the tester.

1. Geist, Geist Mono and Geist Pixel: https://vercel.com/font (Geist Pixel has five styles: Square, Grid, Circle, Triangle and Line). This set is the closest match to the reference.
2. Departure Mono, a pixel monospace: https://departuremono.com. Pair it with Geist or Inter for body text.
3. Space Grotesk and Space Mono: https://fonts.google.com/specimen/Space+Grotesk. Retro-tech, no pixels.
4. IBM Plex Sans and IBM Plex Mono: https://fonts.google.com/specimen/IBM+Plex+Sans. Calm, engineering feel.
5. Pixelify Sans or Silkscreen: https://fonts.google.com/specimen/Pixelify+Sans. Louder pixel faces, for headings only.

All of these use the SIL Open Font License, so you can self-host them.
