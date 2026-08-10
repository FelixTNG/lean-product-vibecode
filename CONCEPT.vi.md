# Lean Product Vibecode

Người dùng: đọc [README.vi.md](README.vi.md), nói `Bắt đầu onboarding`. File này là ý tưởng sản phẩm — không cần đọc để dùng tool.

Starter cho non-tech / business user muốn vibe-code **sản phẩm thật**: không file `index.html` 2.000 dòng, không agent framework nặng.

**Slogan:** Tự build web-tool theo kiến trúc sản phẩm. Mặc định frontend. Backend + CSDL thật khi cần. Không spaghetti.

Tiếng Anh là source of truth cho luật AI. Tài liệu user tiếng Việt: `README.vi.md` và `docs/vi/`.

Tác giả: [Tú (Felix) Nguyễn](https://github.com/FelixTNG) · [Telegram](https://t.me/felixtunguyen) · Repo: [FelixTNG/lean-product-vibecode](https://github.com/FelixTNG/lean-product-vibecode)

Bản nháp gốc (lệch marketing) lưu tại `docs/archive/Concept Marketer hay non-tech user.txt`.

## Đối tượng

Marketer, ops, founder, và người không phải engineer dùng Cursor, Claude Code, Windsurf, Copilot, hoặc chat AI bất kỳ. Marketer chỉ là một persona, không phải sản phẩm.

## Stack mặc định (không phí license)

| Lớp | Mặc định | Khi nào |
|---|---|---|
| Frontend | Vite + React + TypeScript + Tailwind | Luôn |
| Backend | Hono (opt-in) | Spec cần lưu / sửa / xóa / đăng nhập / API |
| CSDL | Prisma + SQLite local, Postgres production | Khi bật backend |
| Tích hợp | Webhook URL tùy chọn | Make / n8n / Sheet / URL bất kỳ — không thay CSDL |

Hono, Prisma ORM + Studio (local), SQLite, Vite, React, Tailwind đều free. Không dùng Prisma Cloud trả phí.

Bạn không cần biết TypeScript. AI viết. Bạn viết spec, làm checklist chấp nhận, đọc `docs/DEV_LOG.md`.

## Mental model

Giống PHP + SQLite (tool nhỏ) và Laravel + Postgres (app lớn), nhưng một ngôn ngữ:

- Tool nhỏ cần lưu data → Hono + Prisma + SQLite (`data/app.db`)
- App production → cùng schema Prisma, `DATABASE_URL` → Postgres
- Xem data không cần SQL → `npm run db:studio`

Muốn Laravel/PHP: chạy skill `adapt-tech-stack` với stack **cụ thể**. Skill đổi code **và** docs.

## Hai chế độ chạy

- `npm run dev` — chỉ frontend. Đủ cho máy tính / UI tool.
- `npm run dev:app` — frontend + backend + SQLite. Dùng khi spec bắt persist.

Luật AI:

- Spec chỉ UI/tính toán → **không** bật BE, không bịa bảng, không giả DB bằng `localStorage`.
- Spec cần persist → dùng `server/` + Prisma. Cấm fake persistence.
- User không cần BE → không đụng `server/`. Khung vẫn nằm trong repo.

Lần đầu: nói với AI `Bắt đầu onboarding`. AI dắt từng bước (`docs/vi/ONBOARDING.md`), không dump checklist.

## Cách nhờ AI sửa

Non-tech hay nói “cái nút xấu quá.” AI đoán rồi hỏng chỗ khác.

Repo gài 3 lớp:

1. Template điền chỗ trống: `docs/vi/ASK_AI.md`
2. Hook ổn định `data-feature` trên control quan trọng (không copy class Tailwind dài)
3. Inspect mode (chỉ lúc dev): click element → copy prompt → dán vào **mọi** chat AI

`docs/DEV_LOG.md` là **mục lục tool của user** khi thêm / sửa / xóa / debug. Không dùng cho changelog starter (`CHANGELOG.md`). Luôn search file này trước khi sửa sản phẩm.

## Không bắt buộc Cursor

Luật sản phẩm nằm ở `AGENTS.md`, `docs/`, `skills/`. Cursor / Claude Code / Windsurf / Copilot chỉ là adapter. Xem `docs/vi/AI_TOOLS.md`.

## GitHub là optional

Vibe-code local không cần GitHub. Khi muốn remote / CI / PR, xem `docs/vi/GITHUB.md`.

## QC khi không biết Hono/Prisma

1. `npm run check` xanh
2. Làm theo `docs/vi/ACCEPTANCE.md`
3. Có BE thì Prisma Studio hiện đúng dòng vừa lưu
4. `DEV_LOG.md` chỉ file nào thuộc chức năng nào

## Bộ lọc contributor (chỉ upstream)

`CONTRIBUTING.md` chỉ khi mở PR **vào starter này**, không khi bạn build tool của mình từ template.
