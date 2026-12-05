# Bộ học liệu đi kèm ca Vy “Khoản tiền chưa về”

**Bản dự thảo v1 · 06/12/2026.** Dùng để GV chuẩn bị hoạt động và góp ý thiết kế sản phẩm. Chưa tổ chức dạy theo bộ này; chưa có đánh giá của GV/HS hoặc dữ liệu chứng minh hiệu quả.

## Tài liệu và cách sử dụng

| Tệp | Người dùng, thời điểm | Mục đích |
| --- | --- | --- |
| [A — Nhiệm vụ học sinh](A-nhiem-vu-hoc-sinh.md) | Phát/chiếu trước chơi | Giao vai trò và nhiệm vụ mở; sau chơi trả lời ba câu miệng/giấy |
| [B — Hướng dẫn giáo viên](B-huong-dan-giao-vien.md) | GV đọc trước hoạt động; có thông tin kết thúc | Chọn phương án có thiết bị HS hoặc chỉ máy GV; chọn câu hỏi thảo luận theo lượt |
| [C — Phiếu đánh giá thiết kế](C-phieu-danh-gia-thiet-ke.md) | GV/người góp ý sau khi tự chơi các đường họ chọn | Ghi nhận mức đáp ứng, bằng chứng và sửa đổi cần thiết; không chấm kĩ năng HS |

Chỉ phát A cho HS trước chơi. B/C nêu đường xác minh và hậu quả để người tổ chức đối chiếu, không dùng làm chỉ dẫn giải ca cho HS. Không bắt người đánh giá chơi hết bốn đường mới được góp ý; các tiêu chí chưa quan sát chọn “Chưa đủ cơ sở đánh giá”.

Markdown được viết gọn để sao chép sang Word, hướng tới A khoảng 1 trang, B/C khoảng 2 trang. Số trang thực phụ thuộc font, lề và cách xuống dòng bảng; chưa xuất/in thử Word. Khi dàn trang, ưu tiên chữ đọc được, giữ hàng tiêu đề bảng và vùng góp ý; không thu nhỏ chữ để ép số trang. Không có PPT hoặc biểu mẫu trực tuyến kèm theo.

## Đường vào và phiên bản đã đối chiếu

