# Ca Vy — bản thử trình bày như hội thoại

Ngày ghi nhận: 06/12/2026 (giờ Việt Nam).

- Runtime: `ca-vy-social-v1`.
- Commit mã: `388f658ac9308c0f6eb7c87f097ffefb993b7653`.
- Trước sửa: đầu nhánh `ae9ca4fa54dd0a35442a655aae70e853d2dfc1ff`; runtime `ca-vy-learning-v4`. Các commit học liệu/Word sau v4 đã được đối chiếu, không sửa trong vòng này.
- Đường kiểm: [game-goc.html](https://thamtumang.github.io/game-goc.html) → **Chơi thử không cần tài khoản** → nhấp đúp **Ca trực**.
- Đã trực tiếp thấy iframe `./ca-truc/ban-thu/?v=ca-vy-social-v1` và mở đầu mới qua đường trên sau khi Pages triển khai thành công. Đây không phải kiểm bản khác ở `/ca-truc/`.

## Quan sát trước và thay đổi

Đã chạy khách sạch trước sửa, mở bài tuyển rồi dừng và xem kết. Ảnh trước sửa được chụp từ Pages, không phải dựng lại bằng renderer.

| Quan sát trước sửa | Thay đổi | Tác dụng dự kiến cần người mới kiểm tiếp |
| --- | --- | --- |
| Thanh đầu, tên ca và nhiều lớp khung cạnh tranh với hai tin của Vy. | Thanh ViệtBook gọn; đầu chat là Vy; hai tin nói thẳng khoản 500k chưa về và yêu cầu thêm 1 triệu. | Nhìn ra người cần giúp và quyết định đang chờ. |
| Ba câu đáp dài chiếm từng hàng; nguồn là bốn ô cùng dạng. | Ba đáp ngắn có mức nhấn bằng nhau; bốn đính kèm có xem trước chat, chứng từ, bảng nhiệm vụ, bài đăng. | Đoán được mình sẽ mở gì, dễ chọn phản hồi. |
| Cảnh kết có nhiều khối thao tác và nút xuất mặc định. | Lời Vy, tổng tiền và phản hồi chính đứng trước; hỗ trợ, lí do, tệp kết quả và lịch sử mở theo nhu cầu. | Đọc hậu quả trước khi chọn việc tiếp. |

Chat làm nền, một khung nguồn, gửi căn cứ trực tiếp và hồ sơ tùy chọn đã có ở v4; **không** tính là cơ chế mới của bản này. Không thêm nguồn độc lập ở mở đầu: vẫn tìm qua bài tuyển → trang → hộp thư Studio.

## Ảnh thực tế trước/sau

Các ảnh có cùng cửa sổ trình duyệt 1363×936; iframe Ca trực đo được 1363×853 CSS px. Không phải viewport điện thoại.

| Trạng thái | Trước | Sau |
| --- | --- | --- |
| Khách sạch, mở đầu | ![Mở đầu v4](before-opening.jpg) | ![Mở đầu social-v1](after-opening.jpg) |
| Bài tuyển đang mở | ![Nguồn v4](before-source.jpg) | ![Nguồn social-v1](after-source.jpg) |
| Kết dừng sớm | ![Kết v4](before-ending.jpg) | ![Kết social-v1](after-ending.jpg) |

Ảnh nguồn đều là bài tuyển, nhưng ảnh sau được chụp sau khi gửi biên lai 45k; phần lịch sử bên trái vì vậy khác ảnh trước. Không coi đây là so sánh cùng lịch sử tuyệt đối.

![Phản hồi khi khuyên tin vào 45k](after-reply.jpg)

## Kiểm trực tiếp trên Pages — Chrome cloud, qua đường vào thật

| Nhóm | Lượt thực sự đã thao tác | Kết quả quan sát |
| --- | --- | --- |
| A | Khách sạch, chưa mở nguồn → Đừng chuyển thêm → Xem kết quả. | Vy xác nhận dừng; 500.000đ chưa xác nhận thu hồi; quy trình chưa xác minh; 45k ghi riêng. Không cần hồ sơ/lí do. |
| B | Lượt mới → lịch sử giao dịch → biên lai → khuyên tin. | Vy hỏi việc ứng tiền có thuộc cách Studio tuyển hay không; tiền chưa tăng. Có đường xem bài tuyển cạnh câu hỏi; đi tiếp bài → trang → hộp thư. |
| C | Trong lượt B, hỏi riêng về bài tuyển → gửi diễn giải lời mời cũng ổn → quay lại hộp thư. | Vy hỏi họ xác nhận bài hay cả công việc Giang giao. Câu hỏi quy trình vẫn dùng được, lịch sử câu trước còn. Chưa tự chốt xác minh quy trình. |
| D | Một khách sạch khác, mở bài → trang → hộp thư → hỏi thẳng quy trình → chủ động gửi phản hồi → Xem kết quả. | Không cần gửi nhận định yếu hoặc đối chiếu. Vy chốt dừng ngay; 500.000đ chưa thu hồi; Studio xác nhận quy trình, không xác minh danh tính Giang. |
| E1 | Khuyên tiếp → Khoan, để tớ kiểm tra lại. | Vy nói chưa chuyển thêm. Trong lượt này sau đó vẫn chủ động khuyên tiếp và xác nhận để kiểm hỗ trợ. |
| E2 | Một khách sạch riêng → khuyên tiếp → bấm đúp xác nhận → kết. | Tổng 1.500.000đ đúng một lần; chưa thu hồi; chưa tự ghi Vy dừng. |
| E hỗ trợ | Lượt E1 sau khi xác nhận → hỗ trợ → bấm đúp nhắn dừng → lưu chứng từ → kết → quay lại lưu tin nhắn → kết. | Chỉ một cặp tin dừng. Khi mới lưu chứng từ, chi tiết ghi còn thiếu tin nhắn; sau lưu thêm ghi đủ hai. Cả hai thời điểm vẫn 1.500.000đ chưa thu hồi. Không tự báo cáo/chuẩn bị thông tin/liên hệ. |
| F | Sau nhận phản hồi Studio ở lượt B/C, mở sửa biên lai, gửi nhận định thận trọng; mở lại và sửa sang khuyên tin. | Có lời dẫn sửa ý và lịch sử cũ; Vy nhắc Studio đã nói không có quy trình, tiếp tục dừng. Kết vẫn xác minh/dừng, 500k. |
| G | Đóng riêng Ca trực khi đang có nháp sửa biên lai → mở lại → gửi. Reload khách → vào lại. Dùng nút tài khoản thử nghiệm với lượt cũ, reload rồi vào lại demo. | Nháp và tin còn sau đóng cửa sổ; reload khách sạch. Lượt demo cũ vẫn có mở đầu cũ, tin, bản gửi 1 tài liệu, bản lưu 1 phiên bản và nháp hồ sơ 2 tài liệu; không viết lại thành lời mới. Chưa kiểm Firebase/tài khoản thật. |
| H | Đóng Ca trực → mở Hộp thư game gốc → bỏ qua hướng dẫn bằng nút có sẵn → mở Vòng quay iPhone. | Hộp thư và nội dung vụ gốc mở được. Ca Minh chỉ kiểm hồi quy tự động, **chưa chơi lại trên UI** trong vòng này. |

Kiểm bổ sung: khách sạch chọn **Để tớ xem chuyện gì đã xảy ra** bằng Enter → một cặp tin ngắn, vùng Vy đã gửi mở ngay, không tự hỏi Studio hoặc chuyển tiền. Vùng đính kèm đo được từ y=166 đến y=499 trong iframe cao 853.

## Đọc, cuộn và bàn phím

- Đã trực tiếp thấy tin người chơi cùng phản hồi mới của Vy ở lượt gửi 45k và chuyển phản hồi Studio; ảnh `after-reply.jpg` lưu trạng thái đó.
- Khung nguồn desktop: thân nguồn đo được 629×713, `scrollWidth=clientWidth=629` ở đoạn chat dài. Toàn ứng dụng `scrollWidth=clientWidth=1363` ở trạng thái đã đo.
- Đoạn chat chỉ đọc ở vị trí `scrollTop=505`; đóng bằng **Về chat Vy**, mở lại vẫn 505. Mở/đóng nguồn không thêm lời khuyên hoặc thay khoản tiền.
- Bấm Enter ở nút **Về chat Vy** đóng nguồn; focus trở lại đúng thẻ mở đoạn chat. Nút chính/đóng nguồn cao 44px. Chưa rà toàn bộ thứ tự Tab ở mọi hồ sơ.
- Công cụ không có khả năng đặt viewport. **Chưa nghiệm thu viewport điện thoại 390×844, cảm ứng thật hoặc bố cục 1366×768.** Có CSS responsive nhưng không lấy việc đọc mã làm bằng chứng kiểm UI.
- Thử tổ hợp phím phóng to không làm thay đổi viewport đo được. **Chưa xác nhận phóng to chữ/zoom thực tế**, không gọi đó là kiểm khung hẹp.
- Chưa kiểm mọi vị trí cuộn trên thiết bị hẹp; cần Chat A kiểm thêm đoạn nháp/sửa ý, nguồn phủ chat và lối về.

## Kiểm tự động và bảo toàn dữ liệu

Chạy trên mã đã đẩy:

```sh
node --check ca-truc/ban-thu/app.js
node --check js/game.js
for test_file in tests/*.test.cjs; do node "$test_file" || exit; done
```

**12 tệp kiểm đều đạt.** Đây là kiểm bằng Node/VM và host DOM giả lập; không thay cho lượt UI hoặc kiểm học sinh. Năm tệp runtime được đối chiếu whitespace bằng `git diff --no-index --check` với bản gốc, không có lỗi whitespace.

Bổ sung `tests/vy-social.test.cjs`: mở đầu/role cue một lần; bốn preview không ghi nhận đã mở nguồn; chọn xem không tự xác minh; dừng không cần nguồn; phản hồi khác nhau khi chưa dừng/đã dừng/đã chuyển thêm; gửi lặp; giữ quyết định sau căn cứ yếu; giữ nguyên payload v4 và ngữ cảnh lí do. Các bộ hiện có tiếp tục kiểm nhận định/nháp, hồ sơ/phiên bản bất biến, hỗ trợ/báo cáo, lí do, thứ tự lịch sử, xuất kết quả và cơ chế lưu. Minh được kiểm bằng `shift.test.cjs`, không phải ca Vy UI.

- Giữ khóa `payment-v1`. Lượt mới dùng `openingVersion=5`.
- Lượt v4 giữ `openingVersion=4` và nội dung cũ; không viết lại tin, nhận định, bản lưu, nháp hoặc lí do.
- Thêm metadata `roleHintShown`; lượt cũ thiếu khóa được coi đã qua gợi ý, không tạo sự kiện hoặc nguồn đã đọc.
- Snapshot kết quả/lí do cũ không đổi loại kết thúc chỉ vì đổi trình bày; kiểm tự động xác nhận không tạo cảnh báo ngữ cảnh cũ giả.
- Nguồn đã mở, câu hỏi đã hỏi, phản hồi đã chuyển và từng việc hỗ trợ vẫn là trạng thái khác nhau.
- Không đổi Store, đăng nhập, engine ca Minh hoặc nội dung game gốc. Hai tệp tích hợp chỉ đổi cache key tới iframe.

## Những phần rời khỏi màn mặc định

- Thanh tên ca và đường dẫn lặp phía trên hội thoại.
- Khung chân dung trang trí trong vùng chat và nhiều viền/đổ bóng lồng nhau.
- Ba câu đáp dài chiếm ba hàng desktop và bốn nguồn cùng một mẫu ô chức năng.
- Nút xuất tệp và lời mời hỗ trợ dài ở kết; các chức năng vẫn xem được theo nhu cầu.

Không bỏ lịch sử, lí do, căn cứ đầy đủ, sửa nhận định, hỗ trợ hoặc các bản hồ sơ cũ. Không mở rộng học liệu/Word/server. Tải và mở HTML vẫn tạm gác, chưa nghiệm thu lại.

## Giới hạn bàn giao

Ngoài các giới hạn UI ở trên: chưa kiểm thoát phiên qua menu hoặc đóng hẳn tab; reload khách đã thử. Chưa kiểm tài khoản Firebase thật, máy/thiết bị thứ hai, hoặc cảm ứng. Nhánh đã dừng trước rồi mới chuyển phản hồi Studio và nhánh đã trả thêm trước rồi mới chuyển phản hồi Studio được kiểm tự động, chưa thao tác riêng trên Pages ở vòng này. Báo cáo và toàn bộ hồ sơ không được chạy lại trọn vẹn trên UI, nhưng các bộ hồi quy tự động đạt.

Không có người học/giáo viên tham gia. Các nhận xét bố cục là kiểm nội bộ; chưa chứng minh hấp dẫn hơn, hiểu dễ hơn hoặc tăng kĩ năng. Việc cần Chat A kiểm tiếp là đọc mở đầu không hướng dẫn, tìm thao tác kế tiếp, hiểu phạm vi Studio xác nhận và so ảnh; không suy năng lực từ việc khám phá nhánh nguy hiểm.
