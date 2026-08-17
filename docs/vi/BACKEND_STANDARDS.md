# Chuẩn backend (phase này)

Cho **AI**. User **không cần** đọc file này.

**Mặc định phase này:** không bật backend. Lead → Google Sheet (`VITE_WEBHOOK_URL`).

Chỉ áp **đúng tầng spec đang dùng**. Đừng bịa auth, RBAC, CORS chặt cho landing công khai đơn giản.

Tham khảo nguyên tắc (không bê docs vào repo):

- HTTP / tài nguyên — [Google AIP](https://google.aip.dev/)
- [OWASP API Security Top 10](https://owasp.org/API-Security/)
- [12-Factor App](https://12factor.net/)

---

## Chọn tầng (đọc spec trước)

| Tầng | Spec kiểu | Áp |
|---|---|---|
| **0 — Chỉ site** | Landing / website công ty, form → Sheet | **Không `server/`.** Không bảng. Không RBAC. Không làm CORS. |
| **1 — Lưu đơn giản** | “Nhớ trong app” (một người / không đăng nhập) | Hono + Prisma + **Validation + REST (cơ bản)** dưới đây. Vẫn không RBAC. CORS = Vite proxy lúc dev. |
| **2 — API public / lên mạng có BE** | Dữ liệu trong app trên host thật | Tầng 1 + **CORS** (allowlist). Chưa RBAC trừ khi spec có vai trò. |
| **3 — Riêng tư / nhiều người** | Đăng nhập, “chỉ nhân sự được xóa”, role | Tầng 2 + **Auth + RBAC**. Spec phải **ghi tên role trước** khi code. |

Không nhảy tầng 3 vì “best practice.” Không ở tầng 0 mà vẫn tạo `/api/records`.

---

## Tầng 0 — Chỉ site (hầu hết user phase này)

- Chỉ `npm run dev`.
- Form → Sheet. Không bật Hono để hứng lead.
- Không giảng REST/RBAC/CORS cho user.

---

## Tầng 1 — Validation + REST (khi đã có `server/`)

### Validation

- Validate **mọi ghi** (`POST` / `PATCH` / `PUT` / `DELETE` có body).
- Trim. Thiếu/rỗng field bắt buộc → `400` + `{ "error": "tiếng thường" }`.
- Không tin type từ client; coerce hoặc reject.
- Payload nhỏ; reject body quá lớn một cách rõ.

### REST / tài nguyên

- Mỗi nhóm route một tài nguyên (vd. `/api/records`).
- Method: `GET` đọc, `POST` tạo, `PATCH` (hoặc `PUT`) sửa, `DELETE` xóa.
- Status: `200` / `201` / `204` thành công; `400` input; `404` không có; `500` lỗi (không lộ stack/SQL).
- List: thứ tự ổn định. Pagination chỉ khi list có thể lớn — không bắt buộc lúc mới lưu vài dòng.

### Bố cục

- Route: `server/src/routes/`. DB: `server/src/lib/`. Trình duyệt: `src/services/`.
- Ghi `DATA_SCHEMA` tiếng thường **trước** khi Prisma migrate.
- Secret trong `.env`. Không commit `.env` / `*.db`. Frontend chỉ `VITE_*` không secret.

### CORS ở tầng này

- Dev: Vite proxy là đủ. **Đừng** `Access-Control-Allow-Origin: *` “cho chắc.”

### RBAC ở tầng này

- **Không thêm** role, JWT, cổng admin. Lưu local không login thì API sau `dev:app` là đủ.
- **Không** nhét admin lên Home vì đã có API.

---

## Tầng 2 — CORS (lên mạng với backend)

Khi API gọi được từ **origin thật** (không chỉ proxy local).

- Allowlist **origin frontend đã biết** (prod, có thể staging). Không `*` nếu API giữ dữ liệu user.
- Chỉ method/header app đang dùng.
- Cookie/credentials chỉ khi spec dùng cookie auth (tầng 3).

Vẫn không RBAC trừ khi spec có hơn một loại người dùng.

---

## Tầng 3 — Auth + RBAC (chỉ khi spec ghi)

Ghi role trong `PRODUCT_SPEC` trước (vd. khách vs chủ site). Rồi:

- Mọi đọc/ghi riêng tư: phải đăng nhập.
- **RBAC:** route ghi (và GET riêng) kiểm **role + ownership**. Sai quyền → `403`. Chưa đăng nhập → `401`.
- Không tin `userId` / `role` do client gửi làm nguồn sự thật.
- Default-deny: thiếu quyền = từ chối.
- Không bịa thêm role user không nêu (không “super-admin” cho tiện).

UI quản lý = **màn riêng** trong `UI_LAYOUT`, vẫn `UI_STANDARDS`. Không dính dưới form Home công khai.

---

## Luật sản phẩm (mọi tầng)

- Không CRM/admin trên landing công khai “vì đã có API.”
- Nói với user tiếng sản phẩm (“đã lưu”, “bạn không có quyền”), không jargon.
- Không cài framework API thứ hai trừ khi đã `adapt-tech-stack`.

Không chắc: **tầng thấp nhất khớp spec.**