[game-goc.html](https://thamtumang.github.io/game-goc.html) → **Chơi thử không cần tài khoản** → desktop → nhấp đúp **Ca trực** → mở ca **Khoản tiền chưa về** (ở bản hiện tại, biểu tượng nạp trực tiếp ca này).

Ngày 06/12/2026 đã kiểm main: vẫn là `2173f0dd077aa65e9a2397fa01a67d55e49c362c`; chưa có thay đổi mới hơn mốc bàn giao. Đối chiếu tài liệu bằng mã ở chính commit này và biên bản đã có:

- [js/game.js](https://github.com/thamtumang/thamtumang.github.io/blob/2173f0dd077aa65e9a2397fa01a67d55e49c362c/js/game.js): cửa sổ Ca trực nạp `./ca-truc/ban-thu/?v=ca-vy-learning-v4`.
- [ca-truc/ban-thu/app.js](https://github.com/thamtumang/thamtumang.github.io/blob/2173f0dd077aa65e9a2397fa01a67d55e49c362c/ca-truc/ban-thu/app.js): `inbox`, `sceneChoices`, `nextActions`, nhánh `share-process`/`proceed`/`stop`/`keep`, lí do sau phản hồi và tổng kết.
- [Biên bản v4](../../qa/vy-report-v4/README.md): các lượt UI đã được ghi nhận trong vòng trước, bao gồm dừng sớm, chuyển thêm/hỗ trợ và giữ ngữ cảnh lí do cũ.

Runtime tương ứng: `56b26c44684f2305bc4ae1e4f66e6246db1883bc`; phiên bản `ca-vy-learning-v4`. **Vòng học liệu này đọc mã và biên bản, không chạy lại UI, không sửa runtime hoặc cơ chế lưu.** Không coi biên bản chức năng là kiểm thử học sinh.

## Điều đã xác nhận và điều còn dự kiến

| Nội dung | Tình trạng/căn cứ |
| --- | --- |
| Mở đầu: đã chuyển 500k chưa nhận lại, bị yêu cầu thêm 1 triệu, trước đó nhận 45k | Xác nhận từ `inbox` của lượt mới v4; A chỉ dùng những thông tin này |
| Nguồn mở trong khung; xem/sửa nhận định, nháp khác gửi | Có trong mã; nhãn A dùng đúng “Về cuộc trò chuyện với Vy”, “Xem lại nhận định” |
| Xác nhận rõ mới chuyển thêm một lần; tổng 1,5 triệu; 45k riêng, chưa xác nhận thu hồi | Xác nhận từ nhánh `risk`/`proceed` và tổng kết; không tự coi là tiền đã lấy lại |
| Hai câu hỏi Studio khác phạm vi; chỉ gửi phản hồi quy trình mới tính Vy nhận căn cứ đó | Xác nhận từ câu trả lời và nhánh `share-process`; không kết luận danh tính thật Giang |
| Dừng sớm; hỗ trợ, lưu chứng cứ, báo cáo và bản chuẩn bị là các việc riêng | Xác nhận từ mã và biên bản; không bắt làm đủ hoặc hứa thu hồi tiền |
| Đóng riêng Ca trực giữ lượt; reload/thoát khách sạch | Theo tích hợp và biên bản trước; không biến lưu tạm thành nộp bài |
| Liên hệ phần phòng tránh lừa đảo của Tin học 11, Bài 9, Kết nối tri thức | Định hướng dự kiến do chủ nhiệm dự án đặt; chưa đối chiếu đúng ấn bản, không chốt trang hoặc trích nguyên văn yêu cầu cần đạt |
| Thời lượng 21–25 phút và hai phương án thiết bị | Dự kiến tổ chức, chưa đo với HS; chưa coi là phù hợp mọi lớp/thiết bị |
| Các tiêu chí C và bảng mục tiêu B | Công cụ góp ý/quan sát do nhóm phát triển đề xuất; chưa kiểm định, không có tổng điểm hoặc ngưỡng đạt |

Nếu gặp hành vi khác mô tả khi dùng bản mới hơn, ghi phiên bản, màn, thứ tự bấm và điều thực sự thấy, rồi chuyển Chat A rà. Không dùng tài liệu để tự suy ra hành động chưa xảy ra. Vòng đối chiếu mã này không phát hiện lỗi gameplay mới; không có kiểm UI mới để kết luận hết lỗi.

## Nguồn chương trình/SGK và phạm vi sử dụng

Bộ tài liệu **không trích nguyên văn chương trình GDPT 2018, SGK hoặc giáo án mạng**, không gán mã yêu cầu cần đạt. Chưa xác nhận đầy đủ nội dung và ấn bản SGK nên chưa khẳng định ca bao phủ Bài 9.

Đã đọc nguồn chính thức để xác định nơi GV có thể tiếp tục đối chiếu sách:

- **Nhà xuất bản Giáo dục Việt Nam**, “Hướng dẫn truy cập Sách giáo khoa điện tử trên trang taphuan.nxbgd.vn”, ngày **20/09/2026**; truy cập **06/12/2026**: https://www.nxbgd.vn/bai-viet/huong-dan-truy-cap-sach-giao-khoa-dien-tu-tren-trang-taphuannxbgdvn . Chỉ dùng làm chỉ dẫn tìm sách chính thức, không dùng như nguồn yêu cầu cần đạt.
- Trang danh mục [Tin học 11 — Định hướng Tin học ứng dụng](https://taphuan.nxbgd.vn/tap-huan/chi-tiet-sach/tin-hoc-11-dinh-huong-tin-hoc-ung-dung-939837310.939837310) xuất hiện khi tìm nguồn, nhưng công cụ không mở được nội dung trang/sách để kiểm đúng ấn bản. Không lấy kết quả tìm kiếm hoặc bản giải bài của bên thứ ba làm căn cứ chốt trang/nội dung bài.

Trước khi gắn chính thức vào kế hoạch dạy học, GV/Chat A cần đối chiếu cuốn SGK đang dùng, tên bài, mục phù hợp và yêu cầu cần đạt từ văn bản chương trình chính thức. Các mục tiêu trong B là mục tiêu hoạt động đề xuất, không thay yêu cầu của chương trình. Các chi tiết ứng phó trong B chỉ diễn giải những lựa chọn mô phỏng đã có trong ca; không bổ sung quy trình trình báo hoặc bảo đảm hoàn tiền mới.

## Giới hạn và việc đang tạm gác

- Không bắt tải HTML, nhập thông tin cá nhân, đăng nhập thật hoặc nộp qua server. Tải/mở HTML vẫn **chưa nghiệm thu**, đã được chủ nhiệm dự án tạm gác. Chưa có chức năng nhận/lưu/xem kết quả trên server; bộ học liệu không phụ thuộc các phần đó.
- Phiếu C đánh giá thiết kế ca, không phải bài kiểm tra HS hoặc thang đo chất lượng đã kiểm định. Một lượt chơi/phiếu góp ý không chứng minh sản phẩm hấp dẫn, hiệu quả hay phù hợp toàn bộ HS THPT.
- Mở nguồn chưa chứng minh hiểu; hành động an toàn có thể do đoán; chọn nhánh nguy hiểm có thể để khám phá. Muốn hiểu căn cứ cần nghe chính người học giải thích, vẫn thận trọng khi suy luận.
- Lí do trong game được ghi sau phản hồi, là phản tư. Không gọi là lập luận độc lập trước gợi ý; không dùng tốc độ, số lần bấm hoặc ending để chấm kĩ năng.
- Nếu chỉ máy chiếu, log là lượt chung. Không suy ra năng lực mỗi HS từ lượt đó hoặc từ ý kiến của một vài bạn.
- Không có dữ liệu thực nghiệm lớp 11; không có xác nhận giáo viên/học sinh đã sử dụng hoặc đánh giá bộ này. Không thay gameplay để chữa vấn đề thiết kế trong vòng tài liệu.

## Rà soát trước bàn giao

| Điểm rà | Kết quả ở bản dự thảo này |
| --- | --- |
| A lộ đáp án hoặc bắt quy trình? | Không nêu Studio, kênh xác minh hay nhánh đúng; tự chọn nguồn; được dừng sớm |
| Nêu nút chưa tồn tại? | Đã đối chiếu các nhãn hướng dẫn với mã v4; không thêm nút/nhiệm vụ mới |
| Nhầm đánh giá sản phẩm với kĩ năng HS? | C ghi rõ đối tượng; mức CC và ô bằng chứng; không cộng điểm |
| Phụ thuộc HTML/server? | Không; đã nêu phần tạm gác |
| Khẳng định hấp dẫn/hiệu quả/phù hợp THPT? | Không; thời lượng và liên hệ bài học đều là dự kiến |
| Khớp tiền và phản hồi? | Đã đối chiếu mã và biên bản; tách 45k, 500k, chuyển thêm, xác minh và ứng phó |
| Dễ sao chép/in? | Markdown, A/B/C viết gọn hướng tới 1–2 trang; chưa in thử nên chưa khẳng định số trang thực tế |

## Những điểm cần Chat A phản biện trước khi đưa GV

1. Chỉ đọc A, người mới có hiểu mình giúp Vy quyết định việc gì mà không được chỉ đường giải không?
2. Sáu câu hỏi B có gợi HS tự nêu căn cứ/giới hạn, hay vẫn vô tình khiến GV dò đáp án? Chọn khoảng bốn câu nào cho lượt thực tế?
3. Các dòng C có đủ cụ thể để GV ghi màn và đường tái hiện? Cần bỏ/gộp tiêu chí nào để phiếu gọn hơn mà không biến thành điểm chất lượng?
4. Đối chiếu đúng SGK và thiết bị lớp dự kiến; rà lại quỹ thời gian. Có thể tổ chức bằng máy chiếu mà không coi log chung là đánh giá cá nhân không?
5. Khi sao sang Word, bảng và khoảng ghi góp ý có đọc/viết được trong khoảng 1–2 trang mỗi tài liệu A/B/C không?

Chỉ sau khi nhận góp ý thực tế mới tổng hợp ưu tiên chỉnh sản phẩm; không điền sẵn phiếu C như thể đã có người đánh giá.
