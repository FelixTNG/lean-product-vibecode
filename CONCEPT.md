# Lean Product Vibecode

Humans: read [README.md](README.md) and say `Start onboarding`. This file is the product idea — you don’t need it to use the site.

Starter for non-tech / business users who want to vibe-code a **landing page or small company website**, not a 2,000-line `index.html`, not a CRM, not an admin app.

**Slogan (this phase):** Build a clear, responsive public site. Contact form → Google Sheet. Spec first. No spaghetti.

English is the source of truth for AI rules. Vietnamese user docs live in `README.vi.md` and `docs/vi/`.

Author: [Tú (Felix) Nguyễn](https://github.com/FelixTNG) · [Telegram](https://t.me/felixtunguyen) · Repo: [FelixTNG/lean-product-vibecode](https://github.com/FelixTNG/lean-product-vibecode)

Original draft (marketing-specific) is archived at `docs/archive/Concept Marketer hay non-tech user.txt`.

## Who it is for

Marketers, founders, ops, and other non-engineers using Cursor, Claude Code, Windsurf, Copilot, or any AI chat.

## Default stack (all free licenses)

| Layer | Default | When |
|---|---|---|
| Frontend | Vite + React + TypeScript + Tailwind | Always |
| Leads | `VITE_WEBHOOK_URL` → Google Sheet (Apps Script) | Contact forms (this phase default) |
| Backend | Hono (opt-in) | Only if the spec truly needs in-app save/edit/delete/login |
| Database | Prisma + SQLite locally, Postgres in production | With backend (rare this phase) |

UI follows the spirit of [Google Design](https://design.google/) via Tailwind — see `docs/en/UI_STANDARDS.md`. No Material Web package.

You do not need to know TypeScript. AI writes it. You write the spec, click through acceptance checks, and read `docs/DEV_LOG.md`.

## Mental model (this phase)

- Landing / company site → `npm run dev` + sections in the spec
- Contact form → Google Sheet webhook (not a database)
- Later, if they need in-app records → Hono + Prisma (`npm run dev:app`)

If you prefer Laravel or PHP, run the `adapt-tech-stack` skill with a **specific** target stack.

## Two run modes

- `npm run dev` — frontend only. **Default for this phase.**
- `npm run dev:app` — frontend + backend + SQLite. Only when the spec says data must live in the app.

AI rules:

- Contact leads → Sheet webhook. Do **not** invent admin or a database “just in case.”
- Spec needs in-app persist → use `server/` + Prisma. Do not fake persistence with `localStorage`.
- User does not need backend → leave `server/` unused. The scaffold stays in the repo.

First run: tell the AI `Start onboarding`. It walks one step at a time (`docs/en/ONBOARDING.md`).

## How non-tech users ask AI to change something

1. Fill-in templates in `docs/en/ASK_AI.md` / `docs/vi/ASK_AI.md`
2. Stable `data-feature` hooks on every important control
3. Dev-only inspect mode: click → copy prompt → paste into **any** AI chat

`docs/DEV_LOG.md` indexes **the user’s site** (add / edit / delete / debug). Starter changelog is `CHANGELOG.md`.

## AI tools are not Cursor-only

Product rules live in `AGENTS.md`, `docs/`, and `skills/`. See `docs/en/AI_TOOLS.md`.

## GitHub is optional

Local vibe-coding does not need GitHub. When you want a remote, follow `docs/en/GITHUB.md`.

## Quality check

1. `npm run check` is green
2. Follow `docs/en/ACCEPTANCE.md` or `docs/vi/ACCEPTANCE.md`
3. Form → Sheet gets a new row (when webhook is set)
4. `DEV_LOG.md` lists files per feature

## Upstream-only contributor filter

`CONTRIBUTING.md` applies only when opening a PR **to this starter**, not when building your own site from it.
