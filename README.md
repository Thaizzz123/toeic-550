# Gate 550 · TOEIC Reading trong 60 ngày

Bản lưu ngày 01/01/2027 từ [Gate 550](https://gate550-toeic-60.elvenbegonia4.chatgpt.site/). Giữ nguyên JavaScript, CSS, ảnh và phông chữ. Đã bỏ đoạn kiểm tra trình duyệt do Cloudflare chèn vào HTML của trang cũ.

## Đưa lên GitHub Pages

1. Giải nén. Mở repo mới trên GitHub, chọn **Add file** rồi **Upload files**. Kéo toàn bộ nội dung đã giải nén vào, gồm cả thư mục fonts. Đặt index.html ngay ở gốc repo. Không tải nguyên ZIP.
2. Chọn **Commit changes**. Vào **Settings**, chọn **Pages**. Trong **Build and deployment**, chọn **Deploy from a branch**, nhánh main và thư mục /(root). Bấm **Save**.
3. Khi triển khai xong, dùng **Visit site** trong Pages. Không cần npm, API key hoặc máy chủ riêng. Các liên kết đề mẫu ETS và IIBC cần Internet.

## Chuyển tiến độ

Trên đúng thiết bị và hồ sơ trình duyệt đã học, mở web cũ. Bấm bánh răng **Cài đặt và sao lưu**, chọn **Tải bản sao**. Giữ tệp JSON riêng, đừng đưa lên GitHub. Mở web mới, chọn **Cài đặt và sao lưu**, bấm **Khôi phục từ tệp** rồi chọn JSON. Kiểm tra ngày học, sổ lỗi và các thẻ đã học. Khôi phục sẽ thay thế tiến độ ở đích. Sao lưu trước nếu đã học ở cả hai nơi.

Tiến độ lưu trong localStorage. Hai repo trên cùng tên miền GitHub Pages có thể dùng chung tiến độ nếu cùng dùng khóa gate550.reading.v2. Các thiết bị không tự đồng bộ.

## Chỉnh sửa

- course.js chứa 60 ngày, 720 mục từ theo ngày và 380 câu hỏi gốc.
- words.js có 5.912 mục bổ sung. Mỗi mục gồm từ hoặc cụm từ, nghĩa và ví dụ.
- bank.js chứa 624 câu dự phòng. Chỉ số đáp án bắt đầu từ 0 cho A.
- main.js xử lý ghép bài, chấm điểm, học thẻ, sổ lỗi, mở khóa, kiểm tra và sao lưu.
- index.html, style.css, gate.svg, sky.png và fonts/ tạo giao diện.

Khi sửa dữ liệu, giữ nguyên thứ tự thẻ và ID nhóm câu hỏi để bản sao lưu cũ vẫn khớp. Nên thêm từ mới ở cuối danh sách. Có thể dùng Format Document trong VS Code trên bản làm việc cho dễ đọc. Giữ ZIP này làm bản gốc.
