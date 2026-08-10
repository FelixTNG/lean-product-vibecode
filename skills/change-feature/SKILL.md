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
4. Change only the files listed (plus spec if required). Keep `data-feature` stable. Do not rewrite the whole app.
5. Persistence: if the spec now needs save/edit/delete, use `server/` + Prisma (`npm run dev:app`). If it is still compute/UI only, do not invent a database.
6. After the change, append a new log (even for debug/fix), update the index table, and tell the user how to test in product language.
7. Run `npm run check` when feasible. Translate failures into product language.

## Log entry shape

Index row: ID | Date | Type (`add` / `edit` / `delete` / `debug` / `fix`) | Feature | `data-feature` | Main files | How to test | Status

Detail section: why, spec section, before/after, risk.
