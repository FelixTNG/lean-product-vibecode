# Lead đi đâu?

Mặc định: **Google Sheet** qua webhook form liên hệ (`VITE_WEBHOOK_URL`). Không lưu database trong app.

Ghi ở đây mỗi dòng form cần những gì, tiếng thường:

- [vd. họ tên]
- [vd. email]
- [vd. nội dung]
- [vd. thời gian gửi]

Cách làm: [examples/form-to-webhook](../../examples/form-to-webhook/README.md).

## Database trong app (hiếm)

Chỉ khi sau này cần dữ liệu **trong** sản phẩm (không chỉ Sheet), tick và chạy `npm run dev:app`:

- [ ] Cần lưu / sửa / xóa trong app

Rồi liệt kê ô cần nhớ. AI lo chỗ lưu. Bạn không cần SQL.

AI: khi code, theo [BACKEND_STANDARDS.md](BACKEND_STANDARDS.md).
