# Portfolio Audit And Future Context

This document summarizes an investigation of the current Astro portfolio in this repo and cross-references it with data from an older portfolio data object. It is intended as context for future work with Claude, Gemini, Codex, or another coding assistant.

No changes were requested as part of the investigation. The goal was to understand what exists, what is real, what is placeholder/demo content, and how the old portfolio data can be used later.

## Project Context

This repo is a personal portfolio for Anshul Kashyap.

Current stack:

- Astro 5 static site
- Bun
- Markdown content collections
- CSS custom-property driven themes/skins
- No frontend framework runtime
- Small progressive enhancement scripts for theme switching, command palette, tag filtering, and decorative widgets

Primary files:

- `src/pages/index.astro` - homepage, hero, writing/notes/projects/stack/activity sections
- `src/layouts/Base.astro` - shell, sidebar, social links, footer, command palette, theme/skin switcher
- `src/data/projects.ts` - current project list
- `src/content/writing/*.md` - writing posts
- `src/content/notes/*.md` - garden notes
- `src/content.config.ts` - content schemas
- `src/lib/garden.ts` - build-time backlink graph
- `src/lib/remark-wikilinks.mjs` - wikilink markdown transform
- `src/components/Heatmap.astro` - generated sample contribution heatmap
- `src/components/LifeWidget.astro` - decorative Game of Life widget
- `src/styles/global.css` - full design system and styling

## Current Site Shape

The current portfolio is not a traditional resume site. It is closer to a polished editorial personal site with:

- sidebar filesystem-style navigation
- homepage hero
- writing index
- notes garden
- projects list
- stack pills
- activity heatmap
- command palette
- two visual skins
- light/dark mode
- decorative SVG system
- colophon
- RSS feed

The site has a strong design identity and real technical foundation. The biggest gap is data depth: project proof, case studies, real links, resume-style experience, and education are not yet fully surfaced.

## What Is Real

These parts are real, functional, and reusable:

- Astro static build setup
- content collections for writing and notes
- markdown rendering
- `/writing/` listing and post pages
- `/notes/` listing and note pages
- Obsidian-style `[[wikilinks]]`
- build-time backlinks
- command palette with keyboard shortcut
- theme and skin persistence via `localStorage`
- project rendering from `src/data/projects.ts`
- RSS route
- colophon page
- responsive sidebar/shell layout
- custom decorative SVG components
- Game of Life decorative widget
- CSS-variable theme system

## Real Personal Data Already Present

These details from the older portfolio data are already represented in some form:

- Name: Anshul Kashyap
- Title: full-stack developer
- Location: India
- Email: `anshulkashyap2504@gmail.com`
- GitHub: `Merlinkk`
- X/Twitter: `Anshulkpdev`
- LinkedIn: `anshulkdev`
- Chitkara University / Kalvium education mention
- Lowe's India internship mention
- Freelance landing page/full-stack work
- ChatMate finalist mention
- Sahayog finalist mention
- Tech stack list
- Seven projects from the old portfolio data

## What Is Placeholder Or Just For Show

These parts are currently placeholder, decorative, sample, or incomplete:

- `src/components/Heatmap.astro`
  - Uses seeded generated data.
  - Caption says: "sample data for now".
  - This is not real GitHub/activity data.

- Footer webring links in `src/layouts/Base.astro`
  - Links point to `#`.
  - Labels include `uni webring` and `threadlocked`.
  - These are decorative placeholders unless real webring URLs are added.

- Footer badges in `src/layouts/Base.astro`
  - Badges are decorative text spans.
  - They are not linked to real badge pages, networks, or external references.

- Project links in `src/data/projects.ts`
  - Most project `href` values point to the generic GitHub profile.
  - Only `eternia's labyrinth` has a specific repo link.

- Draft writing posts
  - Several posts are explicitly sample drafts with `draft: true`.
  - They are hidden from the live site.
  - They should be replaced, finished, or deleted later.

Draft/sample posts:

- `src/content/writing/making-ppc-dashboards-feel-instant.md`
- `src/content/writing/query-planners-reluctantly.md`
- `src/content/writing/the-88x31-button.md`
- `src/content/writing/why-my-heatmap-is-honest.md`

Live writing posts:

- `src/content/writing/two-skins-one-site.md`
- `src/content/writing/wikilinks-at-build-time.md`

Notes are real markdown pages, but currently they are mostly meta/dev notes about this site rather than broader personal knowledge/work notes.

## Old Portfolio Data Not Fully Used

The older portfolio data included richer resume/profile content that the current site does not expose yet:

- phone number
- avatar/profile photo
- dedicated About section
- dedicated Experience section
- dedicated Education section
- richer project technologies
- project status
- project role
- project features
- project challenges
- project outcomes
- project long descriptions
- project live links
- project GitHub links
- project images
- tech stack icons and colors

Important note: not all of this should necessarily be public. The phone number should probably remain private unless intentionally published.

