# Nhật ký sửa (của tool bạn)

Bạn không cần viết. AI ghi mỗi lần thêm / sửa / xóa / sửa lỗi **trên tool của bạn**.

Đây **không** phải nhật ký starter `lean-product-vibecode`. Sửa starter (README, `.gitignore`, docs…) → `CHANGELOG.md`.

Khi hỏng: nói tên chức năng. AI tìm trong bảng rồi sửa đúng chỗ.

(AI: only log product features — screens, buttons, save/send. Never log starter-repo maintenance here. Search first. Append `LOG-xxx` after a product change. Keep IDs stable.)

## Index

| ID | Date | Type | Feature | data-feature | Main files | How to test | Status |
|---|---|---|---|---|---|---|---|
| LOG-001 | 2026-08-10 | add | Hello Product | `hello-form`, `hello-result`, `inspect-toggle` | `src/App.tsx`, `src/components/*`, `src/dev/DevInspect.tsx` | Run `npm run dev`, enter a name and number, click Calculate | done |
| LOG-002 | 2026-08-10 | add | Storage on/off line | `backend-status` | `server/src/index.ts`, `server/src/routes/health.ts`, `server/src/routes/records.ts`, `prisma/schema.prisma` | Run `npm run dev:app`, Home says storage is on | done |

## LOG-001 — Hello Product

- **Why:** Home screen: type a name + number → greeting + doubled number. Does not save.
- **Spec:** `docs/en/PRODUCT_SPEC.md` / `docs/vi/PRODUCT_SPEC.md`
- **Before/after:** Empty app → one form, one result, inspect toggle.
- **Risk:** Low. No persistence.

## LOG-002 — Storage on/off line

- **Why:** Home shows whether data is remembered. Off unless you run `npm run dev:app`.
- **Spec:** Persistence is optional.
- **Before/after:** Status line + optional save API when storage is on.
- **Risk:** Database file must stay off GitHub.
