# Chạy trên máy & đưa lên mạng

Cần [Node.js](https://nodejs.org/) bản **LTS 22+**.

## Trên máy bạn

1. Copy file `.env.example` thành `.env` (AI làm giúp được).
2. `npm install`
3. Landing / website công ty: `npm run dev` → mở http://localhost:5173
4. Form → Google Sheet: gắn `VITE_WEBHOOK_URL` ([cách làm](../../examples/form-to-webhook/README.md))
5. Database trong app (hiếm): `npm run dev:app`
6. Kiểm tra: `npm run check` (xanh = ổn)

Hỏng thường gặp:

- Không mở được trang → cổng đang bị chiếm, tắt cửa sổ cũ hoặc bảo AI đổi cổng
- Quên `.env` → copy lại từ `.env.example`
- Form báo chưa có Sheet → thêm `VITE_WEBHOOK_URL` rồi chạy lại `npm run dev`

## Đưa lên mạng

Nói với AI: *đưa site lên mạng giúp*. Bạn chỉ cần biết:

| Site của bạn | Đưa lên đâu |
|---|---|
| Landing / website công ty (phase này) | Vercel hoặc Cloudflare Pages (miễn phí, 1 click) |
| Sau này có DB trong app | Railway / Render / Fly — bảo AI. **Đừng** để DB trên Vercel |

Mật khẩu / key chỉ dán trên trang host. URL webhook Sheet cũng để trong biến môi trường host.

Xong khi: mở link public, làm đúng checklist [ACCEPTANCE.md](ACCEPTANCE.md), không lộ file `.env`.
