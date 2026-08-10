# Architecture (for AI — users can ignore this)

```text
src/                 Vite React UI (Hello Product)
  components/        Screens split by feature
  services/          Browser calls (health, webhook)
  dev/DevInspect.tsx Dev-only inspect overlay
server/              Optional Hono API
  routes/health.ts   GET /api/health
  routes/records.ts  CRUD /api/records
prisma/              Schema + migrations
prisma.config.ts     DATABASE_URL (Prisma 7)
generated/prisma     Prisma Client (gitignored, postinstall)
server/src/lib/db.ts better-sqlite3 adapter (opt-in)
docs/DEV_LOG.md      Product change index (not starter changelog)
skills/              Tool-agnostic agent skills
```

Vite proxies `/api` → `http://127.0.0.1:8787` during `npm run dev` / `dev:app`.

Do not call `/api/records` from Hello Product unless the spec says to persist.

After `adapt-tech-stack`, rewrite this file to match the new runtime.
