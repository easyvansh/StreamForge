## Purpose

Defines screens, states, and API dependencies for the StreamForge frontend dashboard.

This is an internal analytics UI, not a consumer app.

---

## Screens

### 1. Analytics Dashboard (Home)

Purpose: Platform overview

Components

- Metric cards:

  - DAU
  - Watch time
  - Completion rate
  - Rec CTR

- Charts:

  - Watch time over time
  - Top titles
  - Engagement funnel

States

- Loading
- Data available
- Empty (no events)
- Error

APIs

- GET /metrics/overview
- GET /metrics/top-titles
- GET /metrics/funnel

---

### 2. Recommendation Debugger

Purpose: Inspect recommendation outputs

Components

- User selector
- Activity timeline
- Recommendation panels:

  - content-based
  - collaborative
  - trending
  - blended

- Explanation labels

States

- No user selected
- User with no history
- User with history

APIs

- GET /users/{id}/events
- GET /recs/{id}?algo=*

---

### 3. Content Explorer

Purpose: Internal catalog exploration

Components

- Search bar
- Filter sidebar
- Content table/grid

States

- Results
- Empty results
- Loading

APIs

- GET /titles
- GET /search

---

### 4. Content Detail

Purpose: Deep content analytics

Components

- Performance metrics
- Watch-time graph
- Drop-off curve
- Traffic sources (search vs recs)

APIs

- GET /titles/{id}
- GET /metrics/content/{id}

---

## State Management

- Local component state for UI
- Server state via API fetch
- No complex global store required
