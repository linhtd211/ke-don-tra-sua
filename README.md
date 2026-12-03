# Kê Đơn Chill v1.2.1

Project Firebase: `trasuachill-93e26`. Web tĩnh, không cần npm hay build.

## Cấu hình
1. Cấu hình Web App đã được điền sẵn trong `firebase-config.js`. Không cần sửa.
2. Authentication > Sign-in method > Anonymous > Enable.
3. Firestore Database > Create database (production mode), sau đó Rules > thay bằng nội dung `firestore.rules` > Publish. Chỉ dùng project riêng của app.
4. GitHub: tạo repository, upload toàn bộ nội dung ZIP đã giải nén vào thư mục gốc (bao gồm assets). Settings > Pages > Deploy from a branch > main > /(root) > Save. Mở URL Pages. Nếu cần, thêm hostname github.io của anh vào Authentication > Settings > Authorized domains.
5. Thử hai trình duyệt/điện thoại: đặt món, xem giỏ chung, in A4/80mm. Chỉ đặt thật khi trạng thái đã đồng bộ. Tải lại trang khi qua ngày mới (giờ Việt Nam).

## Giới hạn
- Thiếu apiKey/appId hoặc lỗi mạng: không chốt đơn, không tự lưu đơn giả vào localStorage.
- Anonymous chỉ dùng thử: bất kỳ người nào có cấu hình công khai đều có thể xác thực và đọc đơn; chưa giới hạn thành viên, chưa có admin. Chỉ chủ đơn được hủy/đánh dấu thanh toán. Không nhập thông tin bệnh nhân. Giá do client gửi, chưa xác thực server.
- Không đưa service account/private key lên GitHub. Firebase Web config không phải khóa bí mật; Rules mới kiểm soát truy cập.
- Chưa kiểm thử trên Firebase thật hay máy in. Bill HTML: chọn đúng khổ giấy trong driver, tắt header/footer. Không cần chụp màn hình.
- Menu và ảnh giữ nguyên từ v1.1, chưa đối chiếu lại giá với menu gốc.
