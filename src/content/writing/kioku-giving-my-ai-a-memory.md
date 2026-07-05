---
title: i gave my ai co-writer amnesia for a year. then i built it a memory.
description: building kioku — a persistent memory layer for long-form storytelling, on cognee, in one hackathon week
date: 2026-07-05
tags: [ai, systems, hackathon]
---

## The confession

I write a My Hero Academia fanfic. There, I said it.

It started the way these things always start. You watch a show, you love it, and somewhere in the back of your head a question sets up camp and refuses to leave: *what if.* What if there were one more student in Class 1-A? What if she wasn't what she seemed? Mine is a girl named Mira who looks like a quiet kid with a weird mass-density quirk and is actually something a lot stranger and a lot more dangerous, hiding it behind twelve crystalline rings she forged out of her own blood.

I'm a software engineer, not a novelist. So I did what any of us would do in 2026: I sat down with Claude and started writing it together. Fifty-five scenes later, somewhere around eighty thousand words, I had a real story. I also had a real problem.

## The wall every AI writer hits

Here is what nobody tells you about writing long-form fiction with an AI. The model is brilliant for about one scene. Then you open a fresh session and it has the memory of a goldfish.

"Write a scene where Bakugo confronts Mira."

Sure. And the AI cheerfully writes Bakugo acting like they're old friends, except they aren't — he distrusts her, trust sits at about a 3 out of 10, and the whole point of their dynamic is that he's furious she keeps eclipsing him. Or it has him casually reference Mira's true nature, a secret that does not get revealed until scene 43. Or it heals an injury that was supposed to still be hurting. Every session, the story's canon evaporates, and I'm the one holding the bucket trying to catch it.

This is the hackathon's whole premise, actually. *"Your AI woke up in Vegas with no memory of last night."* I had been living that movie for a year. My co-writer woke up with amnesia every single morning.

## What I built by hand (without realizing what it was)

So I compensated. The way you compensate for a colleague with no memory: you write everything down and shove it under their nose before every conversation.

It grew into a small bureaucracy of markdown. Folders for the story bible, for each character's current state, for the relationships between them, for the timeline, for continuity. And a set of prompts I'd run by hand:

- A **Story Briefing** prompt that pulled together "here's where everyone is right now" before I wrote a new scene.
- A **Character Updater** prompt that, after a scene, walked through each character and revised their emotional state, their injuries, what they now knew.
- A **Continuity Auditor** prompt that checked a new scene against everything established and flagged contradictions.

I ran these by hand. Copy the relevant files in, run the prompt, copy the output back out, edit the sheets myself. It worked. It was also enormously tedious, and the failure mode was silent: miss one update and three scenes later the AI is confidently building on a fact that's no longer true.

It took me embarrassingly long to see what I'd actually done. I had hand-built a memory system. A briefing prompt is a *read*. A character updater is a *write*. A continuity auditor is a *query against established facts*. I'd reinvented a database, badly, in markdown and willpower.

And then the hackathon dropped, sponsored by Cognee — an open-source engine that does *exactly this*, automatically. The feeling was somewhere between vindication and being gently mocked by the universe.

## Enter Kioku

**Kioku** (記憶, Japanese for *memory*) is what I'm building this week. The pitch is one line:

> Give your story a memory.

Point it at your story — the scenes, the character sheets, the world bible. It reads everything into a memory that actually persists. Before you write the next scene, it briefs you (and the AI) on the true current state. After you write, it checks the draft against canon and tells you what you broke. When you accept the scene, it updates its own memory, and gets a little smarter about your world. The amnesiac becomes someone who has read your entire story and remembers all of it.

The fanfic is just my demo corpus. The thing itself is for anyone who writes long: original novelists, the person running a five-year D&D campaign, fanfic writers across every fandom. Everyone who has ever thought *what if* and then drowned in their own continuity.

## How Cognee actually gives it a memory

This is the part I care about, because it's the difference between "AI with a search box" and "AI that remembers."

A flat vector search would let me ask "what happened with Bakugo?" and get back some relevant paragraphs. Useful, but shallow. It can't answer the questions that actually matter for fiction, because those questions are about *structure* and *time*:

- *Who* trusts *whom*, and by how much, and how did that change after scene 38?
- *Who knows* the secret, as of scene 30 — and who is still in the dark?
- What did this character's body look like at this exact point in the timeline?

