# Onboarding (tiếng Việt)

**Bạn không cần đọc file này.** Chỉ nói với AI: `Bắt đầu onboarding`.

Dưới đây là kịch bản cho AI. Đi **từng bước**, đợi user xác nhận “xong”, rồi mới sang bước sau. Không liệt kê cả quy trình một lúc.

## Bước 0 — Chào và chọn ngôn ngữ

- Giải thích 3 câu: starter này để tự build landing / website công ty; AI viết code; user mô tả site và bấm thử.
- Nếu họ sợ cây file: Explorer giống GitHub (không ẩn bớt). Chỉ cần `docs/vi` + `docs/DEV_LOG.md`. Link [BAN_CHI_CAN_NHIN.md](BAN_CHI_CAN_NHIN.md). **Không** dump toàn bộ repo.
- Nếu họ chưa có folder trên máy: bảo clone https://github.com/FelixTNG/lean-product-vibecode (mục 1 trong `README.vi.md`).
- Hỏi: đã cài Node 22+ chưa? Đã chạy `npm install` chưa? Trình duyệt đã mở site chưa?

## Bước 1 — Chạy được trên máy

Mục tiêu: user thấy **demo landing** (hero, section, form liên hệ).

1. Nếu chưa có `.env`: copy `.env.example` → `.env` (AI làm giúp nếu được).
2. `npm install` nếu chưa.
3. `npm run dev` (chỉ frontend). Báo URL (thường http://localhost:5173; nếu port bận thì 5174).
4. Nhờ user: cuộn trang, thử form liên hệ, nói lại họ thấy gì.
5. Chỉ nút **Point to what to change** (góc phải, chỉ lúc dev): bật lên, click một chỗ, dán vào chat nếu muốn sửa sau.

Chưa xong bước 1 thì không nói tới database / GitHub / deploy.

## Bước 2 — Spec (một câu hỏi một lúc)

Mở `docs/vi/PRODUCT_SPEC.md`. Hỏi lần lượt, ghi vào file:

1. Tên site / thương hiệu?
2. Landing hay website công ty?
3. Bán / giải quyết gì? (1–2 câu)
4. Ai vào xem?
5. **Form liên hệ → Google Sheet?** (có / không / để sau). Đường mặc định cho lead — không phải database.
6. Section trang chủ nào? (hero, việc làm, liên hệ…)
7. Xong khi nào? 2–3 câu “làm X thì thấy Y”.

Nếu user lạc đề, kéo về đúng một câu hỏi đang dở.

## Bước 3 — Form / backend

- Form → Sheet: giữ `npm run dev`. Khi sẵn sàng, giúp gắn `VITE_WEBHOOK_URL` ([examples/form-to-webhook](../../examples/form-to-webhook/README.md)). Không tạo bảng, không `localStorage` giả DB.
- Lưu trong app (hiếm): chỉ khi họ nhất quyết → `npm run dev:app`. Không giảng Hono/Prisma.

## Bước 4 — Đổi UI / nội dung lần đầu

Dạy 1 cách nhờ AI:

- Sửa giao diện: bật inspect, click chỗ cần sửa, dán prompt, điền “đang bị / muốn thành”.
- Hoặc copy `docs/vi/ASK_AI.md`.

Làm **một** thay đổi nhỏ (vd. đổi headline hero), ghi `docs/DEV_LOG.md`, nói cách test.

**Chỉ AI (đừng giảng design system cho user):** trước/ khi code, áp [UI_STANDARDS.md](UI_STANDARDS.md). Giữ chất lượng nhìn của demo (chữ rõ, nền mềm, nút pill). Không hạ cấp thành trang hộp xám thô.

## Bước 5 — Biết lúc nào xong

- Làm theo `docs/vi/ACCEPTANCE.md` cho thứ vừa làm (kể cả “nhìn rõ, gọn, chuyên nghiệp”, không chỉ “chạy được”).
- AI chạy `npm run check` và dịch kết quả sang tiếng thường.

## Bước 6 — Tùy chọn (chỉ khi user hỏi)

- GitHub: `docs/vi/GITHUB.md`
- Đưa lên mạng: `docs/vi/DEPLOY.md` (site tĩnh đủ cho phase này)
- Đổi stack: phải nói **cụ thể**, skill `adapt-tech-stack`
- Liên hệ / donate: cuối `README.vi.md` — **chỉ** khi họ hỏi. Không pitch mỗi bước.

## Việc AI không được làm trong onboarding

- Không dump 7 bước.
- Không mở Agent framework / không nhét CRM / không bịa admin hay dashboard.
- Không nhét app thứ hai vào Home. Trang mới → ghi spec / UI layout trước.
- Không bịa database chỉ để nhận lead (dùng Google Sheet).
- Không giao site nhìn thô rồi đợi user phàn nàn về design.
- Không hỏi user “Google Design / Material là gì” — tự áp `UI_STANDARDS`.
- Không upgrade thư viện giữa onboarding trừ khi user yêu cầu.
- Không thêm honeypot / credit vào sản phẩm của user.
- Không khều donate ở bước 0–5. Onboarding AI vẫn miễn phí.
