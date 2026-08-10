# Current stack

You **don’t need** this file to use the tool. It’s for the AI / if you’re curious.

Update this file whenever `adapt-tech-stack` runs.

Target: **latest stable** on npm `latest` tag (not beta/rc), so we do not redo majors immediately.

## Now

| Layer | Package (stable) |
|---|---|
| UI | Vite 8 + React 19 + TypeScript **6.0.3** + Tailwind CSS **v4** (`@tailwindcss/vite`) |
| API (opt-in) | Hono 4 + `@hono/node-server` (port 8787) |
| DB (opt-in) | Prisma ORM **7** + `@prisma/adapter-better-sqlite3` + SQLite `data/app.db` |
| Production DB | Same Prisma schema; `DATABASE_URL` → Postgres + `@prisma/adapter-pg` when you ship |
| Integrations | optional `VITE_WEBHOOK_URL` |

## License / cost

All of the above are free and open source. Prisma Studio locally is free. This starter does **not** use Prisma Accelerate, Pulse, or other paid Prisma Cloud products.

TypeScript **7** is already on npm `latest`, but `typescript-eslint` still requires `<6.1.0`. We stay on **6.0.3** (newest 6.x) until that peer range moves, otherwise `npm run check` breaks. Do not bump to TS 7 by hand yet.

Node **22.22+** (jsdom 30 for tests). CI uses Node 22.

You only pay if you choose a paid host or a paid managed database.

## Commands

| Intent | Command |
|---|---|
| Frontend only | `npm run dev` |
| Frontend + API + SQLite | `npm run dev:app` |
| Lint + types + tests + build | `npm run check` |
| Browse database | `npm run db:studio` |
| Apply migrations | `npm run db:deploy` |

## QC without knowing Hono/Prisma

1. `npm run check` is green
2. Follow `docs/en/ACCEPTANCE.md` or `docs/vi/ACCEPTANCE.md`
3. With backend on, Prisma Studio shows the saved row
4. `docs/DEV_LOG.md` lists the files for each **product** feature (not starter changelog)
