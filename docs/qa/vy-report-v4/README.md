# Bản kết quả ca Vy — làm rõ phạm vi và thời gian

Ngày kiểm: 05/12/2026, giờ Việt Nam. Mục tiêu chỉ là trình bày báo cáo; không đánh giá hiệu quả học tập.

## Mã và runtime

- Main trước sửa: `90baa84e557fe3afcb61c643828200b3ceea8139`; không có commit mới hơn ở thời điểm đối chiếu.
- Runtime sửa: `56b26c44684f2305bc4ae1e4f66e6246db1883bc`.
- Đã thấy `./ca-truc/ban-thu/?v=ca-vy-learning-v4` từ https://thamtumang.github.io/game-goc.html → khách → desktop → nhấp đúp Ca trực. Không dùng `/ca-truc/` làm đường thay thế.
- Tệp chính: `ca-truc/ban-thu/app.js`, `tests/vy-result.test.cjs`. `index.html`, `game-goc.html`, `js/game.js` chỉ đổi cache key. Không sửa Store, game gốc, ca Minh, lời thoại, tiền hoặc cơ chế tải.

## Ba điểm trước → sau

| Trước | Sau |
| --- | --- |
| “Nhận định đã gửi Vy” có thể bị hiểu gồm cả lời khuyên tiếp tục/dừng | “Nhận định kèm căn cứ đã gửi Vy”. Trống: “Chưa ghi nhận nhận định kèm căn cứ được gửi cho Vy.” Lời khuyên vẫn nằm trong diễn biến; không tự tạo căn cứ |
| “Nguồn đã mở” không rõ phạm vi; câu trống gộp chưa làm với thiếu dữ liệu | “Nguồn thông tin đã mở để tìm hiểu tình huống”. Nêu rõ sáu màn được theo dõi; tách lưu chứng cứ/hướng dẫn hỗ trợ. Lượt mới trống và lượt cũ thiếu dữ liệu có câu khác nhau |
| ISO UTC như `2026-12-05T12:59:19.594Z` | “Thời điểm lưu lí do: 19:59:19, ngày 05/12/2026 · Giờ Việt Nam”. Timestamp gốc vẫn giữ nguyên trong dữ liệu và mục mở rộng đối chiếu; dùng cùng cách hiển thị ở lí do, ngữ cảnh kèm và phần xem lí do đã lưu trong game |

## Dữ liệu tương thích

- Giữ payment-v1. Chỉ thêm `sourceTrackingVersion: 1` cho lượt mới khởi tạo ở v4. Lượt đã lưu thiếu trường này nhận `null`; không gán ngược là có dữ liệu đầy đủ.
- Sáu nguồn: đoạn chat Vy chia sẻ, bài tuyển, lịch sử giao dịch, biên lai 45k, bảng nhiệm vụ, thẻ nhiệm vụ. Việc mở là dấu truy cập màn, không phải đã đọc đầy đủ hoặc hiểu đúng. Chỉ xuất các mục có ghi nhận; không suy ra từ việc lưu chứng cứ.
- Lượt mới trống: “Chưa ghi nhận mở các nguồn thuộc mục này.” Lượt cũ trống: “Không đủ dữ liệu để xác định các nguồn đã mở.” Lượt cũ có một phần danh sách: chỉ liệt kê phần còn ghi nhận, kèm cảnh báo chưa đầy đủ.
- Không viết lại tin, nháp, bản lưu hay snapshot lí do cũ. Khi so sánh ngữ cảnh cũ/mới, bỏ riêng metadata phạm vi ghi nhận để nâng cấp không tự tạo cảnh báo diễn biến mới. Diễn biến thực sự tiếp tục vẫn tạo cảnh báo như trước.
- Timestamp chỉ định dạng khi là ISO hợp lệ có Z hoặc offset, kiểm cả ngày/tháng/giờ và múi giờ. Thiếu/lỗi: “không có dữ liệu”; không dùng thời gian hiện tại bù. Dữ liệu gốc không bị đổi thành chuỗi đã định dạng.
- `downloadResult()` được đối chiếu byte-for-byte với baseline: không đổi. Không chuyển cơ chế để chiều công cụ tự động.

## Kiểm trực tiếp qua giao diện

Môi trường: Chrome của Cloud Browser, điều khiển bằng CUA; iframe phóng cửa sổ trong desktop. Đây không phải Chrome trên máy đại ca và không phải điện thoại.

