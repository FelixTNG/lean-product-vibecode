# Nhật ký sửa (của site bạn)

Bạn không cần viết. AI ghi mỗi lần thêm / sửa / xóa / sửa lỗi **trên site của bạn**.

Đây **không** phải nhật ký starter `lean-product-vibecode`. Sửa starter (README, `.gitignore`, docs…) → `CHANGELOG.md`.

Khi hỏng: nói tên chức năng. AI tìm trong bảng rồi sửa đúng chỗ.

(AI: only log product features — screens, sections, form/send. Never log starter-repo maintenance here. Search first. Append `LOG-xxx` after a product change. Keep IDs stable.)

## Index

| ID | Date | Type | Feature | data-feature | Main files | How to test | Status |
|---|---|---|---|---|---|---|---|
| LOG-001 | 2026-08-10 | add | Hello Product (retired) | `hello-form` | — | Replaced by LOG-003 | retired |
| LOG-002 | 2026-08-10 | add | Storage on/off line (retired) | `backend-status` | — | Not shown on landing demo | retired |
| LOG-003 | 2026-08-17 | add | Northwind Landing | `hero`, `contact-form`, `site-header` | `src/App.tsx`, `src/components/*` | Run `npm run dev`, scroll landing, try Send message | done |
| LOG-004 | 2026-08-17 | edit | Landing visual polish (Google/Material tone) | `hero`, `contact-form`, `site-header` | `src/index.css`, `src/components/*`, `index.html` | Refresh localhost — pill CTAs, blue primary, softer surfaces | done |

## LOG-001 — Hello Product (retired)

- **Why:** Early calculator demo. Replaced by landing focus.
- **Status:** retired — do not restore unless the user asks for a calculator again.

## LOG-002 — Storage on/off line (retired)

- **Why:** Showed backend status on the calculator home. Landing phase does not show this by default.
- **Status:** retired. Backend scaffold remains in `server/` for rare in-app persistence.

## LOG-003 — Northwind Landing

- **Why:** Demo landing: hero, two content sections, contact form → Google Sheet webhook. No admin.
- **Spec:** `docs/en/PRODUCT_SPEC.md` / `docs/vi/PRODUCT_SPEC.md`, `docs/en/UI_LAYOUT.md`
- **Before/after:** Calculator home → public landing with contact form.
- **Risk:** Low. Leads only leave the browser when `VITE_WEBHOOK_URL` is set.

## LOG-004 — Landing visual polish

- **Why:** Demo looked too crude vs Google Design / Material clarity. Soften surfaces, pill CTAs, primary blue tokens, Google Sans Flex, roomier type.
- **Spec:** `docs/en/UI_STANDARDS.md` / `docs/vi/UI_STANDARDS.md`
- **Before/after:** Stone/teal boxed UI → tonal Material-like landing (still Tailwind only).
- **Risk:** Low. Same sections and `data-feature` hooks.
