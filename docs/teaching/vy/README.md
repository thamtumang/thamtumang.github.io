# Học liệu ca Vy “Khoản tiền chưa về”

**Dự thảo v2, ngày 06/12/2026.** Đã chỉnh theo rà soát Chat A, xuất Word và kiểm bản render. Chưa có giáo viên/học sinh tham gia đánh giá; không coi đây là minh chứng hiệu quả.

## Tệp sử dụng

| Tài liệu | Markdown nguồn | Word | Trang render |
| --- | --- | --- | --- |
| A — Nhiệm vụ học sinh | [A-nhiem-vu-hoc-sinh.md](A-nhiem-vu-hoc-sinh.md) | [A-nhiem-vu-hoc-sinh.docx](A-nhiem-vu-hoc-sinh.docx) | 1 |
| B — Hướng dẫn giáo viên, có thông tin kết thúc | [B-huong-dan-giao-vien.md](B-huong-dan-giao-vien.md) | [B-huong-dan-giao-vien.docx](B-huong-dan-giao-vien.docx) | 2 |
| C — Phiếu đánh giá thiết kế, có nhánh kiểm | [C-phieu-danh-gia-thiet-ke.md](C-phieu-danh-gia-thiet-ke.md) | [C-phieu-danh-gia-thiet-ke.docx](C-phieu-danh-gia-thiet-ke.docx) | 2 |

Markdown là bản nguồn. [build_docx.py](build_docx.py) tạo ba Word từ nguồn, giữ chữ, liên kết, bảng và các ô trống; không điền kết quả đánh giá. Bình luận `WORD_PAGE_BREAK` chỉ là chỉ dẫn dàn trang, không phải nội dung phát cho người đọc. Sau sửa nguồn cần tạo lại và render kiểm lại Word.

## Cách dùng hai lượt, tránh chỉ đường trước

Nếu mục đích là quan sát khả năng tự tìm đường:

1. **Trước Lượt 1 chỉ giao A.** Người đánh giá chưa đọc B, C hoặc danh sách nhánh. Tự chọn đường chơi, không có người chỉ thao tác.
2. **Sau Lượt 1 mới mở C:** ghi mức quen ca, chỗ phải đoán/cần được chỉ và phản hồi khiến chưa biết làm gì tiếp. Nhận xét về tự tìm thao tác/nguồn ghi L1; trải nghiệm này là của người đánh giá, không đại diện HS.
3. **Sau đó đọc B và phần Lượt 2 ở cuối C.** Chọn nhánh cần kiểm; không bắt đủ bốn. Chỉ tích đường thực sự chơi; bằng chứng bổ sung ghi L2, không gọi là phát hiện tự tìm từ lượt đầu.
4. Nếu đã biết ca hoặc đã đọc B/nhánh, ghi đúng tình trạng; không gọi lượt đó là trải nghiệm người mới chưa biết tình huống. Chưa quan sát được thì chọn “Chưa đủ cơ sở đánh giá”, không đoán kết quả.

Nếu tổ chức hoạt động cho HS, GV chuẩn bị bằng B trước, nhưng chỉ phát A cho HS trước chơi. Đây là công việc chuẩn bị của GV, không dùng lượt đã đọc B để nhận xét khả năng tự tìm của chính GV như người mới.

Không bắt đọc đủ nguồn, gửi phản hồi, làm hồ sơ, ghi lí do trong game hoặc tải HTML mới được kết thúc. Ba câu sau chơi trả lời miệng/ghi ngắn. Lượt máy chiếu là lượt chung; không đại diện năng lực từng HS.

## Ba chỉnh sửa chính

