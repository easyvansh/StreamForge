# StreamForge — Media Analytics & Recommendation Engineering Platform

StreamForge is an internal media engineering dashboard that simulates how streaming companies
track user behavior, compute recommendations, and analyze engagement metrics.

This is **not** a Netflix UI clone. It is an **internal analytics + recommendation platform**.

## What you can demo (end-to-end)
1. Ingest content (TMDB → Postgres)
2. Track user events (append-only events API)
3. Run batch jobs to precompute:
   - trending scores
   - content-based recommendations
   - (optional) collaborative filtering
   - analytics aggregates
4. View internal dashboard:
   - DAU, watch time, completion rate, rec CTR
   - charts (watch time over time, top titles, engagement funnel)
5. Use Rec Debugger:
   - select user
   - see recent events + rec panels by algorithm
6. Explore catalog:
   - search + filtering
   - open Content Detail page with deep analytics

