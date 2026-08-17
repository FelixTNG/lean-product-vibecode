---
name: change-feature
description: Adds, edits, deletes, or debugs a product feature using DEV_LOG.md as the index. Use when the user wants to change a screen, button, flow, bug, or feature, or mentions LOG-xxx / data-feature.
---

# Change feature

Use this skill for add, edit, delete, or debug **of the user’s product**. Do not start from a blank guess. `docs/DEV_LOG.md` is the product index — not the starter-repo changelog (`CHANGELOG.md`).

## If the request is vague

Do not guess. Ask only the missing items, maximum four:

1. Which screen?
2. Which element (`data-feature`, visible name, or screenshot)?
3. What is wrong now?
4. What should it become?

Suggest inspect mode (`?inspect=1` or the floating toggle in `npm run dev`) or templates in `docs/en/ASK_AI.md` / `docs/vi/ASK_AI.md`.

## Steps

1. Search `docs/DEV_LOG.md` for feature name, `LOG-xxx`, or `data-feature`.
2. Read the matching log section and the spec files it cites (`PRODUCT_SPEC`, `UI_LAYOUT`, `DATA_SCHEMA`, `ACCEPTANCE`).
3. If this is a new feature, update spec/acceptance first and create the next `LOG-xxx` row before coding.
4. **Before coding UI:** re-read `docs/en/UI_STANDARDS.md` / `docs/vi/UI_STANDARDS.md`. Apply them without being asked. The live demo’s craft is the floor — pill primary actions, tonal surfaces, clear type scale, labeled forms, mobile-first. Do not invent a flatter/cruder style. Do not quiz the user about “Google Design” or design systems.
5. Change only the files listed (plus spec if required). Keep `data-feature` stable. Do not rewrite the whole app to fix one control — but if you add a section/page, that new UI must still meet UI_STANDARDS.
6. Persistence: contact/lead forms → Google Sheet (`VITE_WEBHOOK_URL`). Use `server/` + Prisma only if the spec needs **in-app** save/edit/delete. Do not invent a database for leads. Do not fake a database with `localStorage`.
7. **If you touch `server/` or Prisma:** read `docs/en/BACKEND_STANDARDS.md` / `docs/vi/BACKEND_STANDARDS.md` and apply **only that spec’s level** (simple save = validation + REST; CORS when going live; RBAC only if the spec names roles). Do not add auth/RBAC to a landing that only needs a Sheet. Do not quiz the user about REST/AIP/OWASP.
8. Never invent admin / dashboard / CRM. Never put a second job on Home. New page → `UI_LAYOUT` first, then its own screen — not bolted under Home.
9. After the change, append a new log (even for debug/fix), update the index table, and tell the user how to test in product language (what to click / what they should see). If the change was visual, say what should look clearer (not jargon).
10. Run `npm run check` when feasible. Translate failures into product language.

## Log entry shape

Index row: ID | Date | Type (`add` / `edit` / `delete` / `debug` / `fix`) | Feature | `data-feature` | Main files | How to test | Status

Detail section: why, spec section, before/after, risk.
