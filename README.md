# Study Desk

Giao diện web hỗ trợ tổ chức việc học, ghi chú video/phiếu học tập và tự tạo thẻ ôn tập. Thiết kế đen-vàng dựa trên cảm hứng thị giác từ ảnh tham khảo, không sao chép mã nguồn của trang bên thứ ba.

## Chạy thử
Mở `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code.

## Đưa lên GitHub Pages
1. Tạo repository GitHub mới.
2. Chép toàn bộ nội dung thư mục `study-desk/` vào repository.
3. Chạy:
   ```bash
   git init
   git add .
   git commit -m "Create Study Desk"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPOSITORY.git
   git push -u origin main
   ```
4. Trên GitHub: **Settings → Pages → Deploy from a branch → main → /(root) → Save**.

## Tính năng hiện có
- Giao diện responsive đen-vàng.
- Dán nội dung do người học cung cấp để nhận khung hướng dẫn học tập.
- Ghi chú video với mốc thời gian và ghi chú phiếu học tập.
- Tạo thẻ ôn tập bằng câu hỏi và câu trả lời tự nhập.
- Lưu dữ liệu cục bộ trong trình duyệt bằng `localStorage`.

## Giới hạn và quyền riêng tư
- Đây là bản frontend mẫu, chưa kết nối AI/backend và không tự đọc nội dung tài khoản OLM.
- Không tự giải, chọn đáp án, tự bấm hoặc nộp bài kiểm tra.
- Không có tính năng nhận dạng video hoặc OCR phiếu; người học có thể tự dán nội dung cần ghi chú.
- Dữ liệu nằm trong bộ nhớ trình duyệt hiện tại; xóa dữ liệu website có thể làm mất ghi chú.
- GitHub Pages là hosting tĩnh. Không đưa API key, mật khẩu hay dữ liệu riêng tư vào repository công khai.
