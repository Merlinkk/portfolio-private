---
title: one palette, two modes
description: how this site switches between light and dark with CSS variables
date: 2026-07-03
tags: [meta, design]
---

The palette started with the jade of a koi pond. On charcoal, bright mint stands out. On a chalk background, the same mint disappears. I use a deeper jade there and pair it with wisteria in both modes.

The sun and moon button sets a `data-mode` attribute on `<html>` and writes your
choice to localStorage; an inline script applies it before first paint so there's
no flash. Everything downstream — the heatmap, the pixel widget, the filter pills,
even the generative project thumbnails — reads the same variables, so the entire
site re-tints from one attribute.

```css
[data-mode='light'] {
  --canvas: #fafafa;
  --accent: #00705c;
  --pop: #7252b4;
  /* ...and the rest is just CSS doing its job */
}
```

The same components use these colors in both modes.
