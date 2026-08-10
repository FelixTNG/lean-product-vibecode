# Recipe: gửi form đi chỗ khác

Đây là *gửi đi* (Sheet / Make / n8n), không phải chỗ lưu trong tool.

1. Dán link nhận form vào `.env` (dòng `VITE_WEBHOOK_URL`). Không có link thì để trống.
2. Bảo AI: form bấm gửi thì gọi link đó.
3. Mật khẩu / token bí mật: **đừng** dán vào `.env` phía trình duyệt — bảo AI giữ trên server.
4. Checklist: bấm gửi → bên Sheet / Make nhận được một dòng.
