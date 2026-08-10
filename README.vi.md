# Lean Product Vibecode

Starter để **người không biết code** tự build web-tool thật cùng AI.

Bạn nói muốn tool gì → AI viết → bạn bấm thử → chỗ sai thì nói. Không cần biết TypeScript.

Tiếng Anh: [README.md](README.md)

---

## Repo này là gì?

Khung sẵn để vibe-code **sản phẩm**, không phải file `index.html` 2.000 dòng, không phải agent framework nặng.

Mặc định chỉ cần xem / tính trên trình duyệt. Cần nhớ dữ liệu sau khi tắt máy thì mới bật chỗ lưu thật. Không spaghetti.

Dành cho marketer, ops, founder, và ai dùng Cursor / Claude / Windsurf / Copilot / chat AI bất kỳ. Không phải template CRM.

---

## Giải quyết vấn đề gì?

Vibe-code “trần” thường ra:

- Một file rối, sửa không biết đụng chỗ nào
- AI đoán “cái nút xấu” rồi hỏng chỗ khác
- Không biết tool **xong chưa**
- Tưởng đã lưu dữ liệu — thật ra tắt máy là mất, hoặc giả lưu lung tung

Repo này gài sẵn: mô tả sản phẩm trước → AI sửa đúng chỗ → checklist “làm X thì thấy Y” → nhật ký sửa để lần sau còn tìm được.

---

## Ràng buộc

Để tool không nát. AI cũng phải theo:

- Viết **tool của bạn**, không nhét CRM / marketing mẫu
- Chỉ tính / hiện ra → **không** bịa chỗ lưu
- Cần nhớ dữ liệu → chỗ lưu **thật** (không giả bằng nhớ tạm trên trình duyệt)
- Một lần sửa **một** chỗ — không viết lại cả trang vì một nút
- Mật khẩu / key không lên GitHub, không dán vào giao diện
- Cursor không bắt buộc. GitHub không bắt buộc. Đổi công nghệ (vd. Laravel) thì phải **nói rõ tên**

---

## Giúp tối ưu thế nào?

- **AI bớt đoán:** spec + [cách nhờ sửa](docs/vi/ASK_AI.md) + bấm **Point to what to change**
- **Bớt sợ file:** cây bên trái cố ý ít — [chỉ mở những chỗ này](docs/vi/BAN_CHI_CAN_NHIN.md)
- **Hai chế độ rõ:** xem / tính = `npm run dev`. Nhớ dữ liệu = `npm run dev:app`
- **Biết lúc nào xong:** [checklist](docs/vi/ACCEPTANCE.md) + `npm run check` (xanh = ổn)
- **Sửa không lạc:** [nhật ký tool của bạn](docs/DEV_LOG.md) — không phải changelog starter này

Lần đầu: nói với AI một câu `Bắt đầu onboarding`. Không cần đọc hết README.

---

## 1. Kéo về máy

Cài [Node.js](https://nodejs.org/) bản **LTS 22+** và [Cursor](https://cursor.com).

Repo: [github.com/FelixTNG/lean-product-vibecode](https://github.com/FelixTNG/lean-product-vibecode)

**Cách dễ:** [GitHub Desktop](https://desktop.github.com) → **File → Clone repository → URL** → dán link repo → **Clone** → **Open in Cursor**.

**Hoặc:** nút **Code → Download ZIP** → giải nén → Cursor → **File → Open Folder**.

**Hoặc terminal:**

```bash
git clone https://github.com/FelixTNG/lean-product-vibecode.git
```

Đã mở folder trong Cursor thì bỏ qua mục này.

---

## 2. Chỉ nói một câu

Mở chat AI, gửi:

> Bắt đầu onboarding

AI hỏi từng bước. Bạn trả lời.

Không dùng Cursor? [docs/vi/AI_TOOLS.md](docs/vi/AI_TOOLS.md).

---

## 3. Bạn làm gì với AI

1. Nói tool làm việc gì (AI ghi vào [mô tả sản phẩm](docs/vi/PRODUCT_SPEC.md)).
2. Bấm thử trên trình duyệt.
3. Muốn sửa: bật **Point to what to change** → click chỗ đó → dán vào chat. Hoặc copy [docs/vi/ASK_AI.md](docs/vi/ASK_AI.md).

Nói rõ: *màn nào, chỗ nào, đang sai gì, muốn ra sao.*

---

## 4. Tự chạy (nếu không nhờ AI)

```text
copy .env.example .env
npm install
npm run dev
```

Mở link hiện ra (thường http://localhost:5173). Nhập tên + số → **Calculate**.

| Bạn muốn | Gõ |
|---|---|
| Xem / tính toán | `npm run dev` |
| Lưu dữ liệu | `npm run dev:app` |
| Xem dữ liệu đã lưu | `npm run db:studio` |
| Kiểm tra trước khi đưa lên mạng | `npm run check` |

Cần nhớ dữ liệu sau khi tắt máy không? Có → bảo AI bật lưu. Không → chỉ `npm run dev`.

Đưa lên mạng: [docs/vi/DEPLOY.md](docs/vi/DEPLOY.md). Đẩy lên GitHub: [docs/vi/GITHUB.md](docs/vi/GITHUB.md).

---

## File hay dùng

| Việc | Mở |
|---|---|
| Tool này làm gì | [docs/vi/PRODUCT_SPEC.md](docs/vi/PRODUCT_SPEC.md) |
| Nhờ AI sửa | [docs/vi/ASK_AI.md](docs/vi/ASK_AI.md) |
| Xong chưa? | [docs/vi/ACCEPTANCE.md](docs/vi/ACCEPTANCE.md) |
| Nhật ký sửa tool của bạn | [docs/DEV_LOG.md](docs/DEV_LOG.md) |
| Màn hình | [docs/vi/UI_LAYOUT.md](docs/vi/UI_LAYOUT.md) |
| Dữ liệu lưu gì | [docs/vi/DATA_SCHEMA.md](docs/vi/DATA_SCHEMA.md) |
| Đưa lên mạng | [docs/vi/DEPLOY.md](docs/vi/DEPLOY.md) |
| GitHub | [docs/vi/GITHUB.md](docs/vi/GITHUB.md) |
| Đừng lộ mật khẩu | [docs/vi/SECURITY.md](docs/vi/SECURITY.md) |

Muốn đổi công nghệ (vd. Laravel)? Nói **rõ tên** với AI. Góp code vào starter gốc: [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Liên hệ & ủng hộ

**Tú (Felix) Nguyễn** · [GitHub](https://github.com/FelixTNG) · [Telegram](https://t.me/felixtunguyen)

Nếu repo này giúp bạn tiết kiệm thời gian hoặc làm việc nhanh hơn, bạn có thể donate cho tôi 1 ly coffee:

- Việt Nam: nhắn [Telegram](https://t.me/felixtunguyen)
- Quốc tế: [GitHub Sponsors](https://github.com/sponsors/FelixTNG)
