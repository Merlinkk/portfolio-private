# Handoff: the Kioku blog post — finish & publish

> Context file for a Claude session working in this portfolio repo. The post
> is already ported and schema-correct; what remains is images, one link fix,
> and shipping. **Time-sensitive: this URL goes into a hackathon submission
> form (deadline Jul 5, 2026).**

## What this is

`src/content/writing/kioku-giving-my-ai-a-memory.md` — the build story of
**Kioku** (記憶), a persistent narrative-memory engine on Cognee that Anshul
built solo for the "Hangover Part AI" hackathon (WeMakeDevs × Cognee,
Jun 29 – Jul 5 2026). It doubles as his entry for the hackathon's **blog side
track** (prize: Keychron keyboard), so quality and correctness matter.

The canonical draft lives at `/home/anshul/Public/my-stuff/kioku/BLOG.md`;
the version here is that draft with portfolio frontmatter (title/description/
date/tags per `src/content/config.ts`). If the two diverge, the portfolio
copy is the publishing truth.

Expected URL once live: **https://anshuklk.tech/writing/kioku-giving-my-ai-a-memory**
(slug = filename; verify against how `src/pages/writing/` builds routes).

## What's left to do

1. **Fix the GitHub link (REQUIRED).** The closing paragraph links
   `https://github.com/anshulkp/kioku` — a guessed URL written before the
   repo was pushed. Ask Anshul for the real repo URL (or check
   `git remote -v` in `/home/anshul/Public/my-stuff/kioku`) and correct it.

2. **Screenshots (3).** The body contains three placeholders as HTML comments:
   - `<!-- screenshot: the desk — hero + stats + latest scenes (dark 'Archive' theme) -->`
   - `<!-- screenshot: continuity guard findings on the poisoned scene — severity cards with canon + src citations -->`
   - `<!-- screenshot: the memory graph — mira cluster selected, edge labels visible -->`

   The Kioku app runs locally from `/home/anshul/Public/my-stuff/kioku`
   (backend: `.venv/bin/uvicorn app.main:app --port 8000` from `backend/`;
   frontend: `npm run dev` from `frontend/`; → http://localhost:3000).
   Anshul can supply the screenshots if running the app is impractical.
   No images exist in this repo's content yet — establish the convention:
   `public/images/writing/kioku/*.png` (or webp), referenced as
   `![alt](/images/writing/kioku/desk.png)`. Descriptive alt text; keep files
   under ~300 KB each. Replace each comment with its image; if an image can't
   be produced in time, delete the comment rather than shipping it.

3. **House-style check, light touch.** Existing posts (`two-skins-one-site.md`)
   use lowercase titles and a plain, first-person voice. The Kioku post is
   longer-form and keeps normal sentence capitalization in the body — that's
   fine; do NOT rewrite the prose. Only check: headings render sensibly in the
   writing layout, tables/blockquotes styled, no widowed placeholder comments.

4. **Verify + ship.** `bun run build` (or `npm run build`) must pass; check
   the post page and the writing index locally (`astro dev`), confirm the RSS
   feed picks it up (@astrojs/rss is configured), then deploy however this
   site deploys (check README / recent deploy scripts). Hand back the final
   live URL — Anshul pastes it into the hackathon submission form.

## Facts you may need (so you don't have to guess)

- Kioku repo (local): `/home/anshul/Public/my-stuff/kioku` — README there is
  the product's own description if the post needs cross-checking.
- The claims in the post are real and verified this week: 3/5 violations
  caught pre-tuning with the control passing; 567 nodes / 2,669 edges;
  100/100 corpus files ingested; Gemini Flash Lite free tier (500 req/day,
  15 req/min) + local Fastembed; MCP server with 5 tools. Don't "improve"
  numbers — they're accurate.
- AI assistance is disclosed in the post's closing line — a hackathon rule.
  Keep it.

## Do not

- Don't rewrite the post's voice or structure (it's final, human-approved).
- Don't touch anything else in this portfolio repo beyond images/config
  needed to publish this post.
- Don't publish with the guessed GitHub URL still in place.
