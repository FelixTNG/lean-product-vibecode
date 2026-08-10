# Lean Product Vibecode

Starter để **người không biết code** tự build web-tool thật cùng AI.

Bạn nói muốn tool gì → AI viết → bạn bấm thử → chỗ sai thì nói.

Tiếng Anh: [README.md](README.md)

---

## Bắt đầu (3 bước)

1. Cài [Node.js](https://nodejs.org/) **LTS 22+** và [Cursor](https://cursor.com). Kéo repo về (mục 1 bên dưới, hoặc [GitHub Desktop](https://desktop.github.com)).
2. Mở chat AI, gửi: `Bắt đầu onboarding`
3. Bấm thử trên trình duyệt. Sửa: bật **Point to what to change** (hộp góc phải) → click chỗ đó → dán vào chat.

Không cần đọc hết README. Không cần biết TypeScript.

---

## Repo này là gì?

Khung vibe-code **sản phẩm** — không phải file HTML 2.000 dòng, không phải agent framework nặng.

Mặc định: xem / tính trên trình duyệt. Cần nhớ dữ liệu sau khi tắt máy → chỗ lưu **thật**. Không spaghetti.

Dành cho marketer, ops, founder, và ai dùng Cursor / Claude / Windsurf / Copilot / chat AI bất kỳ. Không phải template CRM.

Demo sẵn: **Hello Product** (nhập tên + số → lời chào + nhân đôi). Mẫu cho AI (tiếng Anh): [examples/](examples/).

---

## Khi nào **không** dùng

- App điện thoại native (cửa hàng iOS / Android)
- Cần đăng nhập nhiều vai trò, realtime (chat/game), hoặc hệ thống lớn đã có team engineer
- Muốn nhét hết vào một file HTML

Cái này làm **web-tool nhỏ → vừa**. Lớn hơn thì nói rõ với AI hoặc chọn stack khác.

---

## Giải quyết vấn đề gì?

Vibe-code “trần” thường ra: một file rối, AI đoán rồi hỏng chỗ khác, không biết **xong chưa**, tưởng đã lưu mà tắt máy là mất.

Repo gài sẵn: mô tả sản phẩm trước → AI sửa đúng chỗ → checklist “làm X thì thấy Y” → nhật ký sửa.

---

## Ràng buộc

AI cũng phải theo:

- Viết **tool của bạn**, không nhét CRM mẫu
- Chỉ tính / hiện ra → **không** bịa chỗ lưu
- Cần nhớ dữ liệu → chỗ lưu **thật**
- Một lần sửa **một** chỗ
- Mật khẩu / key không lên GitHub, không dán vào giao diện
- Cursor không bắt buộc. GitHub không bắt buộc. Đổi công nghệ thì **nói rõ tên** (vd. Laravel)

Trước khi đưa lên mạng: đọc [SECURITY.md](docs/vi/SECURITY.md). Tool do AI viết vẫn cần xem mật khẩu / quyền truy cập — MIT không = “an toàn để public”.

---

## Point to what to change là gì?

Không phải extension. Là **hộp góc phải dưới** khi chạy tool trên máy (chỉ lúc dev).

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

Cây file bên trái cố ý ít: [chỉ mở những chỗ này](docs/vi/BAN_CHI_CAN_NHIN.md). Không dùng Cursor? [AI_TOOLS.md](docs/vi/AI_TOOLS.md).

---

## 2. Làm với AI

1. Nói tool làm gì (AI ghi [mô tả sản phẩm](docs/vi/PRODUCT_SPEC.md)).
2. Bấm thử.
3. Sửa bằng **Point to what to change** hoặc [ASK_AI.md](docs/vi/ASK_AI.md).

Nói rõ: *màn nào, chỗ nào, đang sai gì, muốn ra sao.*

---

## 3. Tự chạy (nếu không nhờ AI)

```text
copy .env.example .env
npm install
npm run dev
```

Mở link (thường http://localhost:5173). Nhập tên + số → **Calculate**.

| Bạn muốn | Gõ |
|---|---|
| Xem / tính toán | `npm run dev` |
| Lưu dữ liệu | `npm run dev:app` |
| Xem dữ liệu đã lưu | `npm run db:studio` |
| Kiểm tra trước khi đưa lên mạng | `npm run check` |

Cần nhớ dữ liệu sau khi tắt máy? Có → bảo AI bật lưu. Không → chỉ `npm run dev`.

Đưa lên mạng: [DEPLOY.md](docs/vi/DEPLOY.md). GitHub: [GITHUB.md](docs/vi/GITHUB.md).

---

## File hay dùng

| Việc | Mở |
|---|---|
| Tool này làm gì | [PRODUCT_SPEC.md](docs/vi/PRODUCT_SPEC.md) |
| Nhờ AI sửa | [ASK_AI.md](docs/vi/ASK_AI.md) |
| Xong chưa? | [ACCEPTANCE.md](docs/vi/ACCEPTANCE.md) |
| Nhật ký sửa tool của bạn | [DEV_LOG.md](docs/DEV_LOG.md) |
| Màn hình | [UI_LAYOUT.md](docs/vi/UI_LAYOUT.md) |
| Dữ liệu lưu gì | [DATA_SCHEMA.md](docs/vi/DATA_SCHEMA.md) |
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
