# Chuẩn UI (phase này)

Cho **AI** (và người tò mò). User **không cần** đọc file này.

**Làm bằng Tailwind + token CSS trong repo.** **Không** cài package [Material Web](https://m3.material.io/develop/web). **Không** copy docs Material vào codebase.

Tham khảo nguyên tắc (vai trò màu, thang chữ, nền tonal, motion):

- [Google Design](https://design.google/)
- [Material Design 3](https://m3.material.io/) — web: [m3.material.io/develop/web](https://m3.material.io/develop/web)

Map sang token `primary` / `surface` / `on-surface` / `outline` trong `src/index.css`. Demo Northwind là **mức sàn** về nhìn.

## Hierarchy

- Viewport đầu: brand + một headline + một câu ngắn + một nhóm CTA. Không nhồi số liệu/lịch/chip vào hero.
- Mỗi section một việc.
- Brand thấy rõ ở hero, không chỉ chữ nhỏ trên nav.

## Layout & khoảng trắng

- Mobile-first; đọc được ~375px; không cuộn ngang.
- Khoảng trắng rộng; nền tonal mềm + đổ bóng nhẹ hơn viền nặng.
- Form có thể trên bề mặt nâng; section nội dung thường phẳng.

## Chữ & màu

- Font gần Google (vd. Google Sans Flex).
- Thang: hero ~`text-5xl`/`text-6xl`, section ~`text-3xl`/`text-4xl`, body `text-lg`.
- Dùng token starter — primary xanh kiểu Material, không tím-trắng sáo.
- Contrast cao.

## Nút / ô nhập

- CTA chính: pill + elevation nhẹ.
- CTA phụ: outlined / tonal pill.
- Input: `rounded-xl`, focus ring rõ, luôn có nhãn.

## Motion

- Tối đa 2–3 chuyển động. Easing: `cubic-bezier(0.2, 0, 0, 1)`.

## Form (liên hệ → Sheet)

- Nhãn nhìn thấy; lỗi tiếng thường; báo rõ khi chưa có Sheet.
- Vùng bấm ≥ ~44px trên mobile.

## Đừng

- Admin / dashboard trên Home công khai.
- Badge nổi trên hero; nhiều CTA tranh nhau.
- Glow AI / neon / emoji.
- Hỏi user “Material / Google Design là gì” — tự áp file này.

Không chắc: ít phần tử hơn, chữ rõ hơn, bề mặt mềm hơn.
