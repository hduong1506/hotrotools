# Study Desk — Remote Learning Helper

Bản chia module từ giao diện Study Desk hiện tại. Dùng cho ghi chú, tự ôn tập và gợi ý quy trình học; không tự đọc tài khoản OLM, không tự chọn đáp án và không tự nộp bài.

## Cấu trúc

- `index.html`: chạy bản độc lập để thử giao diện.
- `core/storage.js`: lưu ghi chú và thẻ ôn tập trong localStorage.
- `core/analyzer.js`: tạo khung hướng dẫn học tập chung từ nội dung người học tự nhập.
- `core/interface.js`: giao diện Shadow DOM, dùng được trên trang độc lập hoặc dạng overlay.
- `core/main.js`: sự kiện và điều phối chức năng.
- `tampermonkey/loader.user.js`: Userscript gọi các module đã xuất bản trên GitHub Pages.

## Cập nhật GitHub Pages

Repository dự kiến: `https://github.com/hduong1506/hotrotools`

Trong Settings → Pages, chọn Deploy from a branch → `main` → `/ (root)`.

Sau khi Pages hoạt động, kiểm tra từng URL:
- `https://hduong1506.github.io/hotrotools/core/storage.js`
- `https://hduong1506.github.io/hotrotools/core/analyzer.js`
- `https://hduong1506.github.io/hotrotools/core/interface.js`
- `https://hduong1506.github.io/hotrotools/core/main.js`

## Cài Userscript

Mở `tampermonkey/loader.user.js`, sao chép toàn bộ nội dung và tạo Userscript mới trong Tampermonkey. Lưu lại rồi truy cập OLM.

Tampermonkey dùng `@require` để tải các module theo thứ tự khai báo, không dùng `eval` để thực thi nội dung tải về.

## Chạy thử bản độc lập

Mở `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code.

## Quyền riêng tư

Ghi chú và thẻ ôn tập được lưu trong localStorage của từng trình duyệt. Không đưa API key hoặc dữ liệu nhạy cảm vào repository công khai.