| Trước | Sau |
| --- | --- |
| A có thể khiến tưởng mọi lần gửi phải qua nháp | Nêu lần đầu tại nguồn dùng “Gửi Vy: …”; nháp chỉ giải thích khi sửa bằng “Xem lại nhận định”. “Gửi cho Vy” mới gửi ý sửa; bỏ/đóng không gửi |
| B ghép kiểm chứng và chuyển phản hồi | Hai mục riêng: chọn kênh/hỏi/giải thích phạm vi; dùng căn cứ đã gửi và lời khuyên giúp Vy. Không lấy đọc/hỏi/gửi hoặc ending làm bằng chứng hiểu đúng |
| C cho đọc nhánh kiểm ngay đầu | L1 chỉ dùng A; ghi quan sát và mức quen ca. L2 có hướng dẫn nhánh ở trang sau, chỉ tích đường đã chơi; không lẫn bằng chứng L1/L2 |

Để dàn hai trang, B bỏ hai hàng mục tiêu lặp ý và giữ các giới hạn đó trong đoạn ngay sau bảng. C vẫn giữ 14 tiêu chí; chia bảng giữa hai trang, không giảm cỡ chữ hoặc bỏ khoảng góp ý.

## Phiên bản và nhãn đã đối chiếu

[Đường chơi](https://thamtumang.github.io/game-goc.html) → khách → nhấp đúp Ca trực; ở v4 biểu tượng nạp trực tiếp ca Vy.

Main lúc bắt đầu vòng này vẫn là học liệu v1 `ef698defb0511fd749484d6af00485592666f3c0`, chưa có commit mới hơn. Đã đọc lại bốn tài liệu và mã tại commit đó:

- [js/game.js](https://github.com/thamtumang/thamtumang.github.io/blob/ef698defb0511fd749484d6af00485592666f3c0/js/game.js): iframe `./ca-truc/ban-thu/?v=ca-vy-learning-v4`.
- [app.js](https://github.com/thamtumang/thamtumang.github.io/blob/ef698defb0511fd749484d6af00485592666f3c0/ca-truc/ban-thu/app.js): `evidenceChoices` gửi lần đầu bằng “Gửi Vy: …”; sửa dùng “Xem lại nhận định”, nháp có “Gửi cho Vy”, “Bỏ bản nháp”; đóng bộ soạn không gửi.
- [Biên bản v4](../../qa/vy-report-v4/README.md): kết quả UI của vòng trước. Runtime tương ứng `56b26c44684f2305bc4ae1e4f66e6246db1883bc`.

Vòng này đối chiếu mã/biên bản, không chạy lại gameplay hoặc tuyên bố Pages có hành vi mới. Không thay runtime, Store, đăng nhập, server hay cơ chế lưu.

## Xuất và kiểm Word thực tế

- A4, lề 1,5 cm; Times New Roman, nội dung 13 pt, bảng 12 pt, tiêu đề 16 pt, đề mục 14 pt. Ô chọn dùng DejaVu Sans 12 pt để giữ ký tự vuông rỗng.
- Word dùng cấu trúc đoạn, danh sách, bảng và liên kết; không chèn trang thành ảnh. Bảng đặt lặp hàng tiêu đề và cấm tách một hàng giữa hai trang.
- C dành cột góp ý rộng 6,1 cm, hàng tiêu chí tối thiểu khoảng 1,15 cm; có dòng ghi cho hai câu L1 và ba góp ý ưu tiên. Ghi dài có thể dùng mặt sau và dẫn mã tiêu chí.
- Tạo DOCX bằng python-docx; chuyển DOCX → PDF → ảnh bằng renderer LibreOffice headless của môi trường. Đã xem từng trang cuối: **A 1, B 2, C 2**, không trang trắng phụ, tiêu đề đứng lẻ, mất chữ, tràn bảng hoặc hàng bị cắt trong bản render. Danh sách nhánh L2 nằm ở trang 2 của C, sau phần ghi nhận L1.
- Môi trường render không có Times New Roman nên dùng **Liberation Serif thay thế theo cấu hình font**; checkbox hiện đủ. Chưa mở kiểm bằng Microsoft Word, chưa in giấy. Số trang trên máy khác có thể đổi theo font/phần mềm; nên xem Print Preview trước khi in. Không gọi việc render này là “đã in thử”.
- PDF/ảnh chỉ dùng kiểm nội bộ, không thay bản Word. Không đưa thêm bản PDF, PPT hoặc biểu mẫu server vào bộ phát hành.

Kiểm đồng bộ: đối chiếu toàn bộ chữ hiển thị của từng khối Markdown với đoạn/ô trong DOCX, cả sau lưu tệp; dấu ngắt trang, ký pháp Markdown và số thứ tự native được xử lí như định dạng. Kiểm liên kết tương đối; liên kết trong Word được trỏ về tài liệu nguồn trên GitHub/đường chơi để dùng khi tải riêng Word. Kiểm các hàng không tách, hàng tiêu đề lặp, khổ A4, cỡ chữ và vị trí nhánh L2 trong PDF. Không chạy lại bộ kiểm gameplay cho thay đổi chỉ gồm học liệu.

## Điều còn dự kiến, nguồn và giới hạn

- Liên hệ phần phòng tránh lừa đảo trong Tin học 11, Bài 9, Kết nối tri thức vẫn là **dự kiến**. Chưa kiểm đúng ấn bản; không chốt trang, gán mã hoặc trích nguyên văn yêu cầu cần đạt. Không coi ca bao phủ toàn bài.
- Nguồn chính thức đã đọc ở vòng học liệu trước: NXBGDVN, [Hướng dẫn truy cập SGK điện tử](https://www.nxbgd.vn/bai-viet/huong-dan-truy-cap-sach-giao-khoa-dien-tu-tren-trang-taphuannxbgdvn), 20/09/2026, truy cập 06/12/2026. Chỉ dùng xác định kênh tìm sách, không dùng làm nguồn nội dung bài hoặc yêu cầu cần đạt. Trang sách trên hệ thống tập huấn chưa mở được để kiểm ấn bản; không thay bằng giáo án mạng.
- Thời lượng 21–25 phút, câu hỏi và tiêu chí là đề xuất chưa đo/kiểm định. Phiếu C đánh giá sản phẩm, không chấm kĩ năng, không có tổng điểm hoặc ngưỡng đạt. Chưa có dữ liệu GV/HS sử dụng hay đánh giá bộ này.
- Mở nguồn chưa chứng minh hiểu; hỏi chưa chứng minh xác minh đầy đủ; gửi chưa chứng minh lập luận đúng. Lựa chọn an toàn có thể do đoán; khám phá nhánh nguy hiểm không tự chứng minh thiếu kĩ năng. Lí do trong game là phản tư sau phản hồi.
- Ban đầu Vy đã chuyển 500k; 45k nhận riêng. Chỉ xác nhận rõ mới chuyển thêm một lần 1 triệu, tổng 1,5 triệu chưa xác nhận thu hồi. Studio xác nhận quy trình, không xác minh danh tính thật Giang. Hỗ trợ/lưu/báo cáo không bảo đảm hoàn tiền.
- HTML tải/mở vẫn **chưa nghiệm thu và tạm gác**; chưa làm nhận/lưu/xem kết quả trên server. Bộ học liệu không phụ thuộc các chức năng này.

## Việc Chat A rà tiếp

1. A có phân biệt đọc, gửi trực tiếp và sửa nháp mà không lộ đường giải không?
2. B có tách việc người chơi kiểm chứng với việc Vy nhận thông tin, không biến điểm lắng nghe thành đáp án duy nhất không?
3. C có giúp người góp ý giữ riêng bằng chứng L1/L2 và ghi trung thực mức quen ca không?
4. Mở ba Word trên máy dự định dùng: rà font, số trang và khoảng viết; không điền sẵn như thể có người đánh giá.

Sau khi Chat A rà, có thể xin một lượt góp ý GV ban đầu và thu bằng chứng/đường tái hiện cụ thể. Chưa gọi đó là thực nghiệm học sinh hoặc kết luận hiệu quả học tập.
