# Onboarding (tiếng Việt)

**Bạn không cần đọc file này.** Chỉ nói với AI: `Bắt đầu onboarding`.

Dưới đây là kịch bản cho AI. Đi **từng bước**, đợi user xác nhận “xong”, rồi mới sang bước sau. Không liệt kê cả quy trình một lúc.

## Bước 0 — Chào và chọn ngôn ngữ

- Giải thích 3 câu: đây là starter để tự build web-tool; AI viết code; user mô tả sản phẩm và bấm thử.
- Nếu họ sợ cây file: nói Explorer đã giản; chỉ cần `docs/vi` + `docs/DEV_LOG.md`. Link [BAN_CHI_CAN_NHIN.md](BAN_CHI_CAN_NHIN.md). **Không** dump toàn bộ repo.
- Nếu họ chưa có folder trên máy: bảo clone https://github.com/FelixTNG/lean-product-vibecode (mục 1 trong `README.vi.md`).
- Hỏi: đã cài Node 20+ chưa? Đã chạy `npm install` chưa? Trình duyệt đã mở tool chưa?

## Bước 1 — Chạy được trên máy

Mục tiêu: user thấy màn **Hello Product**.

1. Nếu chưa có `.env`: copy `.env.example` → `.env` (AI làm giúp nếu được).
2. `npm install` nếu chưa.
3. `npm run dev` (chỉ frontend). Báo URL (thường http://localhost:5173; nếu port bận thì 5174).
4. Nhờ user: nhập một tên + một số, bấm **Calculate**, nói lại họ thấy gì.
5. Chỉ nút **Point to what to change** (góc phải, chỉ lúc dev): bật lên, click một nút, dán vào chat nếu muốn sửa UI sau này.

Chưa xong bước 1 thì không nói tới database / GitHub / deploy.

## Bước 2 — Spec (một câu hỏi một lúc)

Mở `docs/vi/PRODUCT_SPEC.md`. Hỏi lần lượt, ghi vào file:

1. Tool tên gì?
2. Giải quyết việc gì? (1–2 câu)
3. Ai dùng?
4. **Có cần lưu dữ liệu không?** (có / không). Đây là câu quan trọng nhất.
5. Liệt kê 1–3 chức năng đầu (input → output).
6. Xong khi nào? 2–3 câu “làm X thì thấy Y”.

Nếu user lạc đề, kéo về đúng một câu hỏi đang dở.

## Bước 3 — Backend chỉ khi cần

- Spec **không** lưu data → giữ `npm run dev`. Không tạo bảng, không `localStorage` giả DB.
- Spec **có** lưu data → `npm run dev:app`, giải thích status “đã bật lưu”, có thể mở `npm run db:studio` để *nhìn* dữ liệu. Không giảng Hono/Prisma.

## Bước 4 — Đổi UI / logic lần đầu

Dạy 1 cách nhờ AI (không nhồi 4 template):

- Sửa giao diện: bật inspect, click chỗ cần sửa, dán prompt, điền “đang bị / muốn thành”.
- Hoặc copy `docs/vi/ASK_AI.md`.

Làm **một** thay đổi nhỏ cùng user (ví dụ đổi nhãn nút Calculate), ghi `docs/DEV_LOG.md`, nói cách test.

## Bước 5 — Biết lúc nào xong

- Làm theo `docs/vi/ACCEPTANCE.md` cho thứ vừa làm.
- AI chạy `npm run check` và dịch kết quả sang tiếng thường.

## Bước 6 — Tùy chọn (chỉ khi user hỏi)

- GitHub: `docs/vi/GITHUB.md` (không bắt buộc).
- Đưa lên mạng: `docs/vi/DEPLOY.md` (FE-only vs full app).
- Đổi stack (Laravel/PHP…): phải nói **cụ thể**, skill `adapt-tech-stack`.
- Liên hệ / donate: cuối `README.vi.md` — **chỉ** khi họ hỏi tác giả hoặc muốn ủng hộ. Không pitch mỗi bước.

## Việc AI không được làm trong onboarding

- Không dump 7 bước.
- Không mở Agent framework / không nhét CRM mẫu.
- Không upgrade Prisma/Tailwind giữa onboarding trừ khi user yêu cầu.
- Không thêm honeypot / credit vào sản phẩm của user.
- Không khều donate ở bước 0–5. Onboarding AI vẫn miễn phí.
