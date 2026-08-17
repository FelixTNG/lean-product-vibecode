# Kiến trúc (cho AI — user không cần đọc)

```text
src/                 UI Vite React (demo Northwind Landing)
  components/        Header, Hero, section, ContactForm, Footer
  services/          Gọi từ trình duyệt (health, webhook → Sheet)
  dev/DevInspect.tsx Overlay inspect, chỉ dev
server/              API Hono tùy chọn (phase này hiếm dùng)
  routes/health.ts   GET /api/health
  routes/records.ts  CRUD /api/records
prisma/              Schema + migrate
prisma.config.ts     DATABASE_URL (Prisma 7)
generated/prisma     Prisma Client (gitignore, postinstall)
server/src/lib/db.ts adapter better-sqlite3 (opt-in)
docs/DEV_LOG.md      Mục lục sửa site (không phải changelog starter)
docs/*/UI_STANDARDS.md  Checklist UI/UX
docs/*/BACKEND_STANDARDS.md  Checklist API khi bật server/ (AIP + OWASP + 12-factor)
skills/              Skill không phụ thuộc IDE
```

Vite proxy `/api` → `http://127.0.0.1:8787` khi `npm run dev` / `dev:app`.

Form liên hệ gửi `VITE_WEBHOOK_URL` (Google Sheet). Không gọi `/api/records` trừ khi spec cần lưu trong app. Đổi/thêm API → theo `BACKEND_STANDARDS`.

Sau `adapt-tech-stack`, viết lại file này cho runtime mới.
