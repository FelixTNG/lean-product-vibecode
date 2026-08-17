# Architecture (for AI — users can ignore this)

```text
src/                 Vite React UI (Northwind Landing demo)
  components/        Header, Hero, sections, ContactForm, Footer
  services/          Browser calls (health, webhook → Sheet)
  dev/DevInspect.tsx Dev-only inspect overlay
server/              Optional Hono API (rare this phase)
  routes/health.ts   GET /api/health
  routes/records.ts  CRUD /api/records
prisma/              Schema + migrations
prisma.config.ts     DATABASE_URL (Prisma 7)
generated/prisma     Prisma Client (gitignored, postinstall)
server/src/lib/db.ts better-sqlite3 adapter (opt-in)
docs/DEV_LOG.md      Product change index (not starter changelog)
docs/*/UI_STANDARDS.md  UI/UX checklist (Google Design / M3 spirit → Tailwind)
docs/*/BACKEND_STANDARDS.md  API checklist when server/ is on (AIP spirit + OWASP + 12-factor)
skills/              Tool-agnostic agent skills
```

Vite proxies `/api` → `http://127.0.0.1:8787` during `npm run dev` / `dev:app`.

Contact form posts to `VITE_WEBHOOK_URL` (Google Sheet Apps Script). Do not call `/api/records` unless the spec needs in-app persistence. If you add or change API routes, follow `BACKEND_STANDARDS`.

After `adapt-tech-stack`, rewrite this file to match the new runtime.
