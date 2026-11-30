# Masters — personal gym app

Read-only Next.js app for browsing training plans and exercises. Data lives in MongoDB; typed fixtures are served when the database is unavailable.

## Specs

- Product overview: [`SPEC.md`](./SPEC.md)
- Backend: [`docs/Initial-work-backend.md`](./docs/Initial-work-backend.md)
- Frontend: [`docs/Initial-work-frontend.md`](./docs/Initial-work-frontend.md)

## Setup

```bash
pnpm install
cp .env.example .env
# fill MONGODB_URI and MONGODB_DB
pnpm seed          # idempotent insert
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Next.js dev server |
| `pnpm build` / `pnpm start` | Production build / serve |
| `pnpm test` | Vitest |
| `pnpm lint` | ESLint |
| `pnpm seed` | Seed Mongo from fixtures (`SEED_FORCE=true` to overwrite) |

## Deploy (Vercel)

1. Set `MONGODB_URI`, `MONGODB_DB`, and optionally `NEXT_PUBLIC_APP_URL` / rate-limit env vars in the project settings.
2. Deploy. First loads may be slow on free-tier Atlas/Vercel cold starts — the UI shows loading → slow → timeout states with retry.
3. Run `pnpm seed` once against the production DB (locally with prod env, or a one-off script).

Never commit `.env` secrets. `.env.example` is safe to commit.