Those are graph questions and temporal questions. Cognee stores both a vector index *and* a knowledge graph, and it builds the graph for you by reading the text. Characters become nodes. Relationships become edges with properties. Cognee's lifecycle maps onto my hand-rolled bureaucracy almost one to one:

- `remember()` ingests a scene and extracts its entities and relationships into the graph. (My Character Updater, automated.)
- `recall()` answers questions by routing between the vector half and graph traversal. (My Story Briefing, automated.)
- `improve()` re-enriches the graph after each addition, so the memory compounds. (The thing I never managed to do by hand.)
- `forget()` surgically removes a scene's nodes — which turns out to be the key to handling rewrites without poisoning the graph with duplicates.

Four functions. Each one does a job I used to do manually, at 2am, with a spreadsheet's worth of markdown open.

## The build: where it got interesting

No build goes smoothly, and the honest version of this story is the useful one.

**Python had other plans.** The machine was running Python 3.14, fresh off the presses, and Cognee leans on compiled dependencies that hadn't caught up yet. Half an hour of dependency archaeology later, I reached for `uv`, pinned a saner Python, and got a clean install. Lesson re-learned: the bleeding edge cuts.

**No keys, no servers, no budget.** No OpenAI key, no Ollama, no GPU. This sounds like a wall and turned out to be a feature. Cognee lets you swap every backend. I put embeddings on **Fastembed**, which runs locally with no key and no cost, and pointed the language model at **Gemini's free tier**. Suddenly the whole stack ran on a laptop for nothing — which, conveniently, is also the strongest version of the open-source story.

**The free tier has teeth.** Then I read the rate limits properly. The good Gemini Flash models cap at *twenty requests a day* on the free tier. Cognee makes hundreds of calls to ingest a corpus. That's a brick wall at full speed. The fix was a mix of choosing the model with real daily headroom (Flash Lite, 500/day), moving embeddings off the quota entirely onto local Fastembed, and — most importantly — making ingestion **incremental**. A content hash per file means an unchanged scene costs exactly zero calls. You pay the big ingest once. Every scene after that costs one scene's worth of work, not the whole library's.

**The genuinely hard problems weren't the plumbing.** They were about fiction. Three of them kept me up:

1. **A character has many names.** Mira is also "Hoshino Mira," also her hero name "Mirai," also "she." Naive extraction shatters one person into four graph nodes. So the model carries an alias map, and identity gets resolved before it hits the graph.

2. **Who knows what.** A fact in a story isn't simply *true*. It's true, and *known by some characters and not others*, and that changes over time. Bakugo cannot act on a secret in scene 30 that he doesn't learn until scene 43 — even though it's "true" the whole time. And Mira's public cover story is a deliberate lie she tells, which means the continuity checker has to *not* flag it as a contradiction. Modeling public-knowledge-versus-truth, per character, across time, is the most interesting graph problem I've touched in a while.

3. **No spoilers from the future.** When the system briefs me for scene 30, it must never surface a fact that's only established in scene 40. Memory has to be queryable *as of a point in time*. Every state — injuries, power levels, who-knows-what — carries a validity window, and recall respects it.

These are exactly the problems a flat search engine can't touch, and exactly the problems a graph was built for. Which is the whole reason this project exists.

<!-- screenshot: the desk — hero + stats + latest scenes (dark 'Archive' theme) -->

## The test I was afraid of

Halfway through the week I wrote a trap for my own product: a scene that reads perfectly — competent prose, right voices — with five continuity violations planted in it. The kind a fresh, memoryless LLM *actually* commits. Bakugo casually states Mira's deepest secret (which he doesn't know until thirteen scenes later). He apologizes to her, warmly (their relationship is a 3/10 trust, all fury). A teacher's power works on her (canon says it can't). A weeks-long injury is healed overnight. And she casually does, in public, a thing she has hidden from everyone for fifteen years.

Then I added a sixth thing that is *not* a violation — her behaving more warmly than her old character sheet says, because she genuinely grew in recent scenes — to see if the guard would false-positive on character development.

First run: three of five caught, and the control correctly left alone. The catch that mattered most — the leaked secret — came back with the exact counter-evidence quoted from Bakugo's own internal monologue three scenes earlier. A vector search could never have flagged it, because the leaked fact is *true* and sits right there in the corpus, semantically similar to everything around it. The graph knows the one thing similarity can't: that the fact is true *and Bakugo isn't supposed to have it yet*.

