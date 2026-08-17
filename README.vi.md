# Lean Product Vibecode

Starter để **người không biết code** tự build **landing page hoặc website công ty** cùng AI.

Bạn viết yêu cầu càng chi tiết càng tốt → AI viết code → bạn test thử → chỉ chỗ cần sửa cho AI.

English: [README.md](README.md)

---

## Bắt đầu (3 bước)

1. Cài [Node.js](https://nodejs.org/) **LTS 22+** và [Cursor](https://cursor.com). Kéo repo về (mục 1 bên dưới, hoặc tải về giải nén ra folder dự án).
2. Mở chat AI, nhắn: `Bắt đầu onboarding`
3. Bấm thử trên trình duyệt. Sửa: bật **Point to what to change** (hộp góc phải) → click chỗ cần sửa → dán vào chat.

Không cần đọc hết README. Không cần biết TypeScript.

---

## Repo này là gì?

Khung vibe-code **site công khai đơn giản** — landing hoặc website công ty nhỏ — không phải file HTML 2.000 dòng, không CRM, không admin.

Phase này mặc định: một trang responsive (hero, vài section, form liên hệ). Lead đổ về **Google Sheet**. Không spaghetti.

Dành cho marketer, founder, ops, và ai dùng Cursor / Claude / Windsurf / Copilot / chat AI bất kỳ.

Demo sẵn: **Northwind Landing** (hero + section + form → Sheet). Mẫu: [examples/](examples/).

Checklist UI/UX (cho AI): [UI_STANDARDS.md](docs/vi/UI_STANDARDS.md). Có luật backend, nhưng **chỉ đúng mức bạn cần** — landing đơn giản không bị nhét đăng nhập.

---

## Khi nào **không** dùng

- App điện thoại native (cửa hàng iOS / Android)
- Đăng nhập nhiều vai trò, realtime (chat/game), hoặc hệ thống lớn đã có team engineer
- Muốn admin / CRM / dashboard (ngoài phạm vi phase này)
- Muốn nhét hết vào một file HTML

Cái này làm **landing và website công ty nhỏ**. App sản phẩm lớn hơn: nói rõ stack với AI hoặc chọn chỗ khác.

---

## Giải quyết vấn đề gì?

Vibe-code “trần” thường ra: một file rối, AI bịa admin lên trang chủ, không biết **xong chưa**, form liên hệ không đi đâu.

Repo gài sẵn: mô tả trước → AI sửa đúng chỗ → checklist “làm X thì thấy Y” → form → Google Sheet → nhật ký sửa.

---

## Ràng buộc

AI cũng phải theo:

- Viết **landing / website công ty của bạn**, không nhét CRM / admin / dashboard
- Mỗi màn một việc — không nhét app thứ hai vào Home
- Form liên hệ → **Google Sheet** mặc định (URL webhook). Không bịa database chỉ để nhận lead
- Sau này cần nhớ dữ liệu **trong app** → chỗ lưu **thật** (opt-in). AI theo [BACKEND_STANDARDS.md](docs/vi/BACKEND_STANDARDS.md) **đúng việc bạn đã nói** (lưu đơn giản thì giữ đơn giản — không bịa đăng nhập/role nếu bạn không kêu)
- Site mặc định phải nhìn rõ, gọn — AI theo [UI_STANDARDS.md](docs/vi/UI_STANDARDS.md); bạn không cần biết jargon design
- Một lần sửa **một** chỗ
- Mật khẩu / key không lên GitHub, không dán vào giao diện
- Cursor không bắt buộc. GitHub không bắt buộc. Đổi công nghệ thì **nói rõ tên** (vd. Laravel)

Trước khi đưa lên mạng: đọc [SECURITY.md](docs/vi/SECURITY.md). Site do AI viết vẫn cần xem mật khẩu — MIT không = “an toàn để public”.

---

## Point to what to change là gì?

Không phải extension. Là **hộp góc phải dưới** khi chạy site trên máy (chỉ lúc dev).

Bật **On** → click nút / ô / chỗ cần sửa → đoạn nhờ AI được copy → dán vào chat → điền “đang sai / muốn ra sao”.

Hoặc copy khung trong [ASK_AI.md](docs/vi/ASK_AI.md).

---

## 1. Kéo về máy

Repo: [github.com/FelixTNG/lean-product-vibecode](https://github.com/FelixTNG/lean-product-vibecode)

**Cách dễ:** [GitHub Desktop](https://desktop.github.com) → **File → Clone repository → URL** → dán link → **Clone** → **Open in Cursor**.

**Hoặc:** **Code → Download ZIP** → giải nén → Cursor → **File → Open Folder**.

**Hoặc terminal:**

```bash
git clone https://github.com/FelixTNG/lean-product-vibecode.git
```

Đã mở folder trong Cursor thì bỏ qua.

Bạn sẽ thấy nhiều file (giống trên GitHub). Bắt đầu với [chỉ mở những chỗ này](docs/vi/BAN_CHI_CAN_NHIN.md). Không dùng Cursor? [AI_TOOLS.md](docs/vi/AI_TOOLS.md).

---

## 2. Làm với AI

1. Chat `Bắt đầu onboarding`
2. Nói site là gì (AI ghi [mô tả sản phẩm](docs/vi/PRODUCT_SPEC.md)).
3. Bấm thử.
4. Sửa bằng **Point to what to change** hoặc [ASK_AI.md](docs/vi/ASK_AI.md).

Nói rõ: *section nào, chỗ nào, đang sai gì, muốn ra sao.*

---

## 3. Tự chạy (nếu không nhờ AI)

```text
copy .env.example .env
npm install
npm run dev
```

Mở link (thường http://localhost:5173). Cuộn trang landing → thử **Send message**.

| Bạn muốn | Gõ |
|---|---|
| Landing / website công ty | `npm run dev` |
| Form → Google Sheet | dán URL Apps Script vào `.env` (`VITE_WEBHOOK_URL`) ([cách làm](examples/form-to-webhook/README.md)) |
| Database trong app (hiếm) | `npm run dev:app` |
| Kiểm tra trước khi đưa lên mạng | `npm run check` |

Đưa lên mạng: [DEPLOY.md](docs/vi/DEPLOY.md). GitHub: [GITHUB.md](docs/vi/GITHUB.md).

---

## File hay dùng

| Việc | Mở |
|---|---|
| Site này là gì | [PRODUCT_SPEC.md](docs/vi/PRODUCT_SPEC.md) |
| Nhờ AI sửa | [ASK_AI.md](docs/vi/ASK_AI.md) |
| Xong chưa? | [ACCEPTANCE.md](docs/vi/ACCEPTANCE.md) |
| Checklist UI/UX (AI) | [UI_STANDARDS.md](docs/vi/UI_STANDARDS.md) |
| Luật backend (AI, chỉ khi lưu trong app) | [BACKEND_STANDARDS.md](docs/vi/BACKEND_STANDARDS.md) |
| Nhật ký sửa site của bạn | [DEV_LOG.md](docs/DEV_LOG.md) |
| Màn / section | [UI_LAYOUT.md](docs/vi/UI_LAYOUT.md) |
| Lead đi đâu | [DATA_SCHEMA.md](docs/vi/DATA_SCHEMA.md) |
| Đưa lên mạng | [DEPLOY.md](docs/vi/DEPLOY.md) |
| GitHub | [GITHUB.md](docs/vi/GITHUB.md) |
| Đừng lộ mật khẩu | [SECURITY.md](docs/vi/SECURITY.md) |

Muốn đổi công nghệ? Nói **rõ tên** với AI. Góp code vào starter gốc: [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Liên hệ & ủng hộ

**Tú (Felix) Nguyễn** · [GitHub](https://github.com/FelixTNG) · [Telegram](https://t.me/felixtunguyen)

Nếu repo này giúp bạn tiết kiệm thời gian hoặc làm việc nhanh hơn, bạn có thể donate cho tôi 1 ly coffee:

- Việt Nam: nhắn [Telegram](https://t.me/felixtunguyen)
- Quốc tế: [GitHub Sponsors](https://github.com/sponsors/FelixTNG)
