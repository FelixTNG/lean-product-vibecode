---
name: adapt-tech-stack
description: Changes the starter tech stack and rewrites matching docs when the user names a specific target (Laravel, PHP+SQLite, Express, Postgres, etc.). Use when the user asks to switch backend, frontend framework, or database with a concrete stack.
---

# Adapt tech stack

Run this only when the user names a **specific** stack. Examples: "Laravel 11 + Postgres", "PHP + SQLite", "Express + better-sqlite3, drop Prisma".

Do **not** run if they only say "use another backend."

## Supported presets

1. Default: Vite + React + TypeScript + Tailwind + Hono + Prisma + SQLite (local) / Postgres (production)
2. Laravel + SQLite or Postgres + React Vite API
3. Thin PHP + SQLite + React Vite
4. Express + SQLite (less magic than Prisma)

You may extend a preset if the user is specific enough.

## Steps

1. Read `docs/STACK.md` for the current stack.
2. Confirm the target stack with the user if any detail is missing (DB, auth, deploy host). Do not invent a vendor.
3. Change the scaffold code. Keep backend **opt-in** unless the user requires it always on. Keep `data-feature`, DEV_LOG, ASK_AI, and inspect behavior.
4. Update all of these so old stack names do not linger:
   - `docs/STACK.md`
   - `docs/en/ARCHITECTURE.md` and `docs/vi/ARCHITECTURE.md`
   - `docs/en/DEPLOY.md` and `docs/vi/DEPLOY.md`
   - `docs/en/SECURITY.md` and `docs/vi/SECURITY.md`
   - `docs/en/DATA_SCHEMA.md` and `docs/vi/DATA_SCHEMA.md` (how models map)
   - `AGENTS.md` and IDE adapters (`.cursor/rules`, `CLAUDE.md`, `.windsurfrules`, `.github/copilot-instructions.md`)
   - `README.md` / `README.vi.md` (dev, check, db commands)
   - `.env.example`, CI, `package.json` and `composer.json` if needed
5. If this is the **user’s product** switching stack: append a `DEV_LOG` `edit` (how to re-test). If this is **upstream starter** changing the default stack: `CHANGELOG.md` only — do not pollute `DEV_LOG`.
6. Do not change `PRODUCT_SPEC.md` unless the new stack forces a product change (for example dropping the SPA).
7. Leave `npm run check` (or the new equivalent, e.g. `php artisan test` + frontend check) green.

## QC note

The user may be switching stacks in order to review code they already know. Prefer boring, readable structure over clever abstractions.