<!-- screenshot: continuity guard findings on the poisoned scene — severity cards with canon + src citations -->

The two misses taught me more than the hits. Both were failures of my prompt's imagination, not the memory's: the auditor was checking *claims*, not *conduct* (public hovering asserts nothing false — the act itself is the violation), and my own leniency rule had excused any injury that heals ("it's healing, so gone is plausible") instead of checking the arithmetic of *how fast*. Two prompt surgeries later, the guard checks behavior against secrecy and does the math on recovery timescales. Continuity, it turns out, is mostly a discipline of asking rude questions precisely.

## The AI that briefs itself

The feature I actually built all of this for is not the web app. It's a Model Context Protocol server — five tools that hand the story's memory to the AI itself.

The first time I typed "write the next scene" into Claude Code and watched it *call the briefing tool on its own*, draft against the returned state, run the continuity check on its own draft, catch its own mistake, and revise — that was the moment the whole year clicked shut. The manual ritual I performed every writing session — gather context, paste it, write, then interrogate the result — executed itself in about a minute, and the memory did not live in my ability to remember what to paste.

That's the actual thesis of the project. Not "a dashboard for your story" — an amnesia cure that the amnesiac administers to themselves.

## A story about memory, for the memory

One more thing had to be true before I could call it a product: it had to work for someone who *isn't* me, starting from nothing. So the repo ships with a tiny original story — *The Salt Ledger*, four scenes about a lighthouse keeper who archives the memories the sea returns (I am aware of what I did there) — wired so that `docker compose up` plus one click ("awaken the memory") gives a stranger the full system, live, on a story they've never read. The sample's folder structure doubles as the template for starting your own novel from scene zero. And for a brand-new writer, the character sheets and relationship files I spent a year maintaining by hand aren't homework anymore — they're things the memory can *generate*, because the graph learns your characters from the prose itself.

## What I actually learned about AI memory

The cliché is that LLMs need memory. True, but too vague to be useful. What this build taught me is more specific: **memory for an AI isn't storage, it's structure.** Dumping every scene into a vector database is storage. It doesn't help, because the questions that make fiction coherent — who, when, who-knew, what-changed — are about the *relationships between facts* and *their position in time*, not the facts alone.

Giving an AI a memory, it turns out, means giving it a graph and a clock. Cognee hands you both and does the tedious extraction in between. My year of hand-maintained markdown was a slow, human, error-prone version of that graph and clock. Kioku is me finally building the real one.

## What shipped

By the end of the week: a memory desk (briefing, continuity guard, free-form ask), an interactive knowledge-graph view of every soul the memory knows — 567 nodes, 2,669 typed relationships like `discovered_secret` and `is_best_friend_of` — a milestone timeline with a pulsing *you are here*, the MCP server for the self-briefing AI loop, incremental hash-based ingestion that never re-reads an unchanged file, and the whole thing running for exactly zero dollars: open-source Cognee, embedded local stores, local embeddings, a free-tier LLM held under its rate cap.

<!-- screenshot: the memory graph — mira cluster selected, edge labels visible -->

The graph view even paid for itself in an unexpected way: it made my memory's flaws *visible*. My protagonist appears as three separate nodes — "Mira," "Hoshino Mira," "Mira Hoshino" — because entity extraction doesn't know they're one person yet. I could hide that. Instead it's the first item on the roadmap, on screen, in the demo: a memory honest about what it misremembers is worth more than one that performs perfection.

## What I'd tell you if you're building on Cognee

Ingest **summaries and state, not raw prose**, where you can — cheaper and the graph comes out cleaner. **Throttle from day one** (`LLM_RATE_LIMIT_*`) if you're on a free tier; cognify is call-hungry and a 429 mid-graph is a bad afternoon. **Hash your sources** and make ingestion incremental — you should pay the big extraction cost exactly once. `forget()` before re-adding a changed file, or you'll grow duplicate nodes. And put *provenance* in everything you ingest — the moment your checker can say "this contradicts `01-characters/mira.md`," people trust it differently.

The fanfic, for the record, is going somewhere dark and good. Mira is about to stop sitting on the sidelines. And for the first time in a year, my co-writer remembers why that matters.

*Kioku is open source — the code, the sample story, and the roadmap are on [GitHub](https://github.com/anshulkp/kioku). Built with Cognee, and with Claude as a coding assistant — which is only fair, given the subject.*
