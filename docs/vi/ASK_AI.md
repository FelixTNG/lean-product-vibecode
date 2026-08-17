# Nhờ AI sửa

Cách nhanh: chạy site trên máy → hộp **Point to what to change** góc phải (không phải extension) → bật On → click chỗ cần sửa → dán vào chat → điền 2 dòng cuối.

Hoặc copy khung dưới. Có ảnh thì đính kèm.

## Sửa giao diện

```text
Màn / section: [ ]
Chỗ nào: [tên nút / chỗ nhìn thấy]
Đang bị: [ ]
Muốn thành: [ ]
Theo docs/vi/UI_STANDARDS.md
```

## Sửa cách chạy (form / Sheet)

```text
Chức năng: [vd. form liên hệ → Google Sheet]
Tôi đã làm: [ ]
Thấy sai: [ ]
Muốn thấy: [ ]
```

## Thêm section hoặc trang

Sửa [PRODUCT_SPEC.md](PRODUCT_SPEC.md) và [UI_LAYOUT.md](UI_LAYOUT.md) trước (ghi tên + việc của nó). Rồi:

```text
Tôi đã cập nhật mô tả sản phẩm. Hãy thêm: [tên].
Section hoặc trang riêng — không nhét admin vào Home.
Theo docs/vi/UI_STANDARDS.md
Chỉ tôi cách bấm thử.
```

## Gắn form → Google Sheet

```text
Giúp tôi gửi form liên hệ sang Google Sheet.
Dùng VITE_WEBHOOK_URL. Đừng bịa database hay admin.
Chỉ examples/form-to-webhook nếu cần.
```

## Xóa việc

```text
Xóa chức năng: [tên].
Đừng làm hỏng chỗ khác. Chỉ tôi cách kiểm tra.
```