### Lượt 1 — khách sạch, dừng ngay

1. Đi đúng game-goc.html → khách → Ca trực, thấy learning-v4.
2. Dừng ngay → tổng kết: 500.000đ chưa thu hồi, chưa xác minh; 45.000đ ghi riêng.
3. Gõ lí do có tiếng Việt, xuống dòng, `&`, ngoặc, `<b>` và `<script>`: hiện nháp chưa lưu. Lưu rồi mở lại phần lí do: các chuỗi hiển thị như văn bản, không thành markup thực thi.
4. Đã trực tiếp thấy thời gian `22:01:37, ngày 05/12/2026 · Giờ Việt Nam` và timestamp gốc `2026-12-05T15:01:37.435Z` trong mục đối chiếu. Đây là lúc lưu, không phải lúc ra quyết định.
5. Bấm tải với waitForEvent đặt trước: `Timed out after 8000ms waiting for download.` Có thông báo đã tạo HTML và liên kết tải lại. Thử liên kết tải lại cũng timeout; tiền vẫn 500k.
6. Không có thư mục `/workspace/shared/downloads` trong nơi trao đổi tệp của công cụ (`ENOENT`). Điều này chỉ xác nhận không có file/path nhận được ở đó; không chứng minh Chrome của người dùng không tải được.

### Lượt 3 — tiếp tục sau khi lưu, chưa lưu lại lí do

1. Từ lượt 1, sửa ô thành nháp mới nhưng không lưu. Trạng thái ghi thay đổi chưa lưu; lí do đã lưu vẫn giữ.
2. Về Vy → bài tuyển → trang Studio → hộp thư → hỏi quy trình → gửi phản hồi.
3. Tổng kết hiện dừng sau xác minh. Lí do đã lưu vẫn là nội dung trước hỏi Studio, giữ ngữ cảnh dừng sớm và thời gian lưu cũ; cảnh báo “chưa gắn với kết quả mới”. Không bấm lưu lại.
4. Bấm xuất: lại timeout 8000ms. Không lấy được tệp để đối chiếu nội dung bên trong bằng UI. Việc snapshot cũ/nháp không bị trộn vào kết quả đã được kiểm tự động riêng; không gọi đó là nghiệm thu tệp tải thật.

### Lượt 2 — chuyển thêm, chỉ lưu chứng từ

1. Reload → khách mới sạch → Ca trực. Khuyên tiếp → xác nhận rõ: tổng 1.500.000đ.
2. Mở hỗ trợ → nhắn dừng → chỉ lưu chứng từ → tổng kết. Đã trực tiếp thấy “Đã lưu chứng từ. Còn thiếu tin nhắn.” Chưa xác minh, chưa báo cáo, chưa chuẩn bị hồ sơ hoặc liên hệ.
3. Lưu lí do; bấm tải: timeout 8000ms. Tổng vẫn 1,5 triệu chưa thu hồi và 45k ghi riêng.

### Giới hạn tải/mở

**Chưa nghiệm thu tệp tải thật, mở chính tệp đó hoặc mở ngoại tuyến ở cả ba lượt.** Công cụ không trả download path. Không có tệp tải thật để bàn giao trong vòng này.

Vòng trước đã gặp chính sách công cụ chỉ cho phép http/https khi lấy liên kết data. Vòng này không gọi lại đường đã bị chặn, không chuyển qua lệnh trình duyệt/file/data URL để vượt chặn và không thay cơ chế tải. Chỉ thử nút tải thật với bộ chờ sự kiện và liên kết tải lại trong giao diện.

Các log cuối có `Error sending browser metadata to extension: Object` từ content script của extension. Chưa có căn cứ gán lỗi đó cho game hoặc khẳng định đó là nguyên nhân timeout. Chưa kết luận game bị lỗi tải.

Nội dung file khi chọn “Tải lại tệp vừa tạo” là bản đã tạo tại lần bấm xuất đó, không phải bản tự cập nhật. Trong kiểm tự động, liên kết cũ giữ nguyên sau hành động mới; bấm xuất mới mới tạo nội dung mới. Do mỗi thao tác tiếp thường render màn mới, liên kết cũ có thể không còn trên màn; không đổi nó thành một bản mới ngầm.

## Kiểm kỹ thuật

