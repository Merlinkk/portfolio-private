---
title: making ppc dashboards feel instant
description: cache tiers, cursors, and the art of lying about latency
date: 2026-06-14
tags: [systems, ppc]
draft: true
---

*(sample post — replace with the real thing.)*

Dashboards over ad-platform data have a dirty secret: the underlying APIs are slow,
rate-limited, and occasionally just wrong. Users don't care. They clicked, and now
they're watching a spinner.

## the three lies

1. **The cache lie** — serve yesterday's aggregate instantly, refresh in the background,
   and swap it in when ready. Nobody notices a number that's 40 minutes stale;
   everybody notices a 4-second spinner.
2. **The cursor lie** — paginate by cursor and render the first page before the count
   query finishes. The total can arrive late.
3. **The skeleton lie** — layout that snaps into place beats data that arrives fast
   in a page that jumps around.

```sql
-- the query that started this post
SELECT campaign_id, sum(cost_micros) / 1e6 AS spend
FROM ads_daily
WHERE account_id = $1 AND day >= now() - interval '30 days'
GROUP BY campaign_id
ORDER BY spend DESC;
```

The real work is deciding which lie is acceptable where. That's a product decision
wearing a systems costume.
