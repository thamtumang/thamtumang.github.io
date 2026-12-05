# Ca Vy — nguồn cạnh phản hồi và xem tình hình không khóa quyết định

Ghi nhận ngày 06/12/2026, giờ Việt Nam. Kiểm nội bộ, chưa có học sinh/giáo viên tham gia.

- Bản trước: `ca-vy-social-v1`, mã `388f658`, biên bản `7b0f71c`.
- Đã kiểm đầu nhánh trước sửa: `7b0f71cd02d588a0e24c3d9f0c9dac4b6fbeb7c1`; không có commit mới hơn.
- Bản cuối: **`ca-vy-social-v2a`**, commit **`57529908e616395b20df7e50729d4f6ae031cd17`**. Bao gồm sửa logic/bố cục `8ea7357`, thanh đầu chat `3ce298a`, sau đó đổi cache key.
- Đường thật: [game-goc.html](https://thamtumang.github.io/game-goc.html) → khách → nhấp đúp **Ca trực**.
- Trực tiếp thấy iframe `./ca-truc/ban-thu/?v=ca-vy-social-v2a`, thanh đầu chat mới, nguồn sau đổi ý và lựa chọn vẫn còn sau xem tình hình. Không dùng `/ca-truc/` thay cho đường nghiệm thu.

## Ba vấn đề và sửa thực tế

| Vấn đề đã tái hiện trên v1 | Sửa |
| --- | --- |
| Khuyên tiếp → kiểm tra lại: nguồn thu ở phía trên, nút kết thúc lớn. | Dùng một nhóm nguồn gọn ngay dưới phản hồi Vy của lượt chọn xem/kiểm tra lại; đủ tên Chat Hương Giang, Giao dịch, Bảng nhiệm vụ, Bài tuyển gốc. Không nhân đôi nhóm ban đầu. |
| Mở kết tạm dừng đặt `finished=true`, làm mất lựa chọn khuyên tiếp khi quay về. | Bỏ ghi cờ/log hoàn thành khi chỉ xem; điều kiện cho chuyển tiếp chỉ dựa vào Vy đã dừng hoặc đã chuyển thêm. Liên kết **Xem tình hình hiện tại** là chữ phụ, còn **Xem kết quả** dành cho quyết định đã xảy ra. |
| Chat/bài đăng/chứng từ gần dạng tài liệu đồng nhất. | Chat Vy ở phía phải, Giang ở trái; mốc ngày rõ, chỉ đọc, ngữ cảnh trên thanh đầu không cuộn khuất. Bài đăng có vùng tên trang kèm **Xem trang →**. Giao dịch có chiều tiền, số tiền và trạng thái; biên lai có bố cục chứng từ mô phỏng riêng. |

Giữ nguyên nội dung nguồn và các nhận định, không thêm số xã hội, huy hiệu bảo đảm, QR/ngân hàng thật hoặc ảnh người thật. Không thêm nhánh, câu hỏi hoặc thủ tục. Bốn preview ở mở đầu được giữ; khi người chơi chủ động chọn kiểm tra, chính nhóm đó chuyển xuống lượt liên quan bằng dạng gọn.

## Tái hiện trước sửa

Khách sạch → khuyên tiếp → kiểm tra lại → nút **Kết thúc tại đây · Chưa xác minh đầy đủ** → về hộp thư: chỉ còn lời khuyên dừng, mất lời khuyên làm tiếp. Đã trực tiếp thấy cả trạng thái đúng của tiền lẫn lỗi mất lựa chọn. Nguyên nhân mã: `finish` đặt `finished=true`; `canContinue` dùng `!finished`.

## Ảnh trước/sau cùng đường thao tác

Tất cả chụp trực tiếp trên Pages bằng Chrome cloud, viewport **1363×936**, iframe **1363×853 CSS px**. Ảnh sau cuối đều được chụp lại khi đã nạp v2a.

| Trạng thái | Trước v1 | Sau v2a |
| --- | --- | --- |
| Khuyên tiếp → kiểm tra lại | ![Trước kiểm tra lại](before-rethink.jpg) | ![Sau kiểm tra lại](after-rethink.jpg) |
| Sau gửi biên lai khuyên tin | ![Trước căn cứ yếu](before-weak.jpg) | ![Sau căn cứ yếu](after-weak.jpg) |
| Chat chia sẻ đang mở | ![Trước chat](before-chat.jpg) | ![Sau chat](after-chat.jpg) |
| Bài tuyển đang mở | ![Trước bài đăng](before-post.jpg) | ![Sau bài đăng](after-post.jpg) |
| Biên lai đang mở | ![Trước biên lai](before-receipt.jpg) | ![Sau biên lai](after-receipt.jpg) |

Đường ảnh nguồn và căn cứ yếu: khuyên tiếp → kiểm tra lại → xem tình hình/kết cũ → về Vy → mở chat → bài → giao dịch → biên lai → gửi khuyên tin. V1 có cờ hoàn thành từ lần xem; v2a không có. Đây là khác biệt cần sửa, không phải chọn lại một lịch sử thuận lợi để chụp. Vị trí cuộn tự khôi phục có thể khác do chiều dài bố cục thay đổi.

## Các lượt qua UI thật

| Nhóm | Thao tác thực sự và kết quả |
| --- | --- |
| A | Khách sạch chọn xem bằng Enter: một cặp tin, một nhóm nguồn ngay dưới lời Vy; không phải mở mục thu ở đầu. Ở v2a nhóm gọn nằm khoảng y=368–503 trong iframe cao 853. |
| B | Khuyên tiếp → kiểm tra lại: bốn nguồn hiện ngay; 500k. Chưa mở nguồn, chưa hỏi/gửi/lưu/xác minh. Đã chụp trước/sau. |
| C | Từ B mở **Xem tình hình hiện tại**, màn ghi đang chờ, chưa chốt dừng; quay lại vẫn có **Tớ nghĩ có thể làm tiếp.** Nguồn chỉ xuất hiện một lần. Đã tái kiểm trên v2a. |
| D | Từ lượt B/C, mở biên lai và gửi khuyên tin. Vy hỏi rõ quy trình ứng tiền; lối bài tuyển nổi hơn liên kết tình hình. Tiền vẫn 500k, không chốt dừng. |
| E | Đi bài → trang → hộp thư. Trong lượt kiểm v2, hỏi bài và chuyển nhận định lời mời cũng ổn: Vy hỏi phạm vi xác nhận, chưa chốt quy trình. Hỏi tiếp quy trình: trước chuyển phản hồi vẫn có lựa chọn làm tiếp. Chuyển phản hồi mới dừng; kết 500k chưa thu hồi. Trên v2a đã tái chạy hỏi quy trình/chuyển/kết. |
| F | Lượt riêng dừng ngay chưa mở nguồn: kết hợp lệ 500k. Lượt khác bấm đúp xác nhận chuyển: đúng 1,5 triệu; mở hỗ trợ, bấm đúp nhắn dừng: một cặp tin; kết vẫn chưa thu hồi, 45k riêng. Đã chạy lại trên v2a. |
| G | Chat chỉ đọc, không ô nhập. Đang đọc nguồn ở offset 472, khuyên tiếp rồi kiểm tra lại vẫn đúng nguồn và offset 472. Đọc ngược bằng Home về 0, về Vy/mở lại vẫn 0; đóng/mở Ca trực vẫn 0. Reload khách sạch. Demo cũ có tin, bản gửi, 1 bản lưu và nháp 2 tài liệu; reload/vào lại vẫn còn. Không nhập thông tin tài khoản thật. |
| H | Desktop và Enter/Home đã thử; lối về nguồn bằng Enter trả focus về đúng thẻ. Chưa đặt được viewport hẹp/phóng to chữ thực tế; chi tiết giới hạn bên dưới. Game gốc: mở Hộp thư rồi vụ Vòng quay iPhone được. Minh kiểm tự động, chưa chơi trọn trên UI. |

Kiểm quyền thu gọn: người chơi thu nhóm nguồn sau khi mở một nguồn; xem tình hình rồi quay lại, hoặc gửi phản hồi Studio sau đó, nhóm vẫn đóng. Chỉ lựa chọn kiểm tra mới chủ động mở nhóm, không mở bung sau mọi tin.

## Kiểm kỹ thuật

**13 tệp `tests/*.test.cjs` đều đạt**, cùng `node --check` cho app Vy và `js/game.js`. Có kiểm whitespace đối với app/CSS so với v1, không có lỗi được báo. Không sửa các bộ kiểm cũ để bỏ qua lỗi; thêm `tests/vy-status.test.cjs`.

Bộ mới kiểm một nhóm nguồn đúng vị trí; xem tình hình không tạo tin/log/đổi quyết định; lượt cũ `finished=true` tiếp tục được nếu chưa dừng/chuyển; giữ offset khi nguồn mở; thu gọn và lưu/mở lại; tiền không cộng lặp; bố cục nguồn có văn bản; gửi căn cứ yếu không tự xác minh. Các bộ cũ tiếp tục kiểm căn cứ/nháp/sửa ý, tiền, phản hồi, hồ sơ bất biến, lí do/ngữ cảnh, báo cáo, lưu khách/demo, game engine/Minh.

Kiểm Node dùng host giả lập; không gọi là kiểm giao diện. Hành vi UI ở bảng trên được thao tác qua cửa sổ Ca trực. HTML độc lập/download vẫn tạm gác; không nghiệm thu lại dù bộ hồi quy renderer vẫn chạy.

## Lưu trạng thái và phạm vi mã

- Giữ `payment-v1`, không thay Store, đăng nhập hoặc cơ chế phân phiên.
- `uiSharedAtTurn` là vị trí trình bày nhóm nguồn, mặc định `null` cho lượt cũ; không thêm hành động hay suy nguồn đã mở. Chỉ ghi khi người chơi chọn xem/kiểm tra lại.
- Giữ `finished` cũ và lịch sử cũ, nhưng không dùng nó làm quyết định của Vy. Không xóa lời khuyên, căn cứ, bản lưu hoặc ngữ cảnh lí do để sửa lỗi cờ.
- `finish`/`support-finish` cũ vẫn xử lý được, nay chỉ điều hướng; không tự đặt hoàn thành. Màn tình hình cho về desktop hoặc tiếp tục.
- Cờ dừng/chuyển thực tế vẫn khóa việc khuyên chuyển. Đã gửi căn cứ yếu không tự thay hai cờ này.
- Tệp chính: `ca-truc/ban-thu/app.js`, `style.css`; `index.html`, `game-goc.html`, `js/game.js` chỉ cập nhật cache key; thêm một bộ kiểm. Không sửa học liệu/Word/server/Store.
- Đổi cache key sang v2a sau khi trực tiếp còn thấy header cũ dưới cùng key v2 dù workflow đã thành công. Đã thấy header đúng sau khi vào v2a.

## Giới hạn chưa nghiệm thu

- Công cụ hiện không có API đặt viewport; native UI bị vô hiệu hóa. Chưa kiểm 390×844, cảm ứng thật hoặc phóng to chữ thực tế. Không dùng zoom làm bằng chứng điện thoại. Desktop đã đo: viewport 1363×936, iframe 1363×853; thân nguồn rộng 629, `scrollWidth=clientWidth=629` ở đoạn chat đã đo.
- Chưa duyệt toàn bộ thứ tự Tab ở mọi bản nháp/hồ sơ hoặc đọc màn hình bằng phần mềm hỗ trợ. Có kiểm focus quay về thẻ sau nguồn di chuyển.
- Demo lưu cũ đã thử; chưa kiểm Firebase thật, máy thứ hai, thoát bằng menu hay đóng hẳn tab. Reload khách và đóng riêng cửa sổ đã thử.
- Chưa chạy lại trọn bộ lưu chứng cứ/báo cáo/hồ sơ trên UI vòng này; kiểm tự động đạt và đã trực tiếp mở hỗ trợ/nhắn dừng. Không suy đã liên hệ/trình báo/thu hồi từ các thao tác đó.
- Không đổi nội dung truyện ngoài phạm vi yêu cầu. Không kết luận hết chán, dễ hiểu hơn hay nâng kĩ năng chỉ từ kiểm nội bộ.
