# Kiến trúc (cho AI — user không cần đọc)

```text
src/                 UI Vite React (Hello Product)
  components/        Tách theo chức năng
  services/          Gọi từ trình duyệt (health, webhook)
  dev/DevInspect.tsx Overlay inspect, chỉ dev
server/              API Hono tùy chọn
  routes/health.ts   GET /api/health
  routes/records.ts  CRUD /api/records
prisma/              Schema + migrate
prisma.config.ts     DATABASE_URL (Prisma 7)
generated/prisma     Prisma Client (gitignore, postinstall)
server/src/lib/db.ts adapter better-sqlite3 (opt-in)
docs/DEV_LOG.md      Mục lục sửa tool (không phải changelog starter)
skills/              Skill không phụ thuộc IDE
```

Vite proxy `/api` → `http://127.0.0.1:8787` khi `npm run dev` / `dev:app`.

Hello Product không gọi `/api/records` trừ khi spec yêu cầu persist.

Sau `adapt-tech-stack`, viết lại file này cho runtime mới.
