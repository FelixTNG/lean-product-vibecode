# Chạy trên máy & đưa lên mạng

Cần [Node.js](https://nodejs.org/) bản **LTS 22+**.

## Trên máy bạn

1. Copy file `.env.example` thành `.env` (AI làm giúp được).
2. `npm install`
3. Chỉ xem / tính: `npm run dev` → mở http://localhost:5173
4. Cần nhớ dữ liệu: `npm run dev:app` → cùng trang web, thêm chỗ lưu
5. Xem dữ liệu đã lưu: `npm run db:studio`
6. Kiểm tra: `npm run check` (xanh = ổn)

Hỏng thường gặp:

- Không mở được trang → cổng đang bị chiếm, tắt cửa sổ cũ hoặc bảo AI đổi cổng
- Quên `.env` → copy lại từ `.env.example`
- Dòng “chưa bật lưu” khi `npm run dev` → đúng vậy; cần lưu thì `npm run dev:app`

## Đưa lên mạng

Nói với AI: *đưa tool lên mạng giúp*. Bạn chỉ cần biết:

| Tool của bạn | Đưa lên đâu |
|---|---|
| Không lưu dữ liệu | Vercel hoặc Cloudflare Pages (miễn phí, 1 click) |
| Có lưu dữ liệu | Railway / Render / Fly — bảo AI setup. **Đừng** để dữ liệu trên Vercel (mất) |

Mật khẩu / key chỉ dán trên trang host, không dán vào GitHub.

Xong khi: mở link public, làm đúng checklist [ACCEPTANCE.md](ACCEPTANCE.md), không lộ file `.env`.
