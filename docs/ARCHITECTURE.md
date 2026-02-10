## High-Level Architecture

```
Frontend (Next.js)
        ↓
Backend API (FastAPI)
        ↓
PostgreSQL (primary store)
        ↓
Batch Jobs (recs + metrics)
```

---

## Responsibility Breakdown

### Frontend

- Renders analytics dashboard
- Displays recommendations
- Visualizes metrics
- Sends user events

### Backend API

- Serves catalog data
- Accepts user events
- Exposes metrics endpoints
- Serves precomputed recommendations

### Database

- Stores content metadata
- Stores append-only events
- Stores precomputed recs
- Stores aggregated metrics

### Batch Jobs

- Compute trending scores
- Compute content-based recs
- Compute collaborative recs
- Aggregate analytics metrics

---

## Architectural Principles

- Append-only events
- Precompute expensive logic
- Read-optimized serving
- Clear separation of concerns
