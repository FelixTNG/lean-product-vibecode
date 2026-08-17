# Lean Product Vibecode

Người dùng: đọc [README.vi.md](README.vi.md), nói `Bắt đầu onboarding`. File này là ý tưởng sản phẩm — không cần đọc để dùng site.

Starter cho non-tech / business user muốn vibe-code **landing page hoặc website công ty nhỏ**: không file `index.html` 2.000 dòng, không CRM, không admin.

**Slogan (phase này):** Site công khai rõ ràng, mobile OK. Form liên hệ → Google Sheet. Spec trước. Không spaghetti.

Tiếng Anh là source of truth cho luật AI. Tài liệu user tiếng Việt: `README.vi.md` và `docs/vi/`.

Tác giả: [Tú (Felix) Nguyễn](https://github.com/FelixTNG) · [Telegram](https://t.me/felixtunguyen) · Repo: [FelixTNG/lean-product-vibecode](https://github.com/FelixTNG/lean-product-vibecode)

Bản nháp gốc (lệch marketing) lưu tại `docs/archive/Concept Marketer hay non-tech user.txt`.

## Đối tượng

Marketer, founder, ops, và người không phải engineer dùng Cursor, Claude Code, Windsurf, Copilot, hoặc chat AI bất kỳ.

## Stack mặc định (không phí license)

| Lớp | Mặc định | Khi nào |
|---|---|---|
| Frontend | Vite + React + TypeScript + Tailwind | Luôn |
| Lead | `VITE_WEBHOOK_URL` → Google Sheet (Apps Script) | Form liên hệ (mặc định phase này) |
| Backend | Hono (opt-in) | Spec thật sự cần lưu / sửa / xóa / đăng nhập trong app |
| CSDL | Prisma + SQLite local, Postgres production | Khi bật backend (phase này hiếm) |

UI theo tinh thần [Google Design](https://design.google/) bằng Tailwind — xem `docs/vi/UI_STANDARDS.md`. Không cài Material Web.

Bạn không cần biết TypeScript. AI viết. Bạn viết spec, làm checklist, đọc `docs/DEV_LOG.md`.

## Mental model (phase này)

- Landing / website công ty → `npm run dev` + section trong spec
- Form liên hệ → webhook Google Sheet (không phải database)
- Sau này cần bản ghi trong app → Hono + Prisma (`npm run dev:app`)

Muốn Laravel/PHP: skill `adapt-tech-stack` với stack **cụ thể**.

## Hai chế độ chạy

- `npm run dev` — chỉ frontend. **Mặc định phase này.**
- `npm run dev:app` — frontend + backend + SQLite. Chỉ khi spec cần dữ liệu sống trong app.

Luật AI:

- Lead form → Sheet. **Không** bịa admin hay database “cho chắc.”
- Spec cần persist trong app → `server/` + Prisma. Cấm giả DB bằng `localStorage`.
- User không cần BE → không đụng `server/`. Khung vẫn nằm trong repo.

Lần đầu: nói `Bắt đầu onboarding`. AI dắt từng bước (`docs/vi/ONBOARDING.md`).

## Cách nhờ AI sửa

1. Template: `docs/vi/ASK_AI.md`
2. Hook `data-feature` trên control quan trọng
3. Inspect mode (dev): click → copy prompt → dán vào **mọi** chat AI

`docs/DEV_LOG.md` là mục lục **site của user**. Changelog starter: `CHANGELOG.md`.

## Không bắt buộc Cursor

Luật nằm ở `AGENTS.md`, `docs/`, `skills/`. Xem `docs/vi/AI_TOOLS.md`.

## GitHub là optional

Xem `docs/vi/GITHUB.md` khi cần remote.

## QC

1. `npm run check` xanh
2. Theo `docs/vi/ACCEPTANCE.md`
3. Form → Sheet có dòng mới (khi đã gắn webhook)
4. `DEV_LOG.md` chỉ file theo chức năng

## Bộ lọc contributor (chỉ upstream)

`CONTRIBUTING.md` chỉ khi mở PR **vào starter này**.