- 11 tệp tests/*.test.cjs đều đạt; cú pháp app.js và js/game.js đạt; diff kiểm khoảng trắng không báo lỗi.
- Suite báo cáo mở rộng kiểm phạm vi nhận định, sáu nguồn, mới trống/cũ thiếu/cũ có danh sách một phần, không dựng lịch sử.
- Kiểm mẫu thời gian yêu cầu, múi giờ máy UTC và America/Los_Angeles, qua nửa đêm, timestamp offset, năm nhuận và timestamp thiếu/sai (kể cả 30/02). Giờ Việt Nam không phụ thuộc TZ máy.
- Snapshot lí do cũ giữ nguyên, nâng metadata không tạo stale giả; xác minh sau đó vẫn stale đúng. Nháp không xuất thành lí do đã lưu; HTML được escape.
- Bản tải là snapshot bất biến; xuất lại sau hành động mới tạo bản mới, không đổi tiền/chat/lịch sử.
- Hồi quy tiền, ending, sửa nhận định, hỗ trợ, bản hồ sơ cũ, payment-v1, account isolation, demo và ca Minh bằng suite hiện có. Vòng này không đăng nhập Firebase thật hoặc kiểm lại tài khoản demo bằng UI.
- Parser HTML mẫu không có script, iframe, form, tài nguyên ngoài hay event handler; hỗ trợ dấu tiếng Việt và ký tự HTML như văn bản. Đây là kiểm cấu trúc độc lập, **không thay kiểm mở ngoại tuyến bằng trình duyệt**.

## Mẫu tự động và ảnh

[sample-automated.html](sample-automated.html) được sinh bằng `node docs/qa/vy-report-v4/make-sample.cjs` từ renderer trong VM. Dữ liệu hư cấu: chuyển thêm, dừng, chỉ lưu chứng từ, nguồn tình huống trống, không có nhận định kèm căn cứ. Dùng timestamp fixture đã nêu trong yêu cầu để đối chiếu múi giờ. Đầu file ghi rõ nguồn tạo; không phải tệp đã tải từ UI.

![Giờ Việt Nam và timestamp gốc](time-ui.jpg)

![Lí do cũ trước diễn biến tiếp](old-context-ui.jpg)

## Hướng dẫn kiểm tay ngắn

Dùng Chrome/Edge thông thường trên máy đại ca. Không nhập thông tin cá nhân.

1. Mở game-goc.html → khách → Ca trực. Dừng ngay, lưu một lí do dễ nhận (có thể dùng chữ thử nhiều dòng như trên), bấm Tải kết quả lượt này.
2. Mở danh sách tải xuống (Ctrl+J), xác nhận file HTML tải xong; dùng Mở hoặc Hiển thị trong thư mục. Giữ chính file đó với tên `vy-ui-dung-som.html` để phân biệt mẫu tự động.
3. Mở file, kiểm 500k chưa thu hồi, 45k riêng, chưa xác minh; phần nguồn trống ghi chưa mở, không phải thiếu dữ liệu; phần nhận định chỉ nói về căn cứ; thời gian lưu/ISO gốc khớp nhau.
4. Ngắt mạng trên máy sau khi tải, mở lại chính file đó; mở các mục ngữ cảnh/timestamp và kiểm chữ vẫn đọc đủ. Kết nối lại khi tiếp tục chơi web.
5. Reload khách, khuyên tiếp và xác nhận, dừng, chỉ lưu chứng từ, lưu lí do và tải. Đặt `vy-ui-1500k-mot-chung-cu.html`. Kiểm 1,5 triệu chưa thu hồi, còn thiếu tin nhắn, thứ tự đúng, không trừ 45k.
6. Ở lượt khác, lưu lí do khi dừng sớm, tiếp tục hỏi/chuyển phản hồi Studio nhưng chưa lưu lại lí do. Xuất file `vy-ui-ly-do-cu.html`; so sánh diễn biến hiện tại với ngữ cảnh của lí do cũ. Gõ nháp mới mà chưa lưu phải không thay lí do đã lưu trong file.
7. Bấm tải lại file vừa tạo: nội dung phải cùng snapshot. Làm thêm một hành động hỗ trợ rồi bấm xuất mới: file mới ghi thêm hành động, file cũ không đổi. Xem các chuỗi `<b>/<script>`, `&`, ngoặc và dòng mới chỉ là văn bản.

Nếu không thấy file trong Ctrl+J, ghi lại thông báo Chrome/Edge và bước xảy ra; chưa tự quy lỗi cho game chỉ vì không thấy thông báo tải.
