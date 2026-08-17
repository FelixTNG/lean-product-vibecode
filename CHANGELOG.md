# Changelog

## 0.1.17 — 2026-08-17

- BACKEND_STANDARDS by level: 0 site-only, 1 validate+REST, 2 CORS, 3 auth/RBAC — do not over-apply on simple landings
- README EN aligned with the more natural Vietnamese intro, start steps, and “work with AI” list

## 0.1.16 — 2026-08-17

- Add BACKEND_STANDARDS (EN/VI): AIP spirit + OWASP API + 12-factor; wire into AGENTS, skills, backend-optin rule

## 0.1.15 — 2026-08-17

- UI_STANDARDS: short M3/Google Design links for AI; explicit “Tailwind tokens only, don’t install Material Web / don’t vendor docs”

## 0.1.14 — 2026-08-17

- Harden onboard + change-feature skills: UI_STANDARDS is mandatory; demo craft is the floor; never wait for users to ask for “Google Design”

## 0.1.13 — 2026-08-17

- Polish Northwind demo toward Google Design / Material tone (tokens, pill CTAs, Google Sans Flex)
- Tighten UI_STANDARDS to match the new visual language

## 0.1.12 — 2026-08-17

- IDE Explorer shows the full tree (no `files.exclude`) — same as GitHub after clone
- README / WHAT_TO_OPEN: “many files is normal; start with this short list”

## 0.1.11 — 2026-08-17

- Phase focus: landing / company website (not a generic web-tool calculator)
- Contact form → Google Sheet by default; UI standards (Google Design spirit → Tailwind)
- Replace Hello Product with Northwind Landing demo; retire calculator Home

## 0.1.10 — 2026-08-17

- Harden AI rules: no invented admin/dashboard; one job per screen; don’t bolt a second app onto Home
- Spec / UI layout / onboarding / README call this out so clones don’t get “admin on Home”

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
