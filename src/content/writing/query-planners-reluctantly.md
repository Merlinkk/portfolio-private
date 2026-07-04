---
title: everything i know about query planners, reluctantly
description: a love letter written under duress
date: 2026-01-19
tags: [systems]
draft: true
---

*(sample post — replace with the real thing.)*

I did not want to learn how the query planner thinks. I wanted to write SQL and
receive rows. The planner had other plans (that's what it's for).

## the short version

- `EXPLAIN ANALYZE` is the only truth. Estimated costs are astrology.
- Statistics go stale exactly when you stop thinking about them. `ANALYZE` is free;
  run it after bulk loads.
- An index that helps one query can quietly wreck another; the planner switches
  plans at data-size thresholds you will discover in production, at night.

> The planner is a kind but literal genie. It grants what you asked,
> not what you meant.

The longer version is a series of incidents I'm still not ready to talk about.
