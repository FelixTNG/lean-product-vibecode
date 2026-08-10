# Changelog

## 0.1.9 — 2026-08-10

- `examples/` recipes in English (shared folder, same language as `README.md`)
- `docs/STACK.md` title/intro in English

## 0.1.8 — 2026-08-10

- README: 3-step start, when not to use, what inspect is, go-live security line
- AI adapters (Windsurf / Copilot) only point at AGENTS.md
- Remove `.github/FUNDING.yml` so Sponsor links can be set in the GitHub UI

## 0.1.7 — 2026-08-10

- jsdom 30 + Node floor 22.22+ (tests only; Hello Product runtime unchanged)

## 0.1.6 — 2026-08-10

- CI: set `DATABASE_URL` before `npm ci` so Prisma generate does not fail on GitHub
- Dependabot: ignore TypeScript major until eslint supports 7

## 0.1.5 — 2026-08-10

- README: what this repo is, what problem it solves, constraints, how it helps — still short, not a Semantica-length dump

## 0.1.4 — 2026-08-10

- `DEV_LOG.md` is only for the user’s product. Starter-repo history stays in this changelog.

## 0.1.3 — 2026-08-10

- One `.gitignore` for publishing the starter **and** for users committing their own repo
- `data/.gitkeep` so the folder exists without uploading the database

## 0.1.2 — 2026-08-10

- User docs rewritten simple & stupid: read once, no extra thinking
- README: clone → “Bắt đầu onboarding” → try → ask AI
- Dropped jargon from spec, deploy, GitHub, security, data, examples

## 0.1.1 — 2026-08-10

- Onboarding skill + EN/VI scripts: AI walks one step at a time
- README rewritten: start with “Bắt đầu onboarding”, full docs map, no 7-step dump
- Stack: Tailwind v4, Prisma 7 (better-sqlite3 adapter). TypeScript stays 6.0.3 until eslint supports 7
- Vite proxy no longer spams errors when backend is off

## 0.1.0 — 2026-08-10

- Initial starter: Hello Product (frontend-only by default)
- Optional Hono + Prisma + SQLite backend
- Spec-first docs (EN/VI), DEV_LOG index, ASK_AI templates, inspect mode
- AI-agnostic AGENTS.md plus Cursor / Claude / Windsurf / Copilot adapters
- Local + production deploy guides, optional GitHub guide, CI
