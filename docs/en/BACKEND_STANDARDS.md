# Backend standards (this phase)

For **AI**. Users do not need to read this.

**Default this phase:** no backend. Contact leads → Google Sheet (`VITE_WEBHOOK_URL`).

Apply **only the level the spec actually uses**. Do not invent auth, RBAC, or strict CORS for a simple public landing.

Inspiration (principles only — do not vendor these docs):

- HTTP / resources — [Google AIP](https://google.aip.dev/)
- [OWASP API Security Top 10](https://owasp.org/API-Security/)
- [12-Factor App](https://12factor.net/)

---

## Pick a level (read spec first)

| Level | Spec looks like | Apply |
|---|---|---|
| **0 — Site only** | Landing / company site, form → Sheet | **No `server/`.** No tables. No RBAC. No CORS work. |
| **1 — Simple save** | “Remember this in the app” (one user / no login) | Hono + Prisma + **Validation + REST (basic)** below. Still no RBAC. CORS = Vite proxy in dev. |
| **2 — Public API / go live with BE** | In-app data on a public host | Level 1 + **CORS** (allowlist). Still no RBAC unless the spec has roles. |
| **3 — Private / several people** | Login, “only staff can delete”, roles | Level 2 + **Auth + RBAC**. Spec must name roles **before** code. |

Never jump to level 3 because “best practice.” Never stay at level 0 and still create `/api/records`.

---

## Level 0 — Site only (most users this phase)

- `npm run dev` only.
- Form → Sheet. Do not start Hono to catch leads.
- Do not mention REST/RBAC/CORS to the user.

---

## Level 1 — Validation + REST (when `server/` is on)

### Validation

- Validate **every write** (`POST` / `PATCH` / `PUT` / `DELETE` with a body).
- Trim strings. Reject missing/empty required fields with `400` and `{ "error": "plain language" }`.
- Do not trust client types; coerce or reject.
- Keep payloads small; reject obviously oversized bodies.

### REST / resources

- One resource per route group (e.g. `/api/records`).
- Methods: `GET` read, `POST` create, `PATCH` (or `PUT`) update, `DELETE` delete.
- Status: `200` / `201` / `204` success; `400` bad input; `404` missing; `500` unexpected (no stack/SQL in the body).
- List: stable order (e.g. newest first). Add pagination only when lists can grow — not on day-one tiny saves.

### Layout

- Routes: `server/src/routes/`. DB: `server/src/lib/`. Browser: `src/services/` only.
- Update `DATA_SCHEMA` in plain words **before** Prisma migrate.
- Secrets in `.env` only. No `.env` / `*.db` on GitHub. Frontend only non-secret `VITE_*`.

### CORS at this level

- Dev: Vite proxy is enough. Do **not** add a wide `Access-Control-Allow-Origin: *` “just in case.”

### RBAC at this level

- **Do not add** roles, JWT, or admin gates. One-machine / no-login save is fine as a local API behind `npm run dev:app`.
- Do **not** bolt an admin UI onto Home because an API exists.

---

## Level 2 — CORS (going live with a backend)

Apply when the API is reachable from a **real origin** (not only local proxy).

- Allowlist **known frontend origins** (prod URL, maybe staging). No `*` if the API holds user data.
- Allow only methods/headers the app uses.
- Credentials/cookies only if the spec uses cookie auth (level 3).

Still no RBAC unless the spec has more than one kind of user.

---

## Level 3 — Auth + RBAC (only if spec names it)

Write roles in `PRODUCT_SPEC` first (e.g. visitor vs owner). Then:

- Authenticate before any private read/write.
- **RBAC:** every mutating route (and private GET) checks **role + ownership**. Wrong role → `403`. Not signed in → `401`.
- Never trust client-sent `userId` / `role` as the source of truth.
- Default-deny: missing permission = reject.
- Do not invent roles the user did not name (no extra “super-admin” for convenience).

Management UI = **own screen** in `UI_LAYOUT`, still `UI_STANDARDS`. Not under the public Home form.

---

## Product rules (all levels)

- No CRM/admin on the public landing “because we have an API.”
- Talk to the user in product language (“saved”, “you don’t have access”), not jargon.
- Do not install a second API framework unless `adapt-tech-stack` was requested.

When unsure: **lowest level that matches the spec.**
