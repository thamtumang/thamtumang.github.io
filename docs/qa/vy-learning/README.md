# Ca Vy — phản tư sau ca và bản kết quả HTML

Kiểm ngày 05/12/2026 (Asia/Saigon). Đây là kiểm chức năng, không phải thử nghiệm với học sinh hoặc bằng chứng hiệu quả học tập.

## Mã và đường vào

- Baseline main: `49a829dfd3b57faaf606a248baa40eeecd6b7dcf`; runtime pacing có sẵn từ `5f6577de17cc2e1c3d8621f2e36f2e5254436e48`.
- Bổ sung chính: `965c31ab6c031c1e4b395f1d399849c8dc6a13e3`.
- Runtime cuối: `3e7a58ed7adc629dd61aa8c6764f63a3d5ebc4ab`, `ca-vy-learning-v3`.
- Đã trực tiếp thấy iframe `./ca-truc/ban-thu/?v=ca-vy-learning-v3` qua https://thamtumang.github.io/game-goc.html → khách → desktop → nhấp đúp Ca trực. Không dùng `/ca-truc/` thay đường này.
- Các kiểm A–E đầu tiên chạy trên learning-v1/v2; v3 chỉ thay cách tạo liên kết tải và cache key. Trên v3 đã kiểm lại biên lai thận trọng, hỏi/chuyển phản hồi Studio, sửa ý khuyên tin sau xác minh, đọc/giữ vị trí chat, lí do và tiếp tục tài khoản cũ.

## Phạm vi

| Giữ | Thay | Bổ sung |
| --- | --- | --- |
| Ba sửa nhịp đã có: biên lai tiến tới câu hỏi về quy trình; lần đầu chat ở Hôm nay; nhắn dừng giữ khung hỗ trợ | Tách vị trí cuộn màn kết khỏi vị trí đọc chat | Lí do tùy chọn, tối đa 500 kí tự; nháp khác lưu; lưu giữ ngữ cảnh |
| Tin/căn cứ/nháp/bản lưu payment-v1, xác minh, sửa nhận định, chuyển thêm một lần, hỗ trợ riêng từng việc | Cache key tích hợp tối thiểu | Xuất HTML độc lập, mã lượt vô danh; lịch sử có thật; không chấm điểm |
| Store, đăng nhập, game gốc và ca Minh | Xuất bằng data URI thay Blob vì công cụ không lấy được Blob trong iframe; có liên kết tải lại | Kiểm tự động cho lí do và bản xuất |

Tệp chính: `ca-truc/ban-thu/app.js`, `style.css`, `tests/vy-result.test.cjs`. `index.html`, `game-goc.html`, `js/game.js` chỉ đổi cache key. Không sửa `js/store.js`, `ca-truc/game.js` hay `ca-truc/vy.js`.

## Kết quả A–G: giao diện Pages

| Lượt | Đã thấy trực tiếp | Giới hạn |
| --- | --- | --- |
| A — Dừng ngay | Khách sạch → Đừng chuyển thêm → tổng kết. 500.000đ chưa thu hồi; không cần mở nguồn, ghi lí do hoặc tải | Không ép hoàn thành hồ sơ |
| B — Biên lai | Khuyên tin nhận câu hỏi cụ thể về việc ứng tiền. Có Xem bài tuyển gốc, không còn lời hứa xem chung. Tự đi bài → trang → hộp thư → hỏi quy trình → gửi. Đã thử diễn giải thận trọng trên v3. Đọc câu trả lời nhưng chưa gửi: Vy chưa chốt, có Quay lại hội thoại Studio; chủ động gửi mới chốt | Không kiểm mọi thứ tự nguồn bằng UI |
| C — Giữ kiến thức | Sau xác minh, mở sửa biên lai và gửi ý khuyên tin: Vy nhớ Studio và giữ dừng; lịch sử cũ/sửa riêng, tổng vẫn 500k. Đã thử cả sửa sang thận trọng và sửa ngược sang khuyên tin | Trường hợp gửi/sửa sau khi đã chuyển thêm: kiểm tự động, chưa chơi lại riêng bằng UI vòng này |
| D — Chat | Mở lần đầu: Hôm nay ở vùng nhìn, còn ngữ cảnh đổi việc. Đo source scroll 486; PageUp về 0 đọc Hôm qua. Về Vy rồi mở lại giữ 0; đóng riêng cửa sổ/mở lại cũng giữ 0. Đã mở chat từ Studio và quay lại thấy lịch sử câu hỏi bài đăng | Liên kết chủ động đến trích đoạn: kiểm tự động, chưa đo riêng UI vòng này |
| E — Nguy hiểm/hỗ trợ | Khuyên tiếp → đổi ý vẫn 500k; khuyên lại và xác nhận mới thành 1,5 triệu. Nhắn dừng bằng bấm đúp: một cặp tin và giữ nguồn hỗ trợ. Lưu chứng từ: tổng kết còn thiếu tin nhắn. Lưu tiếp tin nhắn: tổng kết đủ hai. 1,5 triệu chưa thu hồi | Chuẩn bị hồ sơ/báo cáo/hướng dẫn: hồi quy tự động; không gửi lại toàn bộ bằng UI vòng này |
| F — Lí do/xuất | Nháp trống, gõ hiện Chưa lưu; đóng/mở giữ chữ; lưu tách biệt, nút lưu trùng bị vô hiệu. Sửa nháp không sửa bản đã lưu. Lưu trước rồi hỏi/gửi Studio: cảnh báo lí do cũ giữ ngữ cảnh; lưu lại mới cập nhật. Chữ Việt, xuống dòng, `<b>`/`<script>` hiển thị như văn bản. Nút xuất tạo liên kết HTML tại chỗ, không đổi tiền hoặc tạo chat | **Chưa xác nhận tải file và mở độc lập qua UI**: waitForEvent không lấy được Blob; downloadMedia báo không hỗ trợ Blob trong iframe, sau đó bị chính sách công cụ chặn protocol data. Không vượt chặn. `sample-automated.html` là mẫu sinh bằng VM, không phải file đã tải từ UI |
| G — Dữ liệu/giao diện | Khách reload sạch. Tài khoản thử nghiệm cũ có mở đầu cũ, tin/bản gửi 45k/bản lưu/nháp hai tài liệu: còn dùng được. Thêm lí do, đóng/mở và reload đăng nhập lại thử nghiệm: còn lí do và hồ sơ cũ. Tab từ ô lí do tới nút Lưu; Enter lưu được. Hộp thư game gốc vẫn mở và hướng dẫn hiện | Chưa kiểm tài khoản Firebase thật. Chưa kiểm điện thoại, cảm ứng, viewport 360/390 hoặc phóng chữ thực sự |