## Project Cross-Reference

The current project list covers all seven projects from the old data, but in much simpler form.

### chatmate

Current:

- present
- featured
- description mentions HackIndia 2024 finalist
- link points to generic GitHub profile

Old data had:

- long description
- status
- technologies
- features
- role
- challenges
- outcome
- image path
- empty live/github TODO fields

### sahayog

Current:

- present
- featured
- description mentions Smart India Hackathon 2024 finalist
- link points to generic GitHub profile

Old data had:

- long description
- status
- technologies
- features
- role
- challenges
- outcome
- image path
- empty live/github TODO fields

### saral

Current:

- present
- short description
- link points to generic GitHub profile

Old data had:

- long description
- status
- technologies
- features
- role
- challenges
- outcome
- image path
- empty live/github TODO fields

### serflow

Current:

- present
- short description
- in-progress mention
- link points to generic GitHub profile

Old data had:

- long description
- status
- technologies
- features
- role
- challenges
- outcome
- image path
- empty live/github TODO fields

### eternia's labyrinth

Current:

- present
- has a specific GitHub repo link: `https://github.com/Merlinkk/Eternias-labyrinth`

Old data had:

- long description
- status
- technologies
- features
- role
- challenges
- outcome
- image path
- GitHub link

### nest

Current:

- present
- marked as freelance in description
- link points to generic GitHub profile

Old data had:

- long description
- technologies
- features
- role
- challenges
- claimed outcome
- image path
- empty live/github TODO fields

### svaasthya

Current:

- present
- marked as freelance in description
- link points to generic GitHub profile

Old data had:

- long description
- technologies
- features
- role
- challenges
- claimed outcome
- image path
- empty live/github TODO fields

## Current Project Data Limitation

Current `Project` type in `src/data/projects.ts` only supports:

```ts
export interface Project {
  name: string;
  description: string;
  href: string;
  featured?: boolean;
  thumb?: 1 | 2;
  glyph?: string;
}
```

This is enough for the current compact project list, but not enough for serious case studies or proof-of-work pages.

If expanding the portfolio later, consider adding:

```ts
slug: string;
status: 'completed' | 'in-progress' | 'archived';
role: string;
technologies: string[];
features: string[];
challenges: string[];
outcome?: string;
github?: string;
live?: string;
image?: string;
longDescription?: string;
featured?: boolean;
```

## Recommended Future Uses

Highest-impact improvements:

1. Add real project URLs.
   Replace generic GitHub profile links with actual repo URLs, live demos, or internal case-study pages.

2. Expand `src/data/projects.ts`.
   Bring over the useful old project data: technologies, role, status, outcomes, features, challenges.

3. Add project detail pages.
   Create routes like `/projects/chatmate/`, `/projects/sahayog/`, etc.
   These pages can use the old long descriptions and case-study fields.

4. Add a quiet About or Resume page.
   The old `experience` and `education` arrays are good starting data.
   Keep the design editorial and restrained rather than making it a corporate resume page.

5. Replace the fake heatmap.
   Options:
   - connect to real GitHub contribution data at build time
   - show manually curated shipping/activity data
   - remove the heatmap if real data is not worth maintaining

6. Clean up writing content.
   Finish or delete the sample draft posts.
   Keep the two live meta posts if they support the site's identity.

7. Expand the notes garden.
   Current notes are useful but mostly site-internal. Add real notes about systems, product decisions, project learnings, or engineering logs.

8. Decide whether to expose phone/avatar.
   Phone should likely stay private.
   Avatar/profile photo can be added if it fits the visual direction.

## Suggested Prompt For Future AI Work

Use this prompt with Claude, Gemini, or another model:

```text
You are working on my Astro portfolio repo. Read PORTFOLIO_AUDIT.md first, then inspect the current code before making changes.

The site is an editorial personal portfolio/garden, not a generic resume template. Preserve the existing layout, typography, sidebar, and visual identity. Do not redesign the site unless explicitly asked.

The highest priority is to make the portfolio more truthful and useful by replacing placeholders with real data and using the richer old portfolio data where appropriate.

Known placeholder areas:
- generated sample heatmap
- footer webring links
- decorative footer badges
- generic project links
- draft sample writing posts

Likely next task:
- expand project data and create project detail pages using the old project data
- or add an About/Resume page from the old experience and education data

Constraints:
- Keep the current Astro architecture.
- Prefer markdown/content collections or typed data files.
- Keep changes scoped.
- Do not add heavy client-side frameworks.
- Keep visual changes restrained and consistent with the current editorial/Japanese-print-inspired direction.
```

## Bottom Line

The current portfolio has a strong design system and real technical foundation. It feels polished, personal, and distinctive.

The biggest gap is not design. The biggest gap is evidence: real project links, richer project details, experience/education data, and real activity data. The old portfolio data is useful mostly as source material for project case studies and a resume/about layer.
