# Lean Product Vibecode

Humans: read [README.md](README.md) and say `Start onboarding`. This file is the product idea — you don’t need it to use the tool.

Starter for non-tech / business users who want to vibe-code a **real product**, not a 2,000-line `index.html` and not a heavy agent framework.

**Slogan:** Build web tools with product architecture. Frontend by default. Real backend + database when you need it. No spaghetti.

English is the source of truth for AI rules. Vietnamese user docs live in `README.vi.md` and `docs/vi/`.

Author: [Tú (Felix) Nguyễn](https://github.com/FelixTNG) · [Telegram](https://t.me/felixtunguyen) · Repo: [FelixTNG/lean-product-vibecode](https://github.com/FelixTNG/lean-product-vibecode)

Original draft (marketing-specific) is archived at `docs/archive/Concept Marketer hay non-tech user.txt`.

## Who it is for

Marketers, ops, founders, and other non-engineers using Cursor, Claude Code, Windsurf, Copilot, or any AI chat. Marketer is one persona, not the product.

## Default stack (all free licenses)

| Layer | Default | When |
|---|---|---|
| Frontend | Vite + React + TypeScript + Tailwind | Always |
| Backend | Hono (opt-in) | When the spec needs save/edit/delete/login/API |
| Database | Prisma + SQLite locally, Postgres in production | With backend |
| Integrations | Optional webhook URL | Make / n8n / Sheets / any URL — not a database replacement |

Hono, Prisma ORM + Studio (local), SQLite, Vite, React, and Tailwind are free. Paid Prisma Cloud products are **not** used.

You do not need to know TypeScript. AI writes it. You write the spec, click through acceptance checks, and read `docs/DEV_LOG.md`.

## Mental model

Same idea as PHP + SQLite for small tools and Laravel + Postgres for bigger apps, in one language:

- Small tool that must store data → Hono + Prisma + SQLite (`data/app.db`)
- Production app → same Prisma schema, `DATABASE_URL` → Postgres
- Inspect data without SQL → `npm run db:studio`

If you prefer Laravel or PHP, run the `adapt-tech-stack` skill with a **specific** target stack. The skill updates code **and** docs.

## Two run modes

- `npm run dev` — frontend only. Enough for calculators and UI tools.
- `npm run dev:app` — frontend + backend + SQLite. Use when the spec says data must persist.

AI rules:

- Spec is compute/UI only → do **not** start the backend, invent tables, or fake a database with `localStorage`.
- Spec needs persist → use `server/` + Prisma. Do not fake persistence.
- User does not need backend → leave `server/` unused. The scaffold stays in the repo.

First run: tell the AI `Start onboarding`. It walks one step at a time (`docs/en/ONBOARDING.md`) instead of dumping a checklist.

## How non-tech users ask AI to change something

Non-tech users often say “that button looks wrong.” AI then guesses and breaks something else.

This repo bakes in three helpers:

1. Fill-in templates in `docs/en/ASK_AI.md` / `docs/vi/ASK_AI.md`
2. Stable `data-feature` hooks on every important control (not long Tailwind classes)
3. Dev-only inspect mode: click an element, copy a ready-made prompt, paste into **any** AI chat

The development log (`docs/DEV_LOG.md`) is the **index for the user’s tool** (add / edit / delete / debug). Not the starter changelog (`CHANGELOG.md`). Always search it first when changing the product.

## AI tools are not Cursor-only

Product rules live in `AGENTS.md`, `docs/`, and `skills/`. Cursor, Claude Code, Windsurf, and Copilot only have thin adapters. See `docs/en/AI_TOOLS.md`.

## GitHub is optional

Local vibe-coding does not need GitHub. When you want a remote, CI, or PRs, follow `docs/en/GITHUB.md`.

## Quality check without knowing Hono/Prisma

1. `npm run check` is green
2. Follow `docs/en/ACCEPTANCE.md` or `docs/vi/ACCEPTANCE.md`
3. If backend is on, Prisma Studio shows the row you just saved
4. `DEV_LOG.md` tells you which files belong to which feature

## Upstream-only contributor filter

`CONTRIBUTING.md` applies only when opening a PR **to this starter**, not when building your own product from it.