### Kích thước và công cụ

- Screenshot toàn tab: 1363×936. Iframe khi phóng to cửa sổ: 1348×853; cửa sổ thu về: 1105×705, không thấy tràn ngang trong các trạng thái đã đo.
- Browser không cung cấp capability đổi viewport. Phím zoom đã thử nhưng kích thước không đổi; **không tính là đã kiểm zoom hay điện thoại**. Không dùng chỉnh DOM để giả viewport.
- Một số thao tác định vị ban đầu dùng nhầm role link thay cho button, đã đọc lại DOM và thực hiện đúng. Không tính lỗi locator là lỗi game.
- Không có lỗi console được ghi nhận khi kiểm nút xuất; điều này không thay thế việc mở file tải thật.

## Kiểm tự động

11 tệp `tests/*.test.cjs` đều đạt, cùng `node --check` cho app.js và js/game.js. Bao gồm suite payment-v1, account isolation, demo account, ca Minh; 16 bộ tài liệu, bản lưu bất biến, phân biệt lưu/gửi/hủy, thứ tự lịch sử, chống lặp chuyển tiền và gửi tin.

Suite mới `vy-result.test.cjs` kiểm:

- Lí do tùy chọn/trống; draft 500 kí tự và khôi phục; lưu/sửa/idempotence không đổi chat/timeline/tiền.
- Snapshot lúc lưu bất biến, diễn biến tiếp làm cảnh báo cũ; chỉ resave mới thay record.
- Chỉ thao tác tải mới tạo liên kết; không network API; không xuất chữ nháp chưa lưu như lí do đã lưu.
- Escape HTML/ngắt dòng, CSP, không script/iframe/form/link tài nguyên ngoài; 45k ghi riêng; 500k/1,5 triệu chính xác.
- Xác minh trước rồi nhận định sau giữ thứ tự; receipt/chat/report/dossier/read/share riêng biệt.
- Lượt cũ thiếu metadata/thứ tự ghi không có dữ liệu; không sinh hành động hoặc viết lại payload cũ.

`sample-automated.html`: dữ liệu hoàn toàn hư cấu, do VM thực thi chính renderer xuất; nhánh chuyển thêm, dừng, chỉ lưu chứng từ, có lí do. Có thể dùng để đọc cấu trúc nhưng **không dùng thay nghiệm thu tải thật**.

## Dữ liệu cũ

Giữ khóa payment-v1. Thêm reasonDraft rỗng, reasonSaved null; không thêm tin hoặc hành động cho lượt cũ. Lượt mới có mã ngẫu nhiên và phiên bản nội dung. Lượt cũ thiếu runMeta giữ null, chỉ khi chủ động xuất mới tạo mã, ghi rõ tạo khi xuất, không giả là mã gốc. Không dựng timestamp cũ. savedAt của lí do mới chỉ là thời điểm bấm lưu, không phải thời điểm quyết định ban đầu.

Snapshot lí do gồm diễn biến đã ghi, nguồn đã mở, hỏi/gửi thực tế, nhận định đã gửi và hỗ trợ. Không lấy lựa chọn/nháp làm hành động đã gửi. Đọc thêm hoặc hỗ trợ tiếp có thể khiến snapshot cũ khác hiện tại và hiện cảnh báo trung tính. Không viết lại nội dung record tự động.

## Ảnh

| Sau biên lai | Chat lần đầu |
| --- | --- |
| ![Biên lai](vy-receipt.jpg) | ![Hôm nay](vy-chat-today.jpg) |

| Hỗ trợ giữ khung | Lí do trên bản cuối |
| --- | --- |
| ![Hỗ trợ](vy-support.jpg) | ![Lí do](vy-reason.jpg) |

## Còn cần Chat A kiểm

1. Tải HTML bằng trình duyệt thông thường, mở file ngoại tuyến; công cụ hiện tại chưa nghiệm thu bước này.
2. Điện thoại/khung hẹp chuẩn và phóng chữ thật; đặc biệt ô lí do/nút lưu/tải.
3. Firebase thật nếu có tài khoản thử được phép dùng. Tài khoản demo và fixture không thay thế Firebase.
4. Việc giáo viên có đọc được bản ghi hữu ích hay không cần đánh giá riêng. Chưa có dữ liệu người học, không kết luận hiệu quả.
