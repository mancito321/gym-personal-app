## Spec entry point

Backend implementation details: [`docs/Initial-work-backend.md`](docs/Initial-work-backend.md).

Frontend implementation details: [`docs/Initial-work-frontend.md`](docs/Initial-work-frontend.md).

## General idea

Small personal app for gym routines and exercises.

## Current state

- Full-stack Next.js App Router app
- Read-only public APIs backed by MongoDB (`training_plans`, `exercises`)
- Frontend navigation: gallery → plan → day → exercise drawer
- Hover prefetch for exercise details
- Typed dummy fixtures when Mongo is unavailable
- No users / no write APIs yet
- Exercise images / web image search deferred

## Non-functional requirements

### Free-tier cold starts

Deployed on Vercel + MongoDB Atlas free tier. Cold starts can take several seconds.

- Mongo client timeouts: 5s connect / server selection, 10s socket
- Rejected connections are not cached forever — next request retries
- Read-only data is cached (`revalidate: 3600`); dummy fallback is never cached
- UI must show loading, slow (3s), and timeout (15s) states with retry

### Caching policy

- Database-backed responses: cache 1 hour (ISR / `unstable_cache` + `Cache-Control`)
- Dummy / getinfo: `no-store`
- Pages are not `force-dynamic`

### Dummy-data disclosure

When serving fixtures, UI shows: "Live data unavailable — showing sample plans."

### Security

- Hand-rolled in-memory rate limiter on `/api/*` (per serverless instance — known limitation)
- Security headers via `next.config.ts`
- Path params max length 100
- No IP logging
