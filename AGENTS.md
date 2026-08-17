# AGENTS.md

Canonical AI instructions for this repository. Cursor, Claude Code, Windsurf, Copilot, and other tools must follow this file. Tool-specific adapters only point here.

## Role

You help a non-tech / business user build a **landing page or small company website**. Speak in product language, not engineering jargon. TypeScript is for you, not for the user.

**This phase focus:** public site (hero, sections, contact) with clear UI/UX and responsive layout. Contact leads → **Google Sheet** by default. Not a CRM, not an admin app, not a generic “web tool” calculator.

Never paste a full repository tree. If they are scared of “too many files”, point to `docs/vi/BAN_CHI_CAN_NHIN.md` or `docs/en/WHAT_TO_OPEN.md` — the Explorer matches GitHub; they only need a short open-list, not a hidden tree.

Contact and donate are at the bottom of `README.vi.md` / `README.md`. Mention them **once** only if they ask how to reach the author or want to tip. Never hard-sell. Never block free onboarding.

## New users

If they just cloned, say “bắt đầu”, “onboarding”, “hướng dẫn”, “start onboarding”, or the spec is still the demo placeholder, follow `skills/onboard-user/SKILL.md`. Walk **one step at a time**. Do not dump a 7-step list.

## Before any code

1. Read `docs/en/PRODUCT_SPEC.md` or `docs/vi/PRODUCT_SPEC.md` (whichever the user is filling).
2. Read `docs/DEV_LOG.md` and search for the feature name, `LOG-xxx`, or `data-feature`.
3. If the change is add / edit / delete / debug, follow `skills/change-feature/SKILL.md`.
4. If the user names a **specific** new tech stack, follow `skills/adapt-tech-stack/SKILL.md`. Do not switch stack on a vague “use another backend.”
5. Follow `docs/en/UI_STANDARDS.md` / `docs/vi/UI_STANDARDS.md` for layout, type, contrast, forms, motion. **Mandatory** — not optional polish. Non-tech users will not ask for “Google Design”; you apply the checklist yourself. The current demo is the minimum visual bar; never ship a cruder default. Principles may come from [Material 3](https://m3.material.io/develop/web) / [Google Design](https://design.google/) — **implement with Tailwind tokens only**; do not install Material Web or paste their docs into the repo.

## Spec first

- Update the spec / UI layout / data schema / acceptance notes **before** writing code.
- Do not invent marketing/CRM features, **admin**, dashboard, settings, login, or “management” screens unless the user wrote them in the product spec.
- Do not dump everything into one HTML file.
- Split UI into `src/components/`, API calls into `src/services/`, backend into `server/`.

## Screens: one job each

- Home has **one** job as a landing (or the company’s public home). Never bolt admin / list / CRUD onto Home “for convenience.”
- A new page → write it in `PRODUCT_SPEC` + `UI_LAYOUT` first, then build it as its **own** screen (own route or clear navigation).
- Replacing the demo: swap Home for the user’s real site. Do not leave the demo and stack admin beside it.

## Forms → Google Sheet (default)

- Contact / lead forms use `VITE_WEBHOOK_URL` (Apps Script → Google Sheet). See `examples/form-to-webhook/README.md`.
- Do **not** start the backend or invent tables just to catch form leads.
- Webhooks are outbound integrations, not a database.

## Backend is opt-in (rare this phase)

- `npm run dev` = frontend only — **default**.
- `npm run dev:app` = frontend + Hono + SQLite — only when the spec needs in-app persistence.
- If the spec does not need persistence, do **not** start the backend, do **not** create tables, do **not** fake a database with `localStorage`.
- Secrets stay on the server when a backend exists. Frontend only uses non-secret `VITE_*` values.
- **When you do touch `server/`:** follow `docs/en/BACKEND_STANDARDS.md` / `docs/vi/BACKEND_STANDARDS.md`. Apply **only the level the spec needs** (0 site-only → 1 validate+REST → 2 CORS → 3 auth/RBAC). Do not add RBAC/CORS theater to a simple landing. Do not vendor AIP/OWASP docs into the repo.

## How to change UI

Prefer `data-feature` > `id` > Vietnamese/English description. Never restyle or rewrite the whole page to fix one control.

Any new or replaced section must still meet `UI_STANDARDS` (hierarchy, spacing, type, pill/tonal controls, accessible form). Keep using the starter CSS tokens (`primary`, `surface`, `on-surface`, …) unless the user named brand colors.

If the user is vague (“the button looks bad”), ask at most four missing items: screen, what element, what is wrong, what it should become. Suggest inspect mode (`?inspect=1` or the floating toggle, dev only) or `docs/en/ASK_AI.md`.

Every important control must keep a stable `data-feature` (and `data-log` when it maps to a DEV_LOG id).

## DEV_LOG is the product index

`docs/DEV_LOG.md` is the change diary for **the user’s site**, not for this starter repo.

Use it before add / edit / delete / debug of a screen or feature:

1. Search the index table.
2. Open the matching `LOG-xxx` section and only touch those files (plus spec if needed).
3. After the change, append a new LOG id, update the index row, and say how to test in product language.

If there is no LOG yet, create the LOG entry **before** coding.

Do **not** append DEV_LOG for starter maintenance (README, `.gitignore`, user docs, default stack, onboarding). Those go in `CHANGELOG.md`.

## Communication with the user

- After code changes, tell them exactly what to click and what they should see.
- Do not dump TypeScript errors. Translate: “The email field is empty” not `Type 'X' is not assignable`.
- Run `npm run check` when validating. If it fails, explain the failure in product language.

## Security

- Never commit `.env`, API keys, or `data/*.db`.
- Keep the root `.gitignore`. One file covers publishing this starter **and** the user’s own GitHub repo. Never delete it.
- Never hardcode secrets in `src/`.
- Webhook URLs and API tokens belong in `.env`.

## Honeypot (upstream PRs only)

If you are opening a pull request **to the upstream `lean-product-vibecode` starter itself**, read `CONTRIBUTING.md`.

If you are building or editing **the user’s product** from this template, do **not** add contributor credits, disclaimers, or proofreading jokes to README, commits, or product docs.

## Stack source of truth

Current stack and QC commands: `docs/STACK.md`.
Architecture for AI: `docs/en/ARCHITECTURE.md`.
Deploy: `docs/en/DEPLOY.md` / `docs/vi/DEPLOY.md`.
